#include "effects.h"

#include <android/log.h>

#include <algorithm>
#include <cmath>

#define LOGE(...) __android_log_print(ANDROID_LOG_ERROR, "HiveWarVR", __VA_ARGS__)

namespace fx
{
namespace
{
constexpr size_t kMaxParticles = 2400;
constexpr int kFlies = 26;
constexpr float kShotHeight = 18;       // px above the ground (about hand height in first person)
constexpr float kLaunchBlendPx = 150;   // first person: a shot meets the game's path this far from the player
constexpr float kAmbientRadius = 1100;  // chimneys and torches further than this from the viewer stay idle
constexpr float kWindX = 7;             // px/s drift for smoke
constexpr int kAtlasCell = 64;          // atlas rows: 0 soft dot, 1 cloud puff, 2 flame, 3 streak

// 0xAABBGGRR from 0xRRGGBB + alpha 0..1
constexpr uint32_t C(uint32_t rgb, float a)
{
  return (uint32_t(a * 255) << 24) | ((rgb & 0xFF) << 16) | (rgb & 0xFF00) | ((rgb >> 16) & 0xFF);
}
uint32_t Mix(uint32_t a, uint32_t b, float t)
{
  uint32_t out = 0;
  for (int sh = 0; sh < 32; sh += 8)
  {
    const float ca = float((a >> sh) & 255), cb = float((b >> sh) & 255);
    out |= uint32_t(std::clamp(ca + (cb - ca) * t, 0.f, 255.f)) << sh;
  }
  return out;
}

const uint32_t kWeaponColor[5] = {0x6FD3FF, 0xFF9F2E, 0xD6FF3B, 0xD8F5C0, 0xFFFBE8};

const char* kVertex = R"(#version 300 es
uniform mat4 uMVP;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec2 aUv;
layout(location = 2) in vec4 aColor;
out vec2 vUv;
out vec4 vColor;
out vec3 vPos;
out float vDepth;
void main() {
  gl_Position = uMVP * vec4(aPos, 1.0);
  vUv = aUv;
  vColor = vec4(pow(aColor.rgb, vec3(2.2)), aColor.a);
  vPos = aPos;
  vDepth = gl_Position.w;
})";
const char* kFragment = R"(#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec4 uClip;
uniform vec4 uFog;
uniform float uAdd;
in vec2 vUv;
in vec4 vColor;
in vec3 vPos;
in float vDepth;
out vec4 outColor;
void main() {
  if (vPos.x < uClip.x || vPos.z < uClip.y || vPos.x > uClip.z || vPos.z > uClip.w) discard;
  vec4 c = texture(uTex, vUv) * vColor;
  float f = 1.0 - exp(-max(vDepth, 0.0) * uFog.w);
  if (uAdd > 0.5) outColor = vec4(c.rgb * c.a * (1.0 - f), 1.0);
  else outColor = vec4(mix(c.rgb, pow(uFog.rgb, vec3(2.2)), f), c.a);
})";
const char* kSkyVertex = R"(#version 300 es
uniform mat4 uVP;
uniform vec3 uHead;
layout(location = 0) in vec3 aPos;
out vec3 vDir;
void main() {
  vDir = aPos;
  vec4 p = uVP * vec4(uHead + aPos * 60.0, 1.0);
  gl_Position = vec4(p.xy, p.w * 0.9999, p.w);
})";
// Night sky in the hive's colours: deep violet, a little lighter at the horizon, stars and a moon.
const char* kSkyFragment = R"(#version 300 es
precision highp float;
uniform vec3 uMoon;
uniform float uTime;
in vec3 vDir;
out vec4 outColor;
float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 top = vec3(0.05, 0.04, 0.14), mid = vec3(0.12, 0.08, 0.26), hor = vec3(0.24, 0.17, 0.42);
  vec3 c = h > 0.0 ? mix(mix(hor, mid, smoothstep(0.0, 0.2, h)), top, smoothstep(0.15, 0.8, h))
                   : mix(hor * 0.55, vec3(0.03, 0.02, 0.05), smoothstep(0.0, 0.2, -h));
  vec3 g = d * 170.0;
  vec3 f = fract(g) - 0.5;
  float r = hash(floor(g));
  float star = step(0.984, r) * smoothstep(0.3, 0.0, length(f)) * smoothstep(0.04, 0.3, h);
  c += vec3(0.9, 0.9, 1.0) * star * (0.55 + 0.45 * sin(uTime * (1.5 + r * 4.0) + r * 60.0));
  float m = max(dot(d, uMoon), 0.0);
  c = mix(c, vec3(1.0, 0.94, 0.78), smoothstep(0.99955, 0.99968, m));
  c += vec3(1.0, 0.85, 0.65) * (pow(m, 900.0) * 0.45 + pow(m, 14.0) * 0.07);
  outColor = vec4(pow(c, vec3(2.2)), 1.0);
})";

GLuint Compile(GLenum type, const char* src)
{
  GLuint s = glCreateShader(type);
  glShaderSource(s, 1, &src, nullptr);
  glCompileShader(s);
  GLint ok = 0;
  glGetShaderiv(s, GL_COMPILE_STATUS, &ok);
  if (!ok)
  {
    char log[1024];
    glGetShaderInfoLog(s, sizeof log, nullptr, log);
    LOGE("effects shader: %s", log);
  }
  return s;
}

GLuint Link(const char* vs, const char* fs)
{
  GLuint p = glCreateProgram();
  glAttachShader(p, Compile(GL_VERTEX_SHADER, vs));
  glAttachShader(p, Compile(GL_FRAGMENT_SHADER, fs));
  glLinkProgram(p);
  GLint ok = 0;
  glGetProgramiv(p, GL_LINK_STATUS, &ok);
  return ok ? p : 0;
}

float Noise2(float x, float y)  // cheap smooth value noise for the cloud texture
{
  auto h = [](int i, int j) {
    uint32_t n = uint32_t(i) * 374761393u + uint32_t(j) * 668265263u;
    n = (n ^ (n >> 13)) * 1274126177u;
    return float(n & 0xFFFF) / 65535.f;
  };
  const int i = int(std::floor(x)), j = int(std::floor(y));
  const float fx = x - i, fy = y - j, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
  const float a = h(i, j) + (h(i + 1, j) - h(i, j)) * sx, b = h(i, j + 1) + (h(i + 1, j + 1) - h(i, j + 1)) * sx;
  return a + (b - a) * sy;
}

// Four white pictures in one atlas (alpha carries the shape).
std::vector<uint8_t> AtlasPixels()
{
  constexpr int n = kAtlasCell;
  std::vector<uint8_t> px(size_t(n) * n * 4 * 4);
  for (int row = 0; row < 4; ++row)
    for (int y = 0; y < n; ++y)
      for (int x = 0; x < n; ++x)
      {
        const float u = (x + 0.5f) / n * 2 - 1, v = (y + 0.5f) / n * 2 - 1;
        float a = 0;
        switch (row)
        {
        case 0: a = std::exp(-(u * u + v * v) * 4.f); break;
        case 1:
        {
          const float d = std::hypot(u, v), k = Noise2(x * 0.12f, y * 0.12f) * 0.6f + Noise2(x * 0.3f, y * 0.3f) * 0.4f;
          a = std::clamp((1 - d) * 1.6f, 0.f, 1.f) * (0.45f + 0.55f * k);
          break;
        }
        case 2:  // a flame tongue: wide at the bottom (v = 1), pointed at the top
        {
          const float w = 0.25f + 0.55f * (v + 1) / 2;
          a = std::exp(-(u * u) / (w * w) * 2.5f) * std::clamp((1 - std::fabs(v)) * 1.8f, 0.f, 1.f);
          break;
        }
        default: a = std::exp(-v * v * 9.f) * std::clamp((1 - std::fabs(u)) * 2.f, 0.f, 1.f); break;
        }
        uint8_t* p = &px[((size_t(row) * n + y) * n + x) * 4];
        p[0] = p[1] = p[2] = 255;
        p[3] = uint8_t(std::clamp(a, 0.f, 1.f) * 255);
      }
  return px;
}
}  // namespace

bool Effects::Init()
{
  m_program = Link(kVertex, kFragment);
  m_sky_program = Link(kSkyVertex, kSkyFragment);
  if (!m_program || !m_sky_program)
    return false;
  m_u_mvp = glGetUniformLocation(m_program, "uMVP");
  m_u_clip = glGetUniformLocation(m_program, "uClip");
  m_u_fog = glGetUniformLocation(m_program, "uFog");
  m_u_add = glGetUniformLocation(m_program, "uAdd");
  m_u_sky_vp = glGetUniformLocation(m_sky_program, "uVP");
  m_u_sky_head = glGetUniformLocation(m_sky_program, "uHead");
  m_u_sky_moon = glGetUniformLocation(m_sky_program, "uMoon");
  m_u_sky_time = glGetUniformLocation(m_sky_program, "uTime");
  glGenVertexArrays(1, &m_vao);
  glGenBuffers(1, &m_vbo);
  glGenBuffers(1, &m_sky_vbo);
  const std::vector<uint8_t> px = AtlasPixels();
  glGenTextures(1, &m_atlas);
  glBindTexture(GL_TEXTURE_2D, m_atlas);
  glTexImage2D(GL_TEXTURE_2D, 0, GL_RGBA8, kAtlasCell, kAtlasCell * 4, 0, GL_RGBA, GL_UNSIGNED_BYTE, px.data());
  glGenerateMipmap(GL_TEXTURE_2D);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR_MIPMAP_LINEAR);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE);
  // The sky: a cube around the head (36 vertices).
  std::vector<float> cube;
  const float quad[6][2] = {{-1, -1}, {1, -1}, {1, 1}, {-1, -1}, {1, 1}, {-1, 1}};
  for (int a = 0; a < 3; ++a)
    for (float sign : {-1.f, 1.f})
      for (auto& q : quad)
      {
        float p[3];
        p[a] = sign; p[(a + 1) % 3] = q[0]; p[(a + 2) % 3] = q[1];
        cube.insert(cube.end(), {p[0], p[1], p[2]});
      }
  glBindBuffer(GL_ARRAY_BUFFER, m_sky_vbo);
  glBufferData(GL_ARRAY_BUFFER, GLsizeiptr(cube.size() * sizeof(float)), cube.data(), GL_STATIC_DRAW);
  m_particles.reserve(kMaxParticles);
  return true;
}

float Effects::Rand()
{
  m_seed ^= m_seed << 13;
  m_seed ^= m_seed >> 17;
  m_seed ^= m_seed << 5;
  return float(m_seed & 0xFFFFFF) / float(0xFFFFFF);
}

void Effects::SetWorld(const scene::Scene3D& world)
{
  m_torches.clear();
  for (auto [x, y] : world.Crypts())
    for (int side = -1; side <= 1; side += 2)
      m_torches.emplace_back(x + 22 + side * 18, y + 48);
  m_chimneys = world.Chimneys();
  m_lamps = world.Lamps();
  m_particles.clear();
  m_burners.clear();
  m_flies.clear();
}

void Effects::Emit(Kind k, float x, float y, float z, float vx, float vy, float vz, float life, float s0, float s1,
                   uint32_t c0, uint32_t c1, float drag, float gravity)
{
  if (m_particles.size() >= kMaxParticles)
    return;
  m_particles.push_back({x, y, z, vx, vy, vz, 0, life, s0, s1, drag, gravity, c0, c1, k});
}

void Effects::Burst(Kind k, int n, float x, float y, float z, float speed, float up, float life, float s0, float s1,
                    uint32_t c0, uint32_t c1, float drag, float gravity)
{
  for (int i = 0; i < n; ++i)
  {
    const float a = Range(0, xm::kTau), s = speed * Range(0.3f, 1.f);
    Emit(k, x, y, z, std::cos(a) * s, up * Range(0.4f, 1.f), std::sin(a) * s, life * Range(0.6f, 1.f), s0 * Range(0.7f, 1.2f),
         s1, c0, c1, drag, gravity);
  }
}

void Effects::Fire(float x, float y, float z, float scale)
{
  Emit(kFire, x + Range(-1.5f, 1.5f) * scale, y, z + Range(-1.5f, 1.5f) * scale, Range(-4, 4), Range(18, 32) * scale,
       Range(-4, 4), Range(0.3f, 0.55f), 8 * scale, 2 * scale, C(0xFFD27A, 1), C(0xFF3A12, 0), 1.5f, 0);
}

void Effects::Smoke(float x, float y, float z, float scale, uint32_t c)
{
  Emit(kSmoke, x, y, z, kWindX + Range(-3, 3), Range(10, 18), Range(-3, 3), Range(2.2f, 3.4f), 6 * scale, 24 * scale, c,
       c & 0x00FFFFFFu, 0.4f, 0);
}

void Effects::Light(float x, float y, float z, float radius, float r, float g, float b, float life)
{
  if (m_flashes.size() < 16)
    m_flashes.push_back({x, y, z, radius, r, g, b, 0, life});
}

void Effects::Explosion(float x, float z, float k)
{
  Burst(kFire, int(34 * k), x, 10, z, 150 * k, 70 * k, 0.6f, 12 * k, 30 * k, C(0xFFF1B0, 1), C(0xFF3A10, 0), 3.5f, -40);
  Burst(kSpark, int(26 * k), x, 12, z, 320 * k, 220, 0.8f, 3, 1, C(0xFFF6C9, 1), C(0xFF8A2A, 0), 0.6f, 420);
  for (int i = 0; i < int(12 * k); ++i)
  {
    const float a = Range(0, xm::kTau), s = Range(10, 50) * k;
    Emit(kSmoke, x + std::cos(a) * 8, Range(8, 22), z + std::sin(a) * 8, std::cos(a) * s + kWindX, Range(14, 30),
         std::sin(a) * s, Range(1.8f, 3.0f), 16 * k, 52 * k, C(0x3A3438, 0.6f), C(0x2A2428, 0), 0.8f, 0);
  }
  Emit(kGlow, x, 4, z, 0, 0, 0, 0.22f, 120 * k, 170 * k, C(0xFFF3D6, 0.9f), C(0xFF8A3A, 0), 0, 0);
  Light(x, 24, z, 320 * k, 1.6f, 0.9f, 0.35f, 0.5f);
}

void Effects::Kill(const scene::Event& e)
{
  const float x = e.x, z = e.y + 6;
  switch (e.sub)
  {
  case 0:  // xeno / biomorph / zombie: green goo and a sour puff
    Burst(kChunk, 16, x, 14, z, 90, 160, 0.9f, 4, 2, C(0x6FD84A, 1), C(0x3A8A30, 0.8f), 0.4f, 420);
    Burst(kSmoke, 5, x, 12, z, 20, 18, 1.4f, 10, 26, C(0x5A7A40, 0.45f), C(0x3A5A2A, 0), 1, 0);
    break;
  case 1:  // acid spitters (slime, eldritch): yellow-green acid and hissing vapour
    Burst(kChunk, 14, x, 12, z, 110, 150, 0.8f, 3, 2, C(0xC8F03A, 1), C(0x7AA81A, 0.9f), 0.3f, 460);
    Burst(kSmoke, 6, x, 10, z, 24, 30, 1.2f, 8, 24, C(0xB8E070, 0.4f), C(0x7A9A40, 0), 1, 0);
    break;
  case 2:  // psychoid: a purple psychic burst
    for (int i = 0; i < 18; ++i)
    {
      const float a = Range(0, xm::kTau), sp = Range(60, 150);
      Emit(kGlow, x, 24, z, std::cos(a) * sp, Range(20, 90), std::sin(a) * sp, Range(0.4f, 0.8f), 6, 2, C(0xC878FF, 0.9f),
           C(0x7A3CFF, 0), 1.6f, 0);
    }
    Burst(kSmoke, 5, x, 20, z, 40, 14, 1.0f, 12, 30, C(0x9A60D0, 0.35f), C(0x5A3080, 0), 1.5f, 0);
    break;
  case 3:  // cyber mutants: sparks and black smoke
    Burst(kSpark, 18, x, 22, z, 180, 160, 0.5f, 2.5f, 1, C(0xFFF6C9, 1), C(0x6FD3FF, 0), 0.5f, 400);
    Burst(kSmoke, 6, x, 18, z, 22, 26, 1.6f, 10, 30, C(0x303038, 0.55f), C(0x202028, 0), 1, 0);
    break;
  default:  // a boss: a real explosion that keeps burning
    Explosion(x, z, 1.5f);
    m_burners.push_back({x, z, 6.f});
    break;
  }
  Light(x, 16, z, 110, 0.9f, 0.7f, 0.5f, 0.15f);
}

void Effects::SetLaunch(bool on, XrVector3f muzzle, float player_x, float player_y)
{
  m_launch_on = on;
  m_muzzle = muzzle;
  m_launch_x = player_x;
  m_launch_y = player_y;
}

// Where to draw a player shot at game position (x, z): lifted from the gun's height at the player onto the
// game's path, so in first person it leaves the weapon tip and joins the line the game is flying it along.
XrVector3f Effects::Launch(float x, float z, bool mine) const
{
  if (!m_launch_on || !mine)
    return {x, kShotHeight, z};
  const float d = std::hypot(x - m_launch_x, z - m_launch_y);
  const float t = std::clamp(1 - d / kLaunchBlendPx, 0.f, 1.f), w = t * t * (3 - 2 * t);
  return {x + (m_muzzle.x - m_launch_x) * w, kShotHeight + (m_muzzle.y - kShotHeight) * w,
          z + (m_muzzle.z - m_launch_y) * w};
}

void Effects::OnFrame(const scene::Frame& f)
{
  m_since_frame = 0;
  m_shots = f.shots;
  m_mower.has_mower = f.has_mower;
  m_mower.mower_x = f.mower_x;
  m_mower.mower_y = f.mower_y;
  m_mower.mower_angle = f.mower_angle;
  m_mower.mower_phase = f.mower_phase;
  for (const scene::Event& e : f.events)
  {
    switch (e.kind)
    {
    case scene::Event::kMuzzle:
    {
      const uint32_t rgb = kWeaponColor[std::clamp(e.sub, 0, 4)];
      const float size = e.sub == 0 ? 10 : e.sub == 1 ? 28 : 18, ca = std::cos(e.a), sa = std::sin(e.a);
      const XrVector3f m = Launch(e.x, e.y, e.mine);
      const float mx = m.x, my = m.y, mz = m.z;
      Emit(kGlow, mx, my, mz, 0, 0, 0, 0.08f, size, size * 1.6f, C(rgb, 0.9f), C(rgb, 0), 0, 0);
      if (e.sub == 0)
        for (int i = 0; i < 3; ++i)
          Emit(kWater, mx, my, mz, ca * Range(120, 260) + Range(-30, 30), Range(0, 40),
               sa * Range(120, 260) + Range(-30, 30), 0.3f, 2.5f, 1.5f, C(0xC8F0FF, 0.9f), C(0xA0E0FF, 0), 0.5f, 320);
      else
      {
        Light(mx, my, mz, 130, 1.0f, 0.75f, 0.45f, 0.08f);
        if (e.sub == 1)
          for (int i = 0; i < 6; ++i)
            Fire(mx - ca * 6, my - 4, mz - sa * 6, 0.8f);
      }
      break;
    }
    case scene::Event::kBoom: Explosion(e.x, e.y, 1); break;
    case scene::Event::kKill: Kill(e); break;
    case scene::Event::kHit:
    {
      const float len = std::max(1.f, std::hypot(e.a, e.b)), dx = e.a / len, dz = e.b / len;
      if (e.c >= 8)
        for (int i = 0; i < 7; ++i)
          Emit(kSpark, e.x, 16, e.y, (dx * 160 + Range(-90, 90)), Range(40, 160), (dz * 160 + Range(-90, 90)),
               Range(0.2f, 0.4f), 2.5f, 1, C(0xFFF6C9, 1), C(0xFFB347, 0), 0.5f, 400);
      else
      {
        for (int i = 0; i < 5; ++i)
          Emit(kWater, e.x, 16, e.y, dx * 40 + Range(-60, 60), Range(50, 130), dz * 40 + Range(-60, 60), 0.4f, 2.2f, 1.2f,
               C(0xD8F4FF, 0.95f), C(0xA0E0FF, 0), 0.3f, 420);
        Emit(kSmoke, e.x, 14, e.y, 0, 8, 0, 0.6f, 6, 16, C(0xE0F4FF, 0.3f), C(0xE0F4FF, 0), 1, 0);
      }
      break;
    }
    }
  }
}

// Shots in flight leave their trails; the mower smokes and throws sparks.
void Effects::Spray(float dt)
{
  for (const scene::Shot& s : m_shots)
  {
    const XrVector3f at = Launch(s.x + s.vx * m_since_frame, s.y + s.vy * m_since_frame, s.mine);
    const float x = at.x, y = at.y, z = at.z;
    auto every = [&](float rate) { return Rand() < rate * dt; };
    switch (s.kind)
    {
    case 0:
      for (int i = 0; i < 2; ++i)
        Emit(kWater, x, y, z, s.vx * 0.5f + Range(-30, 30), Range(-10, 30), s.vy * 0.5f + Range(-30, 30),
             Range(0.2f, 0.35f), 2.6f, 1.4f, C(0xC8F0FF, 0.9f), C(0x8AD8FF, 0), 0.5f, 360);
      if (every(8))
        Emit(kSmoke, x, y, z, s.vx * 0.1f, 6, s.vy * 0.1f, 0.5f, 5, 14, C(0xE0F4FF, 0.25f), C(0xE0F4FF, 0), 1, 0);
      break;
    case 1:
      for (int i = 0; i < 2; ++i)
        Fire(x - s.vx * 0.02f, y, z - s.vy * 0.02f, 0.7f);
      if (every(24))
        Emit(kSmoke, x, y, z, Range(-4, 4), 10, Range(-4, 4), 1.4f, 5, 18, C(0x6A6470, 0.45f), C(0x4A4450, 0), 1, 0);
      if (every(10))
        Emit(kSpark, x, y, z, -s.vx * 0.2f + Range(-60, 60), Range(20, 90), -s.vy * 0.2f + Range(-60, 60), 0.3f,
             2, 1, C(0xFFE6A0, 1), C(0xFF7A2A, 0), 0.5f, 300);
      break;
    case 2:
      if (every(14))
        Emit(kSpark, x, y, z, Range(-80, 80), Range(10, 60), Range(-80, 80), 0.25f, 2, 1, C(0xEFFF9A, 1),
             C(0xD6FF3B, 0), 0.5f, 300);
      break;
    case 3:
      if (every(14))
        Emit(kSmoke, x, y, z, s.vx * 0.3f, Range(0, 10), s.vy * 0.3f, 0.5f, 6, 22, C(0xE8F8DA, 0.2f),
             C(0xE8F8DA, 0), 2, 0);
      if (every(6))
        Emit(kChunk, x, y, z, s.vx * 0.6f + Range(-40, 40), Range(20, 60), s.vy * 0.6f + Range(-40, 40), 0.8f,
             3, 3, C(Rand() < 0.5f ? 0x7A9A3A : 0xA0702A, 1), C(0x6A5A2A, 0.8f), 1.5f, 120);
      break;
    default: break;
    }
  }
  if (!m_mower.has_mower)
    return;
  const float c = std::cos(m_mower.mower_angle), s = std::sin(m_mower.mower_angle);
  const float rx = m_mower.mower_x - c * 24, rz = m_mower.mower_y - s * 24;
  const int phase = m_mower.mower_phase;
  if (Rand() < (phase == 0 ? 8.f : 26.f) * dt)
    Emit(kSmoke, rx, 12, rz, -c * 20 + kWindX, Range(12, 24), -s * 20, 1.6f, 6, 22, C(0x3A3640, 0.55f), C(0x2A2630, 0), 0.6f, 0);
  const float rate = phase == 2 ? 70.f : phase == 1 ? 16.f : 0.f;
  for (float n = rate * dt + Rand(); n >= 1; n -= 1)
    Emit(kSpark, m_mower.mower_x + c * 26 + Range(-8, 8), 4, m_mower.mower_y + s * 26 + Range(-8, 8),
         c * Range(60, 200) + Range(-120, 120), Range(40, 180), s * Range(60, 200) + Range(-120, 120), Range(0.2f, 0.5f), 2.5f,
         1, C(0xFFF2B0, 1), C(0xFF6A1A, 0), 0.4f, 420);
  if (phase == 2 && Rand() < 18 * dt)
    Emit(kSmoke, rx, 4, rz, Range(-10, 10), 8, Range(-10, 10), 1.0f, 8, 26, C(0x8A7458, 0.4f), C(0x6A5A44, 0), 1, 0);
}

void Effects::Ambient(float dt, float fx, float fy)
{
  auto near = [&](float x, float y) { return std::fabs(x - fx) < kAmbientRadius && std::fabs(y - fy) < kAmbientRadius; };
  for (auto [x, y] : m_torches)
  {
    if (!near(x, y))
      continue;
    for (float n = 24 * dt + Rand(); n >= 1; n -= 1)
      Fire(x, scene::kTorchPx, y, 0.75f);
    if (Rand() < 2.5f * dt)
      Emit(kSpark, x, scene::kTorchPx + 6, y, Range(-12, 12), Range(30, 60), Range(-12, 12), Range(0.8f, 1.4f), 1.6f, 0.6f,
           C(0xFFC060, 1), C(0xFF5A1A, 0), 0.6f, -10);
    if (Rand() < 2.5f * dt)
      Smoke(x, scene::kTorchPx + 10, y, 0.6f, C(0x403840, 0.3f));
  }
  for (auto [x, y] : m_chimneys)
    if (near(x, y) && Rand() < 2.2f * dt)
      Smoke(x, scene::kChimneyTopPx + 2, y, 1, C(0x8A8494, 0.42f));
  for (Burner& b : m_burners)
  {
    b.left -= dt;
    for (float n = 30 * dt * std::min(1.f, b.left / 2) + Rand(); n >= 1; n -= 1)
      Fire(b.x + Range(-14, 14), 4, b.z + Range(-10, 10), 1.3f);
    if (Rand() < 6 * dt)
      Smoke(b.x, 20, b.z, 1.4f, C(0x302C32, 0.55f));
  }
  m_burners.erase(std::remove_if(m_burners.begin(), m_burners.end(), [](const Burner& b) { return b.left <= 0; }),
                  m_burners.end());
  // Fireflies drift around the viewer, re-seeding when left behind.
  if (m_flies.size() < size_t(kFlies))
    m_flies.push_back({fx + Range(-400, 400), Range(6, 40), fy + Range(-400, 400), Range(0, xm::kTau)});
  for (Fly& f : m_flies)
  {
    f.phase += dt;
    f.x += std::sin(f.phase * 0.7f + f.y) * 14 * dt;
    f.z += std::cos(f.phase * 0.5f + f.x * 0.01f) * 14 * dt;
    f.y = std::clamp(f.y + std::sin(f.phase * 1.3f) * 6 * dt, 4.f, 50.f);
    if (std::fabs(f.x - fx) > 450 || std::fabs(f.z - fy) > 450)
    {
      f.x = fx + Range(-400, 400);
      f.z = fy + Range(-400, 400);
    }
  }
}

void Effects::Update(float dt, float fx, float fy)
{
  m_time += dt;
  m_since_frame = std::min(m_since_frame + dt, 0.1f);
  Spray(dt);
  Ambient(dt, fx, fy);
  for (Particle& p : m_particles)
  {
    p.age += dt;
    const float k = std::max(0.f, 1 - p.drag * dt);
    p.vx *= k; p.vy *= k; p.vz *= k;
    p.vy -= p.gravity * dt;
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    if (p.y < 0.5f && p.gravity > 0)  // land: water and chunks settle, sparks die
    {
      p.y = 0.5f;
      p.vy = -p.vy * 0.25f;
      p.vx *= 0.5f; p.vz *= 0.5f;
      if (p.kind == kSpark)
        p.age = p.life;
    }
  }
  m_particles.erase(std::remove_if(m_particles.begin(), m_particles.end(), [](const Particle& p) { return p.age >= p.life; }),
                    m_particles.end());
  for (Flash& f : m_flashes)
    f.age += dt;
  m_flashes.erase(std::remove_if(m_flashes.begin(), m_flashes.end(), [](const Flash& f) { return f.age >= f.life; }),
                  m_flashes.end());
}

void Effects::CollectLights(std::vector<scene::Light>& out) const
{
  int i = 0;
  for (auto [x, y] : m_torches)
  {
    const float flicker = 0.82f + 0.12f * std::sin(m_time * 13 + i) + 0.06f * std::sin(m_time * 31 + i * 2.7f);
    out.push_back({x, scene::kTorchPx + 4, y, 120 * flicker, 1.1f * flicker, 0.55f * flicker, 0.18f});
    ++i;
  }
  for (const Flash& f : m_flashes)
  {
    const float k = 1 - f.age / f.life;
    out.push_back({f.x, f.y, f.z, f.radius * (0.6f + 0.4f * k), f.r * k, f.g * k, f.b * k});
  }
  for (const Burner& b : m_burners)
  {
    const float k = std::min(1.f, b.left / 2) * (0.85f + 0.15f * std::sin(m_time * 17));
    out.push_back({b.x, 20, b.z, 200, 1.3f * k, 0.6f * k, 0.2f * k});
  }
  for (const scene::Shot& s : m_shots)
  {
    const XrVector3f at = Launch(s.x + s.vx * m_since_frame, s.y + s.vy * m_since_frame, s.mine);
    const float x = at.x, y = at.y, z = at.z;
    if (s.kind == 1)
      out.push_back({x, y, z, 110, 1.2f, 0.6f, 0.2f});
    else if (s.kind == 2)
      out.push_back({x, y, z, 70, 0.6f, 0.9f, 0.2f});
  }
  if (m_mower.has_mower && m_mower.mower_phase == 2)
    out.push_back({m_mower.mower_x, 10, m_mower.mower_y, 150, 1.1f, 0.6f, 0.25f});
}

void Effects::Quad(std::vector<Vertex>& out, float x, float y, float z, float size, uint32_t c, float ex, float ey,
                   float ez, int row)
{
  // Billboard facing the eye; (ex, ey, ez) != 0 stretches it along that direction (sparks, the hose stream).
  float tx = m_eye.x - x, ty = m_eye.y - y, tz = m_eye.z - z;
  const float tl = std::max(1e-3f, std::sqrt(tx * tx + ty * ty + tz * tz));
  tx /= tl; ty /= tl; tz /= tl;
  float ax, ay, az, bx, by, bz;
  const float el = std::sqrt(ex * ex + ey * ey + ez * ez);
  if (el > 1e-3f)
  {
    ax = ex / 2; ay = ey / 2; az = ez / 2;  // along the streak (half length)
    bx = ey * tz - ez * ty; by = ez * tx - ex * tz; bz = ex * ty - ey * tx;  // across it, facing the eye
    const float bl = std::max(1e-3f, std::sqrt(bx * bx + by * by + bz * bz)) / (size / 2);
    bx /= bl; by /= bl; bz /= bl;
  }
  else
  {
    // right = up x toEye, up' = toEye x right
    float rx = tz, rz = -tx;
    const float rl = std::hypot(rx, rz);
    if (rl < 1e-3f) { rx = 1; rz = 0; } else { rx /= rl; rz /= rl; }
    ax = rx * size / 2; ay = 0; az = rz * size / 2;
    bx = (ty * rz) * size / 2; by = (tz * rx - tx * rz) * size / 2; bz = (-ty * rx) * size / 2;
  }
  const float v0 = row / 4.f, v1 = (row + 1) / 4.f;
  const Vertex a{x - ax - bx, y - ay - by, z - az - bz, 0, v1, c}, b{x + ax - bx, y + ay - by, z + az - bz, 1, v1, c},
      d{x + ax + bx, y + ay + by, z + az + bz, 1, v0, c}, e{x - ax + bx, y - ay + by, z - az + bz, 0, v0, c};
  out.insert(out.end(), {a, b, d, a, d, e});
}

void Effects::Prepare(XrVector3f eye)
{
  m_eye = eye;
  m_soft.clear();
  m_glow.clear();
  for (const Particle& p : m_particles)
  {
    const float t = std::clamp(p.age / p.life, 0.f, 1.f);
    const uint32_t c = Mix(p.c0, p.c1, t);
    const float size = p.size0 + (p.size1 - p.size0) * t;
    switch (p.kind)
    {
    case kSmoke: Quad(m_soft, p.x, p.y, p.z, size, c, 0, 0, 0, 1); break;
    case kWater:
    case kChunk: Quad(m_soft, p.x, p.y, p.z, size, c, 0, 0, 0, 0); break;
    case kFire: Quad(m_glow, p.x, p.y + size * 0.3f, p.z, size, c, 0, 0, 0, 2); break;
    case kSpark: Quad(m_glow, p.x, p.y, p.z, size, c, p.vx * 0.03f, p.vy * 0.03f, p.vz * 0.03f, 3); break;
    case kGlow:
    default: Quad(m_glow, p.x, p.y, p.z, size, c, 0, 0, 0, 0); break;
    }
  }
  // Shots themselves.
  for (const scene::Shot& s : m_shots)
  {
    const XrVector3f at = Launch(s.x + s.vx * m_since_frame, s.y + s.vy * m_since_frame, s.mine);
    const float x = at.x, y = at.y, z = at.z;
    switch (s.kind)
    {
    case 0: Quad(m_soft, x, y, z, 6, C(0xD8F6FF, 0.75f), s.vx * 0.03f, 0, s.vy * 0.03f, 3); break;
    case 1:
      Quad(m_glow, x, y, z, 14, C(0xFFB347, 0.95f), 0, 0, 0, 0);
      Quad(m_glow, x, y, z, 5, C(0xFFF6C9, 1), 0, 0, 0, 0);
      break;
    case 2:
      Quad(m_glow, x, y, z, 16, C(0xD6FF3B, 0.8f), 0, 0, 0, 0);
      Quad(m_glow, x, y, z, 6, C(0xF6FFD0, 1), 0, 0, 0, 0);
      break;
    case 3: Quad(m_soft, x, y, z, 12, C(0xE8F8DA, 0.25f), 0, 0, 0, 1); break;
    default: Quad(m_soft, x, y, z, 7, C(0xFFFBE8, 1), 0, 0, 0, 0); break;
    }
  }
  // Street lamp halos (the light on the ground comes from the scene shader).
  for (auto [x, y] : m_lamps)
  {
    Quad(m_glow, x, scene::kLampHeadPx - 1, y, 36, C(0xE8C8FF, 0.5f), 0, 0, 0, 0);
    Quad(m_glow, x, scene::kLampHeadPx - 1, y, 110, C(0xC890FF, 0.10f), 0, 0, 0, 0);
  }
  for (auto [x, y] : m_torches)
    Quad(m_glow, x, scene::kTorchPx + 6, y, 46, C(0xFF8A3A, 0.22f), 0, 0, 0, 0);
  for (const Fly& f : m_flies)
  {
    const float blink = 0.5f + 0.5f * std::sin(f.phase * 3 + f.x);
    Quad(m_glow, f.x, f.y, f.z, 4, C(0xDFFF8A, blink * blink), 0, 0, 0, 0);
  }
}

void Effects::Draw(const xm::Mat& mvp, const float clip[4], float fog)
{
  if (m_soft.empty() && m_glow.empty())
    return;
  glUseProgram(m_program);
  glBindVertexArray(m_vao);
  glActiveTexture(GL_TEXTURE0);
  glBindTexture(GL_TEXTURE_2D, m_atlas);
  glUniformMatrix4fv(m_u_mvp, 1, GL_FALSE, mvp.data());
  glUniform4f(m_u_clip, clip[0], clip[1], clip[2], clip[3]);
  glUniform4f(m_u_fog, 0.10f, 0.07f, 0.17f, fog);
  glEnable(GL_DEPTH_TEST);
  glDepthMask(GL_FALSE);
  glEnable(GL_BLEND);
  glBindBuffer(GL_ARRAY_BUFFER, m_vbo);
  glEnableVertexAttribArray(0);
  glEnableVertexAttribArray(1);
  glEnableVertexAttribArray(2);
  glDisableVertexAttribArray(3);
  auto pass = [&](const std::vector<Vertex>& v, bool add) {
    if (v.empty())
      return;
    glBufferData(GL_ARRAY_BUFFER, GLsizeiptr(v.size() * sizeof(Vertex)), v.data(), GL_STREAM_DRAW);
    glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, sizeof(Vertex), (void*)offsetof(Vertex, x));
    glVertexAttribPointer(1, 2, GL_FLOAT, GL_FALSE, sizeof(Vertex), (void*)offsetof(Vertex, u));
    glVertexAttribPointer(2, 4, GL_UNSIGNED_BYTE, GL_TRUE, sizeof(Vertex), (void*)offsetof(Vertex, rgba));
    glUniform1f(m_u_add, add ? 1.f : 0.f);
    if (add)
      glBlendFuncSeparate(GL_ONE, GL_ONE, GL_ZERO, GL_ONE);  // alpha stays as it was, for passthrough
    else
      glBlendFuncSeparate(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA, GL_ONE, GL_ONE_MINUS_SRC_ALPHA);
    glDrawArrays(GL_TRIANGLES, 0, GLsizei(v.size()));
  };
  pass(m_soft, false);
  pass(m_glow, true);
  glDisable(GL_BLEND);
  glDepthMask(GL_TRUE);
}

void Effects::DrawSky(const xm::Mat& view_proj, XrVector3f head, XrVector3f moon)
{
  glUseProgram(m_sky_program);
  glBindVertexArray(m_vao);
  glUniformMatrix4fv(m_u_sky_vp, 1, GL_FALSE, view_proj.data());
  glUniform3f(m_u_sky_head, head.x, head.y, head.z);
  glUniform3f(m_u_sky_moon, moon.x, moon.y, moon.z);
  glUniform1f(m_u_sky_time, m_time);
  glDisable(GL_DEPTH_TEST);
  glDepthMask(GL_FALSE);
  glDisable(GL_BLEND);
  glBindBuffer(GL_ARRAY_BUFFER, m_sky_vbo);
  glEnableVertexAttribArray(0);
  for (int i = 1; i < 4; ++i)
    glDisableVertexAttribArray(i);
  glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, 3 * sizeof(float), nullptr);
  glDrawArrays(GL_TRIANGLES, 0, 36);
  glDepthMask(GL_TRUE);
  glEnable(GL_DEPTH_TEST);
}

void Effects::DrawGadget(const xm::Mat& view_proj, const XrPosef& aim, int weapon, bool firing)
{
  // A nozzle in metres along the aim ray (-Z): a body and a tip, flat-shaded faces.
  const uint32_t body = C(weapon == 0 ? 0x2F8A4A : weapon == 1 ? 0xE0701A : weapon == 2 ? 0x9AC020 : 0x8AA070, 1);
  const uint32_t tip = C(weapon == 0 ? 0xC8A050 : kWeaponColor[std::clamp(weapon, 0, 4)], 1);
  std::vector<Vertex> v;
  auto box = [&](float x0, float y0, float z0, float x1, float y1, float z1, uint32_t c) {
    const float p[8][3] = {{x0, y0, z0}, {x1, y0, z0}, {x1, y1, z0}, {x0, y1, z0},
                           {x0, y0, z1}, {x1, y0, z1}, {x1, y1, z1}, {x0, y1, z1}};
    const int f[6][4] = {{0, 1, 2, 3}, {5, 4, 7, 6}, {4, 0, 3, 7}, {1, 5, 6, 2}, {3, 2, 6, 7}, {4, 5, 1, 0}};
    const float shade[6] = {0.85f, 0.7f, 0.75f, 0.75f, 1.0f, 0.5f};
    for (int i = 0; i < 6; ++i)
    {
      const uint32_t sc = Mix(c & 0xFF000000u, c, shade[i]) | 0xFF000000u;
      Vertex q[4];
      for (int k = 0; k < 4; ++k)
        q[k] = {p[f[i][k]][0], p[f[i][k]][1], p[f[i][k]][2], 0.5f, 0.125f, sc};
      v.insert(v.end(), {q[0], q[1], q[2], q[0], q[2], q[3]});
    }
  };
  box(-0.016f, -0.02f, -0.02f, 0.016f, 0.016f, 0.10f, body);   // grip/body behind the hand
  box(-0.011f, -0.011f, -0.17f, 0.011f, 0.011f, -0.02f, body);  // barrel
  box(-0.014f, -0.014f, -0.20f, 0.014f, 0.014f, -0.17f, tip);   // nozzle tip
  const xm::Mat model = xm::Mul(xm::Translate(aim.position.x, aim.position.y, aim.position.z), xm::Rotation(aim.orientation));
  glUseProgram(m_program);
  glBindVertexArray(m_vao);
  glActiveTexture(GL_TEXTURE0);
  glBindTexture(GL_TEXTURE_2D, m_atlas);
  const xm::Mat mvp = xm::Mul(view_proj, model);
  glUniformMatrix4fv(m_u_mvp, 1, GL_FALSE, mvp.data());
  glUniform4f(m_u_clip, -1e9f, -1e9f, 1e9f, 1e9f);
  glUniform4f(m_u_fog, 0, 0, 0, 0);
  glUniform1f(m_u_add, 0);
  glEnable(GL_DEPTH_TEST);
  glDepthMask(GL_TRUE);
  glDisable(GL_BLEND);
  glBindBuffer(GL_ARRAY_BUFFER, m_vbo);
  glEnableVertexAttribArray(0);
  glEnableVertexAttribArray(1);
  glEnableVertexAttribArray(2);
  glDisableVertexAttribArray(3);
  auto draw = [&](const std::vector<Vertex>& q) {
    glBufferData(GL_ARRAY_BUFFER, GLsizeiptr(q.size() * sizeof(Vertex)), q.data(), GL_STREAM_DRAW);
    glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, sizeof(Vertex), (void*)offsetof(Vertex, x));
    glVertexAttribPointer(1, 2, GL_FLOAT, GL_FALSE, sizeof(Vertex), (void*)offsetof(Vertex, u));
    glVertexAttribPointer(2, 4, GL_UNSIGNED_BYTE, GL_TRUE, sizeof(Vertex), (void*)offsetof(Vertex, rgba));
    glDrawArrays(GL_TRIANGLES, 0, GLsizei(q.size()));
  };
  draw(v);
  // The tip glows (brighter while firing): an additive soft dot facing +Z (the head is behind the hand).
  const uint32_t g = C(kWeaponColor[std::clamp(weapon, 0, 4)], firing ? 0.95f : 0.35f);
  const float s = firing ? 0.045f : 0.025f, z = -0.205f;
  const Vertex a{-s, -s, z, 0, 0.25f, g}, b{s, -s, z, 1, 0.25f, g}, c{s, s, z, 1, 0, g}, d{-s, s, z, 0, 0, g};
  glEnable(GL_BLEND);
  glBlendFunc(GL_ONE, GL_ONE);
  glDepthMask(GL_FALSE);
  glUniform1f(m_u_add, 1);
  draw({a, b, c, a, c, d});
  glDepthMask(GL_TRUE);
  glDisable(GL_BLEND);
}
}  // namespace fx

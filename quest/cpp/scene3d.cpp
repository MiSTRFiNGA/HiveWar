#include "scene3d.h"

#include <android/log.h>

#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstring>
#include <sstream>

#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, "HiveWarVR", __VA_ARGS__)
#define LOGE(...) __android_log_print(ANDROID_LOG_ERROR, "HiveWarVR", __VA_ARGS__)

namespace scene
{
namespace
{
constexpr float kBaseDepth = 26;  // tabletop slab under the board
constexpr float kBlobAlpha = 0.5f;
constexpr int kFloorSlices = 48;           // strips along the lane (the texture is linear; strips keep lighting smooth)
constexpr float kLampSpacingPx = 260;      // neon lamps along both lane edges
constexpr float kNeonWidthPx = 5;
constexpr uint32_t kNeonLeft = 0xFFCC33FF, kNeonRight = 0xFFFFEE22;  // the flat game's #f3c and #2ef (0xAABBGGRR)
constexpr float kBackdropWidthLanes = 3.2f; // the level backdrop at the hive end, in lane widths
const char* kShotNames[5] = {"hose", "soda", "disc", "blower", "citation"};
const char* kKillNames[5] = {"goo", "acid", "psy", "cyber", "boss"};

const char* kVertex = R"(#version 300 es
uniform mat4 uMVP;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec2 aUv;
layout(location = 2) in vec4 aColor;
layout(location = 3) in vec4 aFx;
out vec2 vUv;
out vec4 vColor;
out vec3 vPos;
out vec4 vFx;
out float vDepth;
void main() {
  gl_Position = uMVP * vec4(aPos, 1.0);
  vUv = aUv;
  vColor = vec4(pow(aColor.rgb, vec3(2.2)), aColor.a);  // colours are given in sRGB; shading is linear
  vPos = aPos;
  vFx = aFx;
  vDepth = gl_Position.w;
})";
// Night lighting: a cool moonlit ambient plus point lights (street lamps, torches, fire, muzzle flashes).
// vFx: x glow, y hit-white, z animated water, w blended (soft shadows: no cut-out, alpha kept).
const char* kFragment = R"(#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec4 uClip;
uniform vec4 uFog;
uniform float uTime;
uniform vec4 uLights[12];
uniform vec3 uLightColors[12];
uniform int uLightCount;
in vec2 vUv;
in vec4 vColor;
in vec3 vPos;
in vec4 vFx;
in float vDepth;
out vec4 outColor;
void main() {
  if (vPos.x < uClip.x || vPos.z < uClip.y || vPos.x > uClip.z || vPos.z > uClip.w) discard;
  vec4 c;
  if (vFx.z > 0.5) {
    vec2 a = vUv + uTime * vec2(0.031, 0.017);
    vec2 b = vUv * 1.31 + uTime * vec2(-0.022, 0.029);
    c = mix(texture(uTex, a), texture(uTex, b), 0.5) * vColor;
    float s = sin(vPos.x * 0.23 + uTime * 1.7) * sin(vPos.z * 0.19 - uTime * 1.3)
            + 0.5 * sin((vPos.x + vPos.z) * 0.11 + uTime * 0.9);
    c.rgb += vec3(0.55, 0.85, 1.0) * pow(max(s, 0.0), 6.0) * 0.7;
  } else {
    c = texture(uTex, vUv) * vColor;
  }
  if (vFx.w < 0.5 && c.a < 0.5) discard;
  vec3 light = vec3(0.46, 0.44, 0.66);
  for (int i = 0; i < 12; ++i) {
    if (i >= uLightCount) break;
    float k = clamp(1.0 - length(uLights[i].xyz - vPos) / uLights[i].w, 0.0, 1.0);
    light += uLightColors[i] * k * k * 1.8;
  }
  vec3 col = c.rgb * light + c.rgb * vFx.x * 1.6;
  if (vFx.z > 0.5) col += vec3(0.04, 0.16, 0.22);  // the pool's underwater lights
  col = mix(col, vec3(1.0), vFx.y * 0.85);
  float f = vFx.x > 0.99 ? 0.0 : 1.0 - exp(-max(vDepth, 0.0) * uFog.w);  // full glow (backdrop, neon) ignores fog
  outColor = vec4(mix(col, pow(uFog.rgb, vec3(2.2)), f), vFx.w > 0.5 ? c.a : 1.0);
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
    LOGE("scene shader: %s", log);
  }
  return s;
}

uint32_t Shade(uint32_t rgba, float k)
{
  auto ch = [&](int sh) { return uint32_t(std::min(255.f, float((rgba >> sh) & 255) * k)) << sh; };
  return ch(0) | ch(8) | ch(16) | (rgba & 0xFF000000u);
}

// Soft white pictures: a round blob (shadows, glows) and a rounded rectangle (house shadows).
Image SoftPicture(bool rect)
{
  constexpr int n = 64;
  Image img;
  img.width = img.height = n;
  img.rgba.resize(n * n * 4);
  for (int y = 0; y < n; ++y)
    for (int x = 0; x < n; ++x)
    {
      const float u = (x + 0.5f) / n * 2 - 1, v = (y + 0.5f) / n * 2 - 1;
      float a;
      if (rect)
      {
        const float e = std::max(std::fabs(u), std::fabs(v));
        a = std::clamp((1 - e) / 0.3f, 0.f, 1.f);
      }
      else
      {
        const float d = std::hypot(u, v);
        a = std::clamp(1 - d, 0.f, 1.f);
        a = a * a * (3 - 2 * a);
      }
      uint8_t* p = &img.rgba[(y * n + x) * 4];
      p[0] = p[1] = p[2] = 255;
      p[3] = uint8_t(255 * a);
    }
  return img;
}

Scene3D::Vertex V(float x, float y, float z, float u, float v, uint32_t c = 0xFFFFFFFF)
{
  return Scene3D::Vertex{x, y, z, u, v, uint8_t(c), uint8_t(c >> 8), uint8_t(c >> 16), uint8_t(c >> 24)};
}
}  // namespace

int ShotKind(const std::string& name)
{
  for (int i = 0; i < 5; ++i)
    if (name == kShotNames[i])
      return i;
  return 0;
}

bool Scene3D::Init(ImageLoader loader)
{
  m_loader = std::move(loader);
  m_program = glCreateProgram();
  glAttachShader(m_program, Compile(GL_VERTEX_SHADER, kVertex));
  glAttachShader(m_program, Compile(GL_FRAGMENT_SHADER, kFragment));
  glLinkProgram(m_program);
  GLint ok = 0;
  glGetProgramiv(m_program, GL_LINK_STATUS, &ok);
  if (!ok)
    return false;
  m_u_mvp = glGetUniformLocation(m_program, "uMVP");
  m_u_clip = glGetUniformLocation(m_program, "uClip");
  m_u_fog = glGetUniformLocation(m_program, "uFog");
  m_u_tex = glGetUniformLocation(m_program, "uTex");
  m_u_time = glGetUniformLocation(m_program, "uTime");
  m_u_lights = glGetUniformLocation(m_program, "uLights");
  m_u_light_colors = glGetUniformLocation(m_program, "uLightColors");
  m_u_light_count = glGetUniformLocation(m_program, "uLightCount");
  glGenVertexArrays(1, &m_vao);
  glGenBuffers(1, &m_static_vbo);
  glGenBuffers(1, &m_static_soft_vbo);
  glGenBuffers(1, &m_dynamic_vbo);

  Image white;
  white.width = white.height = 1;
  white.rgba = {255, 255, 255, 255};
  m_textures.push_back({Upload(white, false), 1, 1});
  m_white = 0;
  Image dot;
  dot.width = dot.height = 32;
  dot.rgba.resize(32 * 32 * 4);
  for (int y = 0; y < 32; ++y)
    for (int x = 0; x < 32; ++x)
    {
      const float d = std::hypot(x - 15.5f, y - 15.5f) / 16;
      uint8_t* p = &dot.rgba[(y * 32 + x) * 4];
      p[0] = p[1] = p[2] = uint8_t(255 * std::clamp(1.3f - d * 0.6f, 0.f, 1.f));
      p[3] = d < 0.95f ? 255 : 0;
    }
  m_textures.push_back({Upload(dot, false), 32, 32});
  m_dot = 1;
  m_textures.push_back({Upload(SoftPicture(false), false), 64, 64});
  m_soft = 2;
  m_textures.push_back({Upload(SoftPicture(true), false), 64, 64});
  m_soft_rect = 3;
  return true;
}

GLuint Scene3D::Upload(const Image& img, bool repeat)
{
  GLuint t = 0;
  glGenTextures(1, &t);
  glBindTexture(GL_TEXTURE_2D, t);
  glTexImage2D(GL_TEXTURE_2D, 0, GL_SRGB8_ALPHA8, img.width, img.height, 0, GL_RGBA, GL_UNSIGNED_BYTE, img.rgba.data());
  glGenerateMipmap(GL_TEXTURE_2D);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR_MIPMAP_LINEAR);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR);
  const GLint wrap = repeat ? GL_REPEAT : GL_CLAMP_TO_EDGE;
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, wrap);
  glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, wrap);
  constexpr GLenum kMaxAnisotropy = 0x84FE;  // GL_TEXTURE_MAX_ANISOTROPY_EXT (ground seen at grazing angles)
  glTexParameterf(GL_TEXTURE_2D, kMaxAnisotropy, 4.f);
  while (glGetError() != GL_NO_ERROR)
  {
  }
  return t;
}

int Scene3D::TextureFor(const std::string& path)
{
  auto it = m_by_path.find(path);
  if (it != m_by_path.end())
    return it->second;
  Image img;
  int id = m_white;
  if (m_loader && m_loader(path, img) && img.width > 0)
  {
    const bool repeat = path.rfind("env/", 0) == 0;  // the level's floor and wall art tile
    m_textures.push_back({Upload(img, repeat), img.width, img.height});
    id = int(m_textures.size()) - 1;
  }
  else
    LOGE("scene: picture %s did not load", path.c_str());
  m_by_path[path] = id;
  return id;
}

// World message, one line each:
//   Z x0 x1 nearY tileLen behind wallH tilesAcross wallUnits density
//   I path sideL sideR backdrop     (art paths under game/assets, '-' = none)
void Scene3D::SetWorld(const std::string& text)
{
  std::istringstream in(text);
  std::string line;
  Corridor c;
  bool shaped = false;
  while (std::getline(in, line))
  {
    if (line.size() < 2)
      continue;
    std::istringstream ls(line.substr(2));
    if (line[0] == 'Z')
      shaped = bool(ls >> c.x0 >> c.x1 >> c.near_y >> c.tile_len >> c.behind >> c.wall_h >> c.tiles_across >> c.wall_units >>
                    c.density);
    else if (line[0] == 'I')
    {
      std::string v[4];
      ls >> v[0] >> v[1] >> v[2] >> v[3];
      auto keep = [](const std::string& x) { return x == "-" ? std::string() : x; };
      c.path = keep(v[0]); c.side_l = keep(v[1]); c.side_r = keep(v[2]); c.backdrop = keep(v[3]);
    }
  }
  if (!shaped || c.x1 <= c.x0 || c.tile_len <= 0 || c.density <= 0 || c.wall_units <= 0 || c.tiles_across <= 0)
  {
    LOGE("scene: bad world message");
    return;
  }
  m_corridor = c;
  m_lamps.clear();
  const float far_y = FarY();
  for (float y = c.near_y + c.behind; y > far_y; y -= kLampSpacingPx)
  {
    m_lamps.emplace_back(c.x0 + 8, y);
    m_lamps.emplace_back(c.x1 - 8, y);
  }
  m_world_dirty = true;
  ++m_world_version;
}

std::vector<std::pair<float, float>> Scene3D::Chimneys() const { return {}; }

// The horizon (depth 0): density / 0.19 tiles out, less the density / 1.19 at the squad's feet.
float Scene3D::FarY() const
{
  const Corridor& c = m_corridor;
  return c.near_y - c.tile_len * (c.density / 0.19f - c.density / 1.19f);
}

void Scene3D::Quad(Batches& b, int tex, const Vertex& a, const Vertex& c, const Vertex& d, const Vertex& e)
{
  auto& v = b[tex];
  v.insert(v.end(), {a, c, d, a, d, e});
}

void Scene3D::Box(Batches& b, int top_tex, int side_tex, float x0, float y0, float x1, float y1, float h,
                  uint32_t top_rgba, uint32_t side_rgba, float period, float base, uint8_t emit)
{
  auto vert = [&](float x, float y, float z, float u, float v, uint32_t c) {
    Vertex out = V(x, y, z, u, v, c);
    out.emit = emit;
    return out;
  };
  auto uv = [&](float w, float stretch) { return period > 0 ? w / period : stretch; };
  Quad(b, top_tex, vert(x0, h, y0, uv(x0, 0), uv(y0, 0), top_rgba), vert(x1, h, y0, uv(x1, 1), uv(y0, 0), top_rgba),
       vert(x1, h, y1, uv(x1, 1), uv(y1, 1), top_rgba), vert(x0, h, y1, uv(x0, 0), uv(y1, 1), top_rgba));
  const float vh = period > 0 ? (h - base) / period : 1;
  struct Side { float ax, ay, bx, by, light; } sides[4] = {
      {x0, y1, x1, y1, 1.0f}, {x1, y0, x0, y0, 0.62f}, {x1, y1, x1, y0, 0.8f}, {x0, y0, x0, y1, 0.8f}};
  for (const Side& s : sides)
  {
    const uint32_t c = Shade(side_rgba, s.light);
    const float len = std::hypot(s.bx - s.ax, s.by - s.ay), ul = period > 0 ? len / period : 1;
    Quad(b, side_tex, vert(s.ax, base, s.ay, 0, vh, c), vert(s.bx, base, s.by, ul, vh, c),
         vert(s.bx, h, s.by, ul, 0, c), vert(s.ax, h, s.ay, 0, 0, c));
  }
}

// A soft shadow on the ground (blended, drawn after the opaque scene).
void Scene3D::Shadow(Batches& soft, int tex, float x0, float y0, float x1, float y1, float alpha)
{
  const uint32_t c = uint32_t(std::clamp(alpha, 0.f, 1.f) * 255) << 24;
  auto vert = [&](float x, float z, float u, float v) {
    Vertex out = V(x, 0.2f, z, u, v, c);
    out.soft = 255;
    return out;
  };
  Quad(soft, tex, vert(x0, y0, 0, 0), vert(x1, y0, 1, 0), vert(x1, y1, 1, 1), vert(x0, y1, 0, 1));
}

void Scene3D::Cross(Batches& b, int tex, float x, float y, float h)
{
  const Texture& t = m_textures[tex];
  const float w = h * t.width / std::max(1, t.height) / 2;
  Quad(b, tex, V(x - w, 0, y, 0, 1), V(x + w, 0, y, 1, 1), V(x + w, h, y, 1, 0), V(x - w, h, y, 0, 0));
  Quad(b, tex, V(x, 0, y - w, 0, 1), V(x, 0, y + w, 1, 1), V(x, h, y + w, 1, 0), V(x, h, y - w, 0, 0));
}

void Scene3D::Upload(GLuint vbo, const Batches& b, std::vector<Range>& ranges)
{
  std::vector<Vertex> all;
  ranges.clear();
  for (auto& [tex, v] : b)
  {
    ranges.push_back({tex, GLint(all.size()), GLsizei(v.size())});
    all.insert(all.end(), v.begin(), v.end());
  }
  glBindBuffer(GL_ARRAY_BUFFER, vbo);
  glBufferData(GL_ARRAY_BUFFER, GLsizeiptr(all.size() * sizeof(Vertex)), all.data(),
               vbo == m_dynamic_vbo ? GL_STREAM_DRAW : GL_STATIC_DRAW);
}

// The static part of the corridor: neon strips along both edges, lamp posts, and the level backdrop standing at
// the hive end (fully glowing, so fog never hides it, as the flat game always shows it above the road).
void Scene3D::BuildWorld()
{
  m_world_dirty = false;
  Batches b, soft;
  const Corridor& c = m_corridor;
  const float y_back = FarY(), y_front = c.near_y + c.behind;
  auto neon = [&](float x, uint32_t col) {
    Vertex q[4] = {V(x - kNeonWidthPx / 2, 0.6f, y_back, 0, 0, col), V(x + kNeonWidthPx / 2, 0.6f, y_back, 1, 0, col),
                   V(x + kNeonWidthPx / 2, 0.6f, y_front, 1, 1, col), V(x - kNeonWidthPx / 2, 0.6f, y_front, 0, 1, col)};
    for (Vertex& v : q)
      v.emit = 255;
    Quad(b, m_white, q[0], q[1], q[2], q[3]);
  };
  neon(c.x0, kNeonLeft);
  neon(c.x1, kNeonRight);
  for (auto [x, y] : m_lamps)
  {
    const uint32_t col = x < LaneMidX() ? kNeonLeft : kNeonRight;
    Box(b, m_white, m_white, x - 1.6f, y - 1.6f, x + 1.6f, y + 1.6f, kLampHeadPx - 3, 0xFF30303A, 0xFF3A3A48, 0);
    Box(b, m_white, m_white, x - 4, y - 4, x + 4, y + 4, kLampHeadPx + 2, col, col, 0, kLampHeadPx - 3, 255);
  }
  if (!c.backdrop.empty())
  {
    const int tex = TextureFor(c.backdrop);
    const Texture& t = m_textures[tex];
    const float w = (c.x1 - c.x0) * kBackdropWidthLanes, h = w * t.height / std::max(1, t.width);
    const float mid = LaneMidX(), y = FarY() - 4;
    Vertex q[4] = {V(mid - w / 2, 0, y, 0, 1), V(mid + w / 2, 0, y, 1, 1), V(mid + w / 2, h, y, 1, 0), V(mid - w / 2, h, y, 0, 0)};
    for (Vertex& v : q)
      v.emit = 255;
    Quad(b, tex, q[0], q[1], q[2], q[3]);
  }
  Upload(m_static_vbo, b, m_static);
  Upload(m_static_soft_vbo, soft, m_static_soft);
  m_world_ready = true;
  LOGI("scene: corridor x %.0f..%.0f, y %.0f..%.0f, path %s", c.x0, c.x1, FarY(), c.near_y, c.path.c_str());
}

// Floor and walls for this frame's scroll. Along the lane the flat game's tile coordinate is
// vAt = density / (0.19 + z) + scroll, which is (near_y - y) / tile_len + density / 1.19 + scroll here: linear.
void Scene3D::BuildCorridor(float scroll, const DrawParams& p, Batches& b)
{
  const Corridor& c = m_corridor;
  const int floor = c.path.empty() ? m_white : TextureFor(c.path);
  const int left = c.side_l.empty() ? -1 : TextureFor(c.side_l);
  const int right = c.side_r.empty() ? left : TextureFor(c.side_r);
  const float base = c.density / 1.19f + scroll;
  auto tile = [&](float y) { return (c.near_y - y) / c.tile_len + base; };
  const uint32_t floor_col = c.path.empty() ? 0xFF3A1821 : 0xFFFFFFFF;
  const float y_far = FarY(), y_near = c.near_y + c.behind;
  for (int i = 0; i < kFloorSlices; ++i)
  {
    const float ya = y_far + (y_near - y_far) * i / kFloorSlices, yb = y_far + (y_near - y_far) * (i + 1) / kFloorSlices;
    const float va = -tile(ya), vb = -tile(yb);
    Quad(b, floor, V(c.x0, 0, ya, 0, va, floor_col), V(c.x1, 0, ya, c.tiles_across, va, floor_col),
         V(c.x1, 0, yb, c.tiles_across, vb, floor_col), V(c.x0, 0, yb, 0, vb, floor_col));
    for (int side = 0; side < 2 && left >= 0; ++side)
    {
      const float x = side ? c.x1 : c.x0;
      const float ua = -tile(ya) / c.wall_units, ub = -tile(yb) / c.wall_units;
      const uint32_t shade = side ? 0xFFD8D8D8 : 0xFFC8C8C8;
      const float wh = c.wall_h * p.wall_scale, vt = 1 - p.wall_scale;  // a lowered wall shows the panel's lower part
      Quad(b, side ? right : left, V(x, 0, ya, ua, 1, shade), V(x, 0, yb, ub, 1, shade), V(x, wh, yb, ub, vt, shade),
           V(x, wh, ya, ua, vt, shade));
    }
  }
  if (p.board_base && left >= 0)  // the board cuts the corridor short: close the far end with a wall panel
  {
    const float y = p.clip[1] + 0.5f, wh = c.wall_h * p.wall_scale, uw = (c.x1 - c.x0) / (c.tile_len * c.wall_units);
    Quad(b, left, V(c.x0, 0, y, 0, 1, 0xFFA8A8A8), V(c.x1, 0, y, uw, 1, 0xFFA8A8A8), V(c.x1, wh, y, uw, 1 - p.wall_scale, 0xFFA8A8A8),
         V(c.x0, wh, y, 0, 1 - p.wall_scale, 0xFFA8A8A8));
  }
}

Frame Scene3D::ParseFrame(const std::string& text)
{
  Frame f;
  std::istringstream in(text);
  std::string line, path;
  while (std::getline(in, line))
  {
    if (line.size() < 2)
      continue;
    std::istringstream ls(line.substr(2));
    switch (line[0])
    {
    case 'V': ls >> f.cam_x >> f.cam_y >> f.view_w >> f.view_h >> f.state; f.valid = true; break;
    case 'P':
    {
      int firing = 0;
      if (ls >> f.player_x >> f.player_y)
      {
        f.has_player = true;
        if (ls >> path >> firing)
        {
          f.weapon = ShotKind(path);
          f.firing = firing;
        }
      }
      break;
    }
    case 'A':
    {
      Standee s;
      int left = 0, self = 0, flash = 0;
      if (ls >> path >> s.x >> s.y >> s.h >> left >> self)
      {
        if (ls >> s.step >> flash)
        {
          s.flash = flash;
          float u0 = 0, u1 = 1, v0 = 0, v1 = 1;
          if (ls >> u0 >> u1 && u1 > u0)
          {
            s.u0 = u0;
            s.u1 = u1;
            if (ls >> v0 >> v1 && v1 > v0)
            {
              s.v0 = v0;
              s.v1 = v1;
            }
          }
        }
        s.tex = TextureFor(path);
        s.left = left;
        s.self = self;
        f.standees.push_back(s);
      }
      break;
    }
    case 'G':
    {
      Decal d;
      if (ls >> path >> d.x >> d.y >> d.w >> d.h >> d.angle)
      {
        d.tex = TextureFor(path);
        f.decals.push_back(d);
      }
      break;
    }
    case 'F': ls >> f.scroll; break;
    case 'W':
    {
      Gate g;
      if (ls >> g.x0 >> g.x1 >> g.y >> g.h >> g.look >> g.label && g.x1 > g.x0)
        f.gates.push_back(g);
      break;
    }
    case 'S':
    {
      Shot s;
      if (ls >> path >> s.x >> s.y >> s.vx >> s.vy)
      {
        s.kind = ShotKind(path);
        int mine = 0;
        s.mine = (ls >> mine) && mine == 1;
        f.shots.push_back(s);
      }
      break;
    }
    case 'E':
    {
      Event e;
      std::string kind;
      if (!(ls >> kind >> e.x >> e.y))
        break;
      if (kind == "muzzle" && ls >> e.a >> path)
      {
        e.kind = Event::kMuzzle;
        e.sub = ShotKind(path);
        int mine = 0;
        e.mine = (ls >> mine) && mine == 1;
      }
      else if (kind == "boom")
        e.kind = Event::kBoom;
      else if (kind == "kill" && ls >> path)
      {
        e.kind = Event::kKill;
        for (int i = 0; i < 5; ++i)
          if (path == kKillNames[i])
            e.sub = i;
      }
      else if (kind == "hit" && ls >> e.a >> e.b >> e.c)
        e.kind = Event::kHit;
      else
        break;
      f.events.push_back(e);
      break;
    }
    case 'K':
      f.has_radar = bool(ls >> f.radar[0] >> f.radar[1] >> f.radar[2] >> f.radar[3]);
      break;
    case 'B':
      f.has_hud = bool(ls >> f.hud[0] >> f.hud[1] >> f.hud[2] >> f.hud[3]);
      break;
    case 'D':
    {
      Dot d;
      unsigned rgb = 0;
      if (ls >> std::hex >> rgb >> std::dec >> d.x >> d.y >> d.z >> d.size)
      {
        d.r = uint8_t(rgb >> 16); d.g = uint8_t(rgb >> 8); d.b = uint8_t(rgb);
        f.dots.push_back(d);
      }
      break;
    }
    default: break;
    }
  }
  return f;
}

void Scene3D::DrawBatches(GLuint vbo, const std::vector<Range>& ranges)
{
  glBindBuffer(GL_ARRAY_BUFFER, vbo);
  for (int i = 0; i < 4; ++i)
    glEnableVertexAttribArray(i);
  glVertexAttribPointer(0, 3, GL_FLOAT, GL_FALSE, sizeof(Vertex), (void*)offsetof(Vertex, x));
  glVertexAttribPointer(1, 2, GL_FLOAT, GL_FALSE, sizeof(Vertex), (void*)offsetof(Vertex, u));
  glVertexAttribPointer(2, 4, GL_UNSIGNED_BYTE, GL_TRUE, sizeof(Vertex), (void*)offsetof(Vertex, r));
  glVertexAttribPointer(3, 4, GL_UNSIGNED_BYTE, GL_TRUE, sizeof(Vertex), (void*)offsetof(Vertex, emit));
  for (const Range& r : ranges)
  {
    glBindTexture(GL_TEXTURE_2D, m_textures[r.tex].id);
    glDrawArrays(GL_TRIANGLES, r.first, r.count);
  }
}

// Cutouts turn to face the viewer's head (about the vertical axis) and walk like the flat game's sprites:
// a bob, a squash and a sway on the walk cycle. Each gets a soft blob shadow at its feet.
void Scene3D::BuildStandees(const Frame& frame, const DrawParams& p, Batches& opaque, Batches& soft)
{
  for (const Standee& s : frame.standees)
  {
    if (p.hide_self && s.self)
      continue;
    float nx = p.eye.x - s.x, nz = p.eye.z - s.y;
    const float len = std::hypot(nx, nz);
    if (len < 1e-3f)
      continue;
    nx /= len; nz /= len;
    const float rx = nz, rz = -nx;  // the viewer's right, across the cutout
    const Texture& t = m_textures[s.tex];
    const float wave = std::sin(s.step), lift = std::fabs(wave) * 1.6f;
    const float aspect = t.width * (s.u1 - s.u0) / std::max(1e-3f, t.height * (s.v1 - s.v0));
    const float hw = s.h * aspect / 2 * (1 + std::fabs(wave) * 0.04f);
    const float h = s.h * (1 - std::fabs(wave) * 0.05f);
    const float tilt = wave * 0.05f, ct = std::cos(tilt), st = std::sin(tilt);
    const bool mirror = (s.left ? -1.f : 1.f) * rx < 0;
    const float u0 = mirror ? s.u1 : s.u0, u1 = mirror ? s.u0 : s.u1;
    auto corner = [&](float across, float up, float u, float v) {
      const float a = across * ct - up * st, b = across * st + up * ct;
      Vertex out = V(s.x + rx * a, b + lift, s.y + rz * a, u, v);
      out.flash = s.flash ? 255 : 0;
      return out;
    };
    Quad(opaque, s.tex, corner(-hw, 0, u0, s.v1), corner(hw, 0, u1, s.v1), corner(hw, h, u1, s.v0), corner(-hw, h, u0, s.v0));
    const float sw = s.h * 0.34f, sh = s.h * 0.15f;
    Shadow(soft, m_soft, s.x - sw, s.y - sh, s.x + sw, s.y + sh, kBlobAlpha);
  }
}

namespace
{
// A 5x7 pixel font for gate labels: each row is 5 bits, the high bit on the left.
struct Glyph { char c; uint8_t rows[7]; };
const Glyph kGlyphs[] = {
    {'0', {14, 17, 19, 21, 25, 17, 14}}, {'1', {4, 12, 4, 4, 4, 4, 14}},   {'2', {14, 17, 1, 2, 4, 8, 31}},
    {'3', {30, 1, 1, 14, 1, 1, 30}},     {'4', {2, 6, 10, 18, 31, 2, 2}},  {'5', {31, 16, 30, 1, 1, 17, 14}},
    {'6', {6, 8, 16, 30, 17, 17, 14}},   {'7', {31, 1, 2, 4, 8, 8, 8}},    {'8', {14, 17, 17, 14, 17, 17, 14}},
    {'9', {14, 17, 17, 15, 1, 2, 12}},   {'+', {0, 4, 4, 31, 4, 4, 0}},    {'-', {0, 0, 0, 31, 0, 0, 0}},
    {'x', {0, 0, 17, 10, 4, 10, 17}},    {'W', {17, 17, 17, 21, 21, 21, 10}}, {'P', {30, 17, 17, 30, 16, 16, 16}},
    {'N', {17, 25, 21, 19, 17, 17, 17}},
};
const uint8_t* GlyphRows(char c)
{
  for (const Glyph& g : kGlyphs)
    if (g.c == c)
      return g.rows;
  return nullptr;
}
}  // namespace

// The face is a translucent sheet of the gate's colour, framed by glowing rails, with the label in glowing blocks
// on the side facing the squad (+y).
void Scene3D::BuildGate(const Gate& g, Batches& opaque, Batches& soft)
{
  const uint32_t col = g.look == 0 ? 0xFFFFDC28 : g.look == 1 ? 0xFF3C3CFF : 0xFF828278;  // 0xAABBGGRR
  const uint32_t face = (col & 0x00FFFFFFu) | 0x70000000u;
  auto vert = [&](float x, float y, float z, uint32_t c, bool blended) {
    Vertex v = V(x, y, z, 0.5f, 0.5f, c);
    v.emit = 200;
    v.soft = blended ? 255 : 0;
    return v;
  };
  Quad(soft, m_white, vert(g.x0, 0, g.y, face, true), vert(g.x1, 0, g.y, face, true), vert(g.x1, g.h, g.y, face & 0x30FFFFFFu, true),
       vert(g.x0, g.h, g.y, face & 0x30FFFFFFu, true));
  constexpr float kRail = 3;
  Box(opaque, m_white, m_white, g.x0, g.y - kRail, g.x1, g.y + kRail, g.h + kRail, col, col, 0, g.h - kRail, 255);  // top rail
  Box(opaque, m_white, m_white, g.x0, g.y - kRail, g.x0 + kRail * 2, g.y + kRail, g.h, col, col, 0, 0, 255);
  Box(opaque, m_white, m_white, g.x1 - kRail * 2, g.y - kRail, g.x1, g.y + kRail, g.h, col, col, 0, 0, 255);
  // The label: blocks one cell = h / 16, centred on the face, standing just in front of it.
  const float cell = g.h / 16, gap = cell, glyph_w = 5 * cell + gap;
  const int n = int(g.label.size());
  float x = (g.x0 + g.x1) / 2 - (n * glyph_w - gap) / 2;
  const float top = g.h * 0.72f, z = g.y + kRail + 1;
  const uint32_t ink = 0xFFFFFFFF;
  for (char ch : g.label)
  {
    if (const uint8_t* rows = GlyphRows(ch))
      for (int r = 0; r < 7; ++r)
        for (int k = 0; k < 5; ++k)
          if (rows[r] & (16 >> k))
          {
            const float x0 = x + k * cell, y1 = top - r * cell;
            Quad(opaque, m_white, vert(x0, y1 - cell, z, ink, false), vert(x0 + cell, y1 - cell, z, ink, false),
                 vert(x0 + cell, y1, z, ink, false), vert(x0, y1, z, ink, false));
          }
    x += glyph_w;
  }
}

void Scene3D::Draw(const xm::Mat& view_proj, const Frame& frame, const DrawParams& p)
{
  if (m_world_dirty)
    BuildWorld();
  if (!m_world_ready)
    return;
  glUseProgram(m_program);
  glBindVertexArray(m_vao);
  glActiveTexture(GL_TEXTURE0);
  glUniform1i(m_u_tex, 0);
  const xm::Mat mvp = xm::Mul(view_proj, p.model);
  glUniformMatrix4fv(m_u_mvp, 1, GL_FALSE, mvp.data());
  glUniform4f(m_u_fog, 0.10f, 0.07f, 0.17f, p.fog);
  glUniform1f(m_u_time, p.time);
  float pos[kMaxLights * 4] = {}, col[kMaxLights * 3] = {};
  const int n = std::clamp(p.light_count, 0, kMaxLights);
  for (int i = 0; i < n; ++i)
  {
    const Light& l = p.lights[i];
    pos[i * 4] = l.x; pos[i * 4 + 1] = l.y; pos[i * 4 + 2] = l.z; pos[i * 4 + 3] = std::max(1.f, l.radius);
    col[i * 3] = l.r; col[i * 3 + 1] = l.g; col[i * 3 + 2] = l.b;
  }
  glUniform4fv(m_u_lights, kMaxLights, pos);
  glUniform3fv(m_u_light_colors, kMaxLights, col);
  glUniform1i(m_u_light_count, n);
  glEnable(GL_DEPTH_TEST);
  glDepthMask(GL_TRUE);
  glDisable(GL_CULL_FACE);
  glDisable(GL_BLEND);

  std::vector<Range> ranges;
  if (p.board_base)
  {
    Batches base;
    // The slab: four sides from the board's surface down, and a bottom (the ground tiles are its top).
    Box(base, m_white, m_white, p.clip[0], p.clip[1], p.clip[2], p.clip[3], -1.f, 0xFF1A2430, 0xFF1A2430, 0);
    for (auto& [tex, v] : base)
      for (Vertex& vx : v)
        if (vx.y < 0)
          vx.y = -kBaseDepth;
    Upload(m_dynamic_vbo, base, ranges);
    glUniform4f(m_u_clip, -1e9f, -1e9f, 1e9f, 1e9f);
    DrawBatches(m_dynamic_vbo, ranges);
  }
  glUniform4f(m_u_clip, p.clip[0], p.clip[1], p.clip[2], p.clip[3]);
  DrawBatches(m_static_vbo, m_static);
  {
    Batches corridor;
    BuildCorridor(frame.scroll, p, corridor);
    Upload(m_dynamic_vbo, corridor, ranges);
    DrawBatches(m_dynamic_vbo, ranges);
  }

  Batches dyn, soft;
  BuildStandees(frame, p, dyn, soft);
  for (const Gate& g : frame.gates)
    BuildGate(g, dyn, soft);
  for (const Decal& d : frame.decals)
  {
    const float c = std::cos(d.angle), s = std::sin(d.angle), hw = d.w / 2, hh = d.h / 2;
    auto at = [&](float u, float v, float tu, float tv) { return V(d.x + c * u - s * v, 1.0f, d.y + s * u + c * v, tu, tv); };
    Quad(dyn, d.tex, at(-hw, -hh, 0, 0), at(hw, -hh, 1, 0), at(hw, hh, 1, 1), at(-hw, hh, 0, 1));
    Shadow(soft, m_soft, d.x - hw, d.y - hh * 0.6f, d.x + hw + 8, d.y + hh + 6, kBlobAlpha);
  }
  for (const Dot& d : frame.dots)
  {
    float nx = p.eye.x - d.x, nz = p.eye.z - d.y;
    const float len = std::max(1e-3f, std::hypot(nx, nz));
    const float rx = nz / len * d.size / 2, rz = -nx / len * d.size / 2, h = d.size / 2;
    const uint32_t c = 0xFF000000u | uint32_t(d.b) << 16 | uint32_t(d.g) << 8 | d.r;
    Vertex q[4] = {V(d.x - rx, d.z - h, d.y - rz, 0, 1, c), V(d.x + rx, d.z - h, d.y + rz, 1, 1, c),
                   V(d.x + rx, d.z + h, d.y + rz, 1, 0, c), V(d.x - rx, d.z + h, d.y - rz, 0, 0, c)};
    for (Vertex& v : q)
      v.emit = 90;
    Quad(dyn, m_dot, q[0], q[1], q[2], q[3]);
  }
  if (!dyn.empty())
  {
    Upload(m_dynamic_vbo, dyn, ranges);
    DrawBatches(m_dynamic_vbo, ranges);
  }

  // Soft shadows last: blended over the ground, never writing depth, pulled forward so they never flicker.
  glEnable(GL_BLEND);
  glBlendFunc(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA);
  glDepthMask(GL_FALSE);
  glEnable(GL_POLYGON_OFFSET_FILL);
  glPolygonOffset(-1.f, -4.f);
  DrawBatches(m_static_soft_vbo, m_static_soft);
  if (!soft.empty())
  {
    Upload(m_dynamic_vbo, soft, ranges);
    DrawBatches(m_dynamic_vbo, ranges);
  }
  glDisable(GL_POLYGON_OFFSET_FILL);
  glDepthMask(GL_TRUE);
  glDisable(GL_BLEND);
}

void Scene3D::DrawMarkers(const xm::Mat& view_proj, const XrVector3f* at, int count, XrVector3f head, float height)
{
  const int tex = TextureFor("@logo");
  const Texture& t = m_textures[tex];
  const float hw = height * t.width / std::max(1, t.height) / 2, hh = height / 2;
  Batches b;
  for (int i = 0; i < count; ++i)
  {
    const XrVector3f c = at[i];
    float nx = head.x - c.x, nz = head.z - c.z;
    const float len = std::max(1e-3f, std::hypot(nx, nz));
    const float rx = nz / len * hw, rz = -nx / len * hw;
    Vertex q[4] = {V(c.x - rx, c.y - hh, c.z - rz, 0, 1), V(c.x + rx, c.y - hh, c.z + rz, 1, 1),
                   V(c.x + rx, c.y + hh, c.z + rz, 1, 0), V(c.x - rx, c.y + hh, c.z - rz, 0, 0)};
    for (Vertex& v : q)
      v.emit = 255;  // unaffected by the night: always readable
    Quad(b, tex, q[0], q[1], q[2], q[3]);
  }
  if (b.empty())
    return;
  glUseProgram(m_program);
  glBindVertexArray(m_vao);
  glActiveTexture(GL_TEXTURE0);
  glUniform1i(m_u_tex, 0);
  glUniformMatrix4fv(m_u_mvp, 1, GL_FALSE, view_proj.data());
  glUniform4f(m_u_fog, 0, 0, 0, 0);
  glUniform4f(m_u_clip, -1e9f, -1e9f, 1e9f, 1e9f);
  glUniform1i(m_u_light_count, 0);
  glEnable(GL_DEPTH_TEST);
  std::vector<Range> ranges;
  Upload(m_dynamic_vbo, b, ranges);
  DrawBatches(m_dynamic_vbo, ranges);
}
}  // namespace scene

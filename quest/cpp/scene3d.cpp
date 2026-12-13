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
constexpr float kTile = 32;
// Heights in game px (a person is ~30 px tall in the flat game).
constexpr float kHouseH = 58, kHedgeH = 22, kFenceH = 20, kTreeH = 72, kGraveH = 26, kCryptH = 54;
constexpr float kBaseDepth = 26;  // tabletop slab under the board
constexpr float kShadowAlpha = 0.55f, kBlobAlpha = 0.5f;
constexpr float kLampCornerPx = 54;  // crossing centre -> the corner sidewalk (the street is 3 tiles wide)
// Tile ids, as in index.html's T table.
enum Tile { kGrass, kStreet, kWalk, kHouse, kFence, kHedge, kTree, kPool, kGrave, kDrive };

struct GroundTex
{
  const char* path;
  float scale;  // world px per texture px (index.html TEX_SCALE / TEX_SCALES)
};
GroundTex GroundFor(int t)
{
  switch (t)
  {
  case kStreet: return {"tex/asphalt.jpg", 0.3f};
  case kWalk: return {"tex/sidewalk.jpg", 0.35f};
  case kDrive: return {"tex/driveway.jpg", 0.4f};
  case kPool: return {"tex/pool.jpg", 0.5f};
  case kGrave: return {"tex/cemetery.jpg", 0.5f};
  default: return {"tex/grass.jpg", 0.5f};
  }
}
const char* kRoofs[4] = {"roof/red.jpg", "roof/slate.jpg", "roof/green.jpg", "roof/brown.jpg"};
const uint32_t kWalls[6] = {0xFFE9E1CF, 0xFFD8E2EC, 0xFFD4DEC4, 0xFFE6D3BC, 0xFFDCD3EA, 0xFFCFE6DD};  // 0xAABBGGRR
const uint32_t kRoofTint[6] = {0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFFFFFFF, 0xFFE8C8D8, 0xFFD8E8C8};
const char* kShotNames[5] = {"hose", "soda", "disc", "blower", "citation"};
const char* kKillNames[5] = {"shambler", "gnome", "tube", "inspector", "mower"};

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
  float f = 1.0 - exp(-max(vDepth, 0.0) * uFog.w);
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
    const bool repeat = path.rfind("tex/", 0) == 0 || path.rfind("roof/", 0) == 0;
    m_textures.push_back({Upload(img, repeat), img.width, img.height});
    id = int(m_textures.size()) - 1;
  }
  else
    LOGE("scene: picture %s did not load", path.c_str());
  m_by_path[path] = id;
  return id;
}

void Scene3D::SetWorld(const std::string& text)
{
  std::istringstream in(text);
  std::string line;
  m_roofs.clear();
  m_crypts.clear();
  m_manholes.clear();
  m_lamps.clear();
  m_tiles.clear();
  while (std::getline(in, line))
  {
    if (line.empty())
      continue;
    std::istringstream ls(line.substr(1));
    float x = 0, y = 0;
    switch (line[0])
    {
    case 'M': ls >> m_map_w >> m_map_h >> m_tiles; break;
    case 'R': { Roof r{}; ls >> r.x >> r.y >> r.w >> r.h >> r.hue; m_roofs.push_back(r); break; }
    case 'C': if (ls >> x >> y) m_crypts.emplace_back(x, y); break;
    case 'H': if (ls >> x >> y) m_manholes.emplace_back(x, y); break;
    case 'L':  // the game lights each crossing's centre; the post stands on the corner sidewalk
      if (ls >> x >> y)
        m_lamps.emplace_back(x + kLampCornerPx, y + kLampCornerPx);
      break;
    default: break;
    }
  }
  if (m_map_w <= 0 || m_map_h <= 0 || int(m_tiles.size()) != m_map_w * m_map_h)
  {
    LOGE("scene: bad world message (%dx%d, %zu tiles)", m_map_w, m_map_h, m_tiles.size());
    return;
  }
  m_world_dirty = true;
  ++m_world_version;
}

std::vector<std::pair<float, float>> Scene3D::Chimneys() const
{
  std::vector<std::pair<float, float>> out;
  for (const Roof& r : m_roofs)
    out.emplace_back(r.x + r.w * 0.72f, r.y + r.h * 0.3f);
  return out;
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

void Scene3D::BuildWorld()
{
  m_world_dirty = false;
  Batches b, soft;
  const int hedge = TextureFor("tex/hedge.jpg"), fence = TextureFor("props/fence.png");
  const int tree = TextureFor("props/tree.png"), grave = TextureFor("props/grave.png");
  const float hedge_period = m_textures[hedge].width * 0.5f;
  for (int ty = 0; ty < m_map_h; ++ty)
    for (int tx = 0; tx < m_map_w; ++tx)
    {
      const int t = m_tiles[ty * m_map_w + tx] - '0';
      const float x0 = tx * kTile, y0 = ty * kTile, x1 = x0 + kTile, y1 = y0 + kTile;
      const GroundTex g = GroundFor(t);
      const int tex = TextureFor(g.path);
      const float period = m_textures[tex].width * g.scale;
      Vertex q[4] = {V(x0, 0, y0, x0 / period, y0 / period), V(x1, 0, y0, x1 / period, y0 / period),
                     V(x1, 0, y1, x1 / period, y1 / period), V(x0, 0, y1, x0 / period, y1 / period)};
      if (t == kPool)
        for (Vertex& v : q)
          v.water = 255;
      Quad(b, tex, q[0], q[1], q[2], q[3]);
      if (t == kStreet && tx % 4 == 0 && ty % 13 == 1)  // lane dashes, as the flat game paints them
        Quad(b, m_white, V(x0 + 4, 0.3f, y0 + 14, 0, 0, 0xFF6AD3E8), V(x0 + 26, 0.3f, y0 + 14, 1, 0, 0xFF6AD3E8),
             V(x0 + 26, 0.3f, y0 + 17, 1, 1, 0xFF6AD3E8), V(x0 + 4, 0.3f, y0 + 17, 0, 1, 0xFF6AD3E8));
      if (t == kHedge)
      {
        Box(b, hedge, hedge, x0 + 1, y0 + 1, x1 - 1, y1 - 1, kHedgeH, 0xFFFFFFFF, 0xFFB0C8B0, hedge_period);
        Shadow(soft, m_soft_rect, x0, y0, x1 + kHedgeH * kShadowX + 4, y1 + kHedgeH * kShadowY + 4, kShadowAlpha * 0.8f);
      }
      else if (t == kFence)
        Quad(b, fence, V(x0, 0, y0 + 16, 0, 1), V(x1, 0, y0 + 16, 1, 1), V(x1, kFenceH, y0 + 16, 1, 0),
             V(x0, kFenceH, y0 + 16, 0, 0));
      else if (t == kTree)
      {
        Cross(b, tree, x0 + 16, y0 + 18, kTreeH);
        const float sx = x0 + 16 + kTreeH * kShadowX * 0.6f, sy = y0 + 18 + kTreeH * kShadowY * 0.6f;
        Shadow(soft, m_soft, sx - 24, sy - 16, sx + 24, sy + 16, kShadowAlpha);
      }
      else if (t == kGrave)
        Cross(b, grave, x0 + 16, y0 + 24, kGraveH);
    }
  for (const Roof& r : m_roofs)
  {
    const int top = TextureFor(kRoofs[r.hue % 4]), hue = std::clamp(r.hue, 0, 5);
    const float x0 = r.x, y0 = r.y, x1 = r.x + r.w, y1 = r.y + r.h;
    Box(b, top, m_white, x0, y0, x1, y1, kHouseH, kRoofTint[hue], kWalls[hue], 0);
    Shadow(soft, m_soft_rect, x0 - 6, y0 - 6, x1 + kHouseH * kShadowX + 8, y1 + kHouseH * kShadowY + 8, kShadowAlpha);
    // Brick chimney (the effects puff smoke from its top).
    const float cx = r.x + r.w * 0.72f, cy = r.y + r.h * 0.3f;
    Box(b, m_white, m_white, cx - 5, cy - 5, cx + 5, cy + 5, kChimneyTopPx, 0xFF2A2A30, 0xFF3A4A8A, 0, kHouseH - 2);
    // Front (south) face: a door and the lit windows the flat game shows along the roof's lower edge.
    const float z = y1 + 0.4f;
    const float dx = (x0 + x1) / 2;
    const uint32_t door = 0xFF2E3F5A;
    Quad(b, m_white, V(dx - 7, 0, z, 0, 1, door), V(dx + 7, 0, z, 1, 1, door), V(dx + 7, 24, z, 1, 0, door),
         V(dx - 7, 24, z, 0, 0, door));
    const int wn = int(r.w / 40);
    for (int i = 0; i < wn; ++i)
    {
      const float wx = x0 + 14 + i * 40;
      if (std::fabs(wx + 5 - dx) < 14)
        continue;
      const bool lit = (i + r.hue) % 2;
      const uint32_t c = lit ? 0xFF6BD3FF : 0xFF3A2A22;
      Vertex q[4] = {V(wx, 30, z, 0, 1, c), V(wx + 12, 30, z, 1, 1, c), V(wx + 12, 42, z, 1, 0, c), V(wx, 42, z, 0, 0, c)};
      if (lit)
        for (Vertex& v : q)
          v.emit = 255;
      Quad(b, m_white, q[0], q[1], q[2], q[3]);
    }
  }
  const int crypt = TextureFor("props/crypt.png");
  for (auto [x, y] : m_crypts)
  {
    Cross(b, crypt, x + 22, y + 40, kCryptH);
    Shadow(soft, m_soft, x + 2, y + 30, x + 42 + kCryptH * kShadowX, y + 50 + kCryptH * kShadowY, kShadowAlpha);
    for (int side = -1; side <= 1; side += 2)  // torch posts; the flames are effects
    {
      const float tx = x + 22 + side * 18, ty = y + 48;
      Box(b, m_white, m_white, tx - 1.5f, ty - 1.5f, tx + 1.5f, ty + 1.5f, kTorchPx - 2, 0xFF202028, 0xFF2A3440, 0);
    }
  }
  const int manhole = TextureFor("props/manhole.png");
  for (auto [x, y] : m_manholes)
    Quad(b, manhole, V(x - 13, 0.5f, y - 13, 0, 0), V(x + 13, 0.5f, y - 13, 1, 0), V(x + 13, 0.5f, y + 13, 1, 1),
         V(x - 13, 0.5f, y + 13, 0, 1));
  for (auto [x, y] : m_lamps)
  {
    Box(b, m_white, m_white, x - 1.6f, y - 1.6f, x + 1.6f, y + 1.6f, kLampHeadPx - 3, 0xFF30303A, 0xFF3A3A48, 0);
    Box(b, m_white, m_white, x - 5, y - 5, x + 5, y + 5, kLampHeadPx + 2, 0xFF9CE6FF, 0xFF9CE6FF, 0, kLampHeadPx - 3,
        255);
  }

  Upload(m_static_vbo, b, m_static);
  Upload(m_static_soft_vbo, soft, m_static_soft);
  m_world_ready = true;
  LOGI("scene: world %dx%d tiles, %zu houses, %zu lamps", m_map_w, m_map_h, m_roofs.size(), m_lamps.size());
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
          s.flash = flash;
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
    case 'W':
      if (ls >> f.mower_x >> f.mower_y >> f.mower_angle >> f.mower_phase)
        f.has_mower = true;
      break;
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
    const float hw = s.h * t.width / std::max(1, t.height) / 2 * (1 + std::fabs(wave) * 0.04f);
    const float h = s.h * (1 - std::fabs(wave) * 0.05f);
    const float tilt = wave * 0.05f, ct = std::cos(tilt), st = std::sin(tilt);
    const bool mirror = (s.left ? -1.f : 1.f) * rx < 0;
    const float u0 = mirror ? 1.f : 0.f, u1 = 1.f - u0;
    auto corner = [&](float across, float up, float u, float v) {
      const float a = across * ct - up * st, b = across * st + up * ct;
      Vertex out = V(s.x + rx * a, b + lift, s.y + rz * a, u, v);
      out.flash = s.flash ? 255 : 0;
      return out;
    };
    Quad(opaque, s.tex, corner(-hw, 0, u0, 1), corner(hw, 0, u1, 1), corner(hw, h, u1, 0), corner(-hw, h, u0, 0));
    const float sw = s.h * 0.34f, sh = s.h * 0.15f;
    Shadow(soft, m_soft, s.x - sw, s.y - sh, s.x + sw, s.y + sh, kBlobAlpha);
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

  Batches dyn, soft;
  BuildStandees(frame, p, dyn, soft);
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

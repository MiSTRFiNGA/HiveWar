#include "scene3d.h"

#include <android/log.h>

#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstring>
#include <iterator>
#include <sstream>

#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, "HiveWarVR", __VA_ARGS__)
#define LOGE(...) __android_log_print(ANDROID_LOG_ERROR, "HiveWarVR", __VA_ARGS__)

namespace scene
{
namespace
{
constexpr float kBaseDepth = 26;  // tabletop slab under the board
constexpr float kBlobAlpha = 0.62f;
constexpr int kTankLayers = 12;            // the top-down tank picture, stacked into a solid body
constexpr float kTankHeightPx = 30;
constexpr uint8_t kSpriteLift = 190, kFloorLift = 60;
constexpr uint8_t kSpriteGlow = 60;        // cutouts glow a little of their own, so they stand out from the floor
// The "@font" picture: ASCII 32..127, 16 cells across and 6 down, white ink with a dark outline (SceneImages.java).
constexpr int kFontCols = 16, kFontRows = 6, kFontFirst = 32, kFontCount = kFontCols * kFontRows;
constexpr float kFontCellAspect = 64.f / 80.f;
constexpr int kFloorSlices = 48;           // strips along the lane (the texture is linear; strips keep lighting smooth)
constexpr float kLampSpacingPx = 260;      // neon lamps along both lane edges
constexpr float kNeonWidthPx = 7;
constexpr float kFullShotPx = 700;        // first person: shots this far off are drawn full size
constexpr float kWallZoom = 2.2f;          // how much more of the panel a lowered wall shows than its height alone
constexpr uint32_t kNeonLeft = 0xFFCC33FF, kNeonRight = 0xFFFFEE22;  // the flat game's #f3c and #2ef (0xAABBGGRR)
// The level picture stands at the hive end: one large copy in the middle, dimmer ones behind it to the sides. Each
// fades out at the top and sides, so they melt together (never mirrored: that showed as a kaleidoscope seam).
struct Skyline { float at, width, light; };  // centre and width in lane widths, brightness; farthest first
constexpr Skyline kSkyline[] = {{-7.4f, 4.2f, 0.45f}, {7.4f, 4.2f, 0.45f}, {-5.2f, 3.6f, 0.6f}, {5.2f, 3.6f, 0.6f},
                                {-2.6f, 3.8f, 0.8f},  {2.6f, 3.8f, 0.8f},  {0.f, 3.4f, 1.f}};
// The land around the lane, from its edge outwards and from behind you to past the skyline (game px).
struct Fade { float at, light, alpha; };
constexpr Fade kLandOut[] = {{0, 0.2f, 1}, {140, 0.5f, 1}, {1100, 0.45f, 1}, {3000, 0.4f, 0.85f}, {6500, 0.35f, 0}};
constexpr float kLandBehindPx = 1500, kLandBeyondPx = 900;
constexpr float kLandZoom = 2.5f;          // its tiles are this much larger than the lane's, so they repeat less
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
// Lighting: a bright, slightly cool ambient plus point lights (the lane's neon lamps, fire, muzzle flashes).
// vFx: x glow, y hit flash, z lift (opens up the dark tones of a picture), w blended (soft shadows: no cut-out, alpha kept).
const char* kFragment = R"(#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec4 uClip;
uniform vec4 uFog;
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
  c = texture(uTex, vUv) * vColor;
  float dark = 1.0 - max(c.r, max(c.g, c.b));  // only the dark tones: light ones keep their own colour
  c.rgb = mix(c.rgb, pow(c.rgb, vec3(0.62)), vFx.z * dark);
  if (vFx.w < 0.5 && c.a < 0.5) discard;
  vec3 light = vec3(1.02, 0.98, 1.16);  // dark hive, brightly lit: the art's own colours, a little cool
  for (int i = 0; i < 12; ++i) {
    if (i >= uLightCount) break;
    float k = clamp(1.0 - length(uLights[i].xyz - vPos) / uLights[i].w, 0.0, 1.0);
    light += uLightColors[i] * k * k * 1.1;
  }
  vec3 col = vFx.x > 0.99 ? c.rgb : c.rgb * light + c.rgb * vFx.x * 1.6;  // full glow shows the plain colour
  col = col * (1.0 + vFx.y * 0.9) + vFx.y * 0.02;  // a hit brightens the picture's own colours; solid white was harsh up close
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

// Soft white pictures: a round blob (shadows, glows), a rounded rectangle, and a ring with a faint fill.
enum class Soft { Blob, Rect, Ring };
Image SoftPicture(Soft shape)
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
      if (shape == Soft::Ring)
      {
        const float d = std::hypot(u, v), band = std::clamp(1 - std::fabs(d - 0.74f) / 0.2f, 0.f, 1.f);
        a = std::max(band * band * (3 - 2 * band), d < 0.74f ? 0.38f : 0.f);
      }
      else if (shape == Soft::Rect)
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

// "rrggbb" read as a number -> opaque 0xAABBGGRR.
uint32_t Opaque(unsigned rgb)
{
  return 0xFF000000u | (rgb & 0xFF) << 16 | (rgb & 0xFF00) | ((rgb >> 16) & 0xFF);
}

// Axes of a cutout at (x, y) turned to the viewer: right across it, up along it. lean tips it back (0 upright, 1
// square on to the eye).
struct Facing
{
  float rx, rz;      // right (level)
  float ux, uy, uz;  // up
};
// false when the viewer is right above it.
bool Face(const XrVector3f& eye, float x, float y, float h, float lean, Facing& out)
{
  float nx = eye.x - x, nz = eye.z - y;
  const float len = std::hypot(nx, nz);
  if (len < 1e-3f)
    return false;
  nx /= len; nz /= len;
  const float tip = std::atan2(eye.y - h, len) * lean, s = std::sin(tip);
  out = {nz, -nx, -nx * s, std::cos(tip), -nz * s};
  return true;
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
  m_u_lights = glGetUniformLocation(m_program, "uLights");
  m_u_light_colors = glGetUniformLocation(m_program, "uLightColors");
  m_u_light_count = glGetUniformLocation(m_program, "uLightCount");
  glGenVertexArrays(1, &m_vao);
  glGenBuffers(1, &m_static_vbo);
  glGenBuffers(1, &m_static_soft_vbo);
  glGenBuffers(1, &m_dynamic_vbo);
  for (PassBuffer& pass : m_passes)
    glGenBuffers(1, &pass.vbo);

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
  m_textures.push_back({Upload(SoftPicture(Soft::Blob), false), 64, 64});
  m_soft = 2;
  m_textures.push_back({Upload(SoftPicture(Soft::Rect), false), 64, 64});
  m_soft_rect = 3;
  m_textures.push_back({Upload(SoftPicture(Soft::Ring), false), 64, 64});
  m_ring = 4;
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
  const GLint wrap = repeat ? GL_MIRRORED_REPEAT : GL_CLAMP_TO_EDGE;  // mirrored: the art needs no seamless edges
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
    const bool repeat = path.rfind("env/", 0) == 0;  // the level's floor, wall and backdrop art tile
    m_textures.push_back({Upload(img, repeat), img.width, img.height});
    id = int(m_textures.size()) - 1;
    if (path == "@font")
      MeasureFont(img);
  }
  else
    LOGE("scene: picture %s did not load", path.c_str());
  m_by_path[path] = id;
  return id;
}

// Where each glyph's ink starts and ends in its cell, so text is spaced by its real widths.
void Scene3D::MeasureFont(const Image& img)
{
  const int cw = img.width / kFontCols, ch = img.height / kFontRows;
  for (int g = 0; g < kFontCount; ++g)
  {
    const int x0 = g % kFontCols * cw, y0 = g / kFontCols * ch;
    int l = cw, r = -1;
    for (int y = 0; y < ch; ++y)
      for (int x = 0; x < cw; ++x)
        if (img.rgba[(size_t(y0 + y) * img.width + x0 + x) * 4 + 3] > 64)
        {
          l = std::min(l, x);
          r = std::max(r, x);
        }
    m_glyph_l[g] = r < 0 ? 0.f : float(l) / cw;
    m_glyph_r[g] = r < 0 ? 0.35f : float(r + 1) / cw;  // a space
  }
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
               vbo == m_static_vbo || vbo == m_static_soft_vbo ? GL_STATIC_DRAW : GL_STREAM_DRAW);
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
    const float lane = c.x1 - c.x0, y = FarY() - 4;
    const float us[4] = {0, 0.3f, 0.7f, 1}, vs[4] = {0, 0.14f, 0.62f, 1};  // across and up the picture
    int layer = 0;
    for (const Skyline& s : kSkyline)
    {
      const float w = lane * s.width, h = w * t.height / std::max(1, t.width);
      const float left = LaneMidX() + s.at * lane - w / 2, depth = y - 6.f * (int(std::size(kSkyline)) - 1 - layer++);
      auto at = [&](int i, int j) {
        const bool edge = i == 0 || i == 3 || j == 3;  // solid at the ground, or the sky shows through below it
        Vertex out = V(left + us[i] * w, vs[j] * h, depth, us[i], std::max(0.004f, 1 - vs[j]),
                       Shade(edge ? 0x00FFFFFFu : 0xFFFFFFFFu, s.light));
        out.emit = 255;
        out.soft = 255;
        return out;
      };
      for (int i = 0; i < 3; ++i)
        for (int j = 0; j < 3; ++j)
          Quad(soft, tex, at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1));
    }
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
  // A lowered wall shows the lower part of its panel, scaled so the art keeps its proportions.
  const float wh = c.wall_h * p.wall_scale, shown = std::min(1.f, p.wall_scale * kWallZoom), vt = 1 - shown;
  const float panel = c.wall_units * p.wall_scale / shown;  // one panel along the lane, floor tiles
  auto at = [](float x, float y, float z, float u, float v, uint32_t col) {
    Vertex out = V(x, y, z, u, v, col);
    out.lift = kFloorLift;
    return out;
  };
  for (int i = 0; i < kFloorSlices; ++i)
  {
    const float ya = y_far + (y_near - y_far) * i / kFloorSlices, yb = y_far + (y_near - y_far) * (i + 1) / kFloorSlices;
    const float va = -tile(ya), vb = -tile(yb);
    Quad(b, floor, at(c.x0, 0, ya, 0, va, floor_col), at(c.x1, 0, ya, c.tiles_across, va, floor_col),
         at(c.x1, 0, yb, c.tiles_across, vb, floor_col), at(c.x0, 0, yb, 0, vb, floor_col));
    for (int side = 0; side < 2 && left >= 0; ++side)
    {
      const float x = side ? c.x1 : c.x0;
      const float ua = -tile(ya) / panel, ub = -tile(yb) / panel;
      const uint32_t shade = side ? 0xFFD8D8D8 : 0xFFC8C8C8;
      Quad(b, side ? right : left, at(x, 0, ya, ua, 1, shade), at(x, 0, yb, ub, 1, shade), at(x, wh, yb, ub, vt, shade),
           at(x, wh, ya, ua, vt, shade));
    }
  }
  if (p.board_base && left >= 0)  // the board cuts the corridor short: close the far end with a wall panel
  {
    const float y = p.clip[1] + 0.5f, uw = (c.x1 - c.x0) / (c.tile_len * panel);
    Quad(b, left, V(c.x0, 0, y, 0, 1, 0xFFA8A8A8), V(c.x1, 0, y, uw, 1, 0xFFA8A8A8), V(c.x1, wh, y, uw, vt, 0xFFA8A8A8),
         V(c.x0, wh, y, 0, vt, 0xFFA8A8A8));
  }
}

// The level's floor carries on outside the walls, all around you, and fades into the haze at the horizon. It rides
// with the lane's scroll.
void Scene3D::BuildLand(float scroll, Batches& b)
{
  const Corridor& c = m_corridor;
  if (c.path.empty())
    return;
  const int tex = TextureFor(c.path);
  const float y_far = FarY(), y_near = c.near_y + c.behind, base = c.density / 1.19f + scroll;
  const float u_per_px = c.tiles_across / ((c.x1 - c.x0) * kLandZoom);
  const Fade along[] = {{y_far - kLandBeyondPx, 0.6f, 0}, {y_far, 0.7f, 1}, {y_near, 1, 1}, {y_near + kLandBehindPx, 0.8f, 0}};
  for (const float side : {-1.f, 1.f})
  {
    auto at = [&](const Fade& out, const Fade& f) {
      const float x = (side < 0 ? c.x0 : c.x1) + side * out.at;
      const uint32_t alpha = uint32_t(out.alpha * f.alpha * 255) << 24;
      Vertex v = V(x, 0, f.at, out.at * u_per_px, -((c.near_y - f.at) / c.tile_len + base) / kLandZoom,
                   Shade(0x00FFFFFFu, out.light * f.light) | alpha);
      v.lift = kFloorLift;
      v.soft = 255;
      return v;
    };
    for (size_t i = 0; i + 1 < std::size(kLandOut); ++i)
      for (size_t j = 0; j + 1 < std::size(along); ++j)
        Quad(b, tex, at(kLandOut[i], along[j]), at(kLandOut[i + 1], along[j]), at(kLandOut[i + 1], along[j + 1]),
             at(kLandOut[i], along[j + 1]));
  }
  // Past the hive end and behind you the lane's own strip has no floor: join the two sides.
  const float u = c.tiles_across / kLandZoom;
  auto end = [&](float x, float u_at, const Fade& f) {
    Vertex v = V(x, 0, f.at, u_at, -((c.near_y - f.at) / c.tile_len + base) / kLandZoom,
                 Shade(0x00FFFFFFu, f.light * kLandOut[1].light) | uint32_t(f.alpha * 255) << 24);
    v.lift = kFloorLift;
    v.soft = 255;
    return v;
  };
  for (const size_t j : {size_t(0), size_t(2)})
    Quad(b, tex, end(c.x0, 0, along[j]), end(c.x1, u, along[j]), end(c.x1, u, along[j + 1]), end(c.x0, 0, along[j + 1]));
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
            unsigned ring = 0;
            if (ls >> std::hex >> ring >> std::dec)
              s.ring = Opaque(ring);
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
    case 'T':
    {
      Label l;
      unsigned rgb = 0;
      if (ls >> std::hex >> rgb >> std::dec >> l.x >> l.y >> l.z >> l.size >> std::ws && std::getline(ls, l.text))
      {
        l.rgba = Opaque(rgb);
        f.labels.push_back(l);
      }
      break;
    }
    case 'H':
    {
      Bar b;
      unsigned rgb = 0;
      if (ls >> std::hex >> rgb >> std::dec >> b.x >> b.y >> b.z >> b.w >> b.fill)
      {
        b.rgba = Opaque(rgb);
        b.fill = std::clamp(b.fill, 0.f, 1.f);
        f.bars.push_back(b);
      }
      break;
    }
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
// a bob, a squash and a sway on the walk cycle. Each gets a soft blob shadow at its feet and, when the page asks,
// a glowing ring of its side's colour, so a crowd reads at a glance.
void Scene3D::BuildStandees(const Frame& frame, const DrawParams& p, Batches& opaque, Batches& soft)
{
  for (const Standee& s : frame.standees)
  {
    if (p.hide_self && s.self)
      continue;
    Facing f;
    if (!Face(p.eye, s.x, s.y, s.h / 2, p.lean, f))
      continue;
    const Texture& t = m_textures[s.tex];
    const float wave = std::sin(s.step), lift = std::fabs(wave) * 1.6f;
    const float aspect = t.width * (s.u1 - s.u0) / std::max(1e-3f, t.height * (s.v1 - s.v0));
    const float hw = s.h * aspect / 2 * (1 + std::fabs(wave) * 0.04f);
    const float h = s.h * (1 - std::fabs(wave) * 0.05f);
    const float tilt = wave * 0.05f, ct = std::cos(tilt), st = std::sin(tilt);
    const bool mirror = (s.left ? -1.f : 1.f) * f.rx < 0;
    const float u0 = mirror ? s.u1 : s.u0, u1 = mirror ? s.u0 : s.u1;
    auto corner = [&](float across, float up, float u, float v) {
      const float a = across * ct - up * st, b = across * st + up * ct;
      Vertex out = V(s.x + f.rx * a + f.ux * b, f.uy * b + lift, s.y + f.rz * a + f.uz * b, u, v);
      out.emit = kSpriteGlow;
      out.lift = kSpriteLift;
      out.flash = s.flash ? 255 : 0;
      return out;
    };
    Quad(opaque, s.tex, corner(-hw, 0, u0, s.v1), corner(hw, 0, u1, s.v1), corner(hw, h, u1, s.v0), corner(-hw, h, u0, s.v0));
    const float sw = s.h * 0.36f, sh = s.h * 0.2f;
    if (s.ring)
      Glow(soft, m_ring, s.x, s.y, s.h * 0.46f, s.h * 0.32f, (s.ring & 0x00FFFFFFu) | 0xB0000000u);
    Shadow(soft, m_soft, s.x - sw, s.y - sh, s.x + sw, s.y + sh, kBlobAlpha);
  }
}

namespace
{
uint32_t GateColor(const Gate& g)  // 0xAABBGGRR: good cyan, bad red, spent grey
{
  return g.look == 0 ? 0xFFFFDC28 : g.look == 1 ? 0xFF3C3CFF : 0xFF828278;
}

Label GateLabel(const Gate& g)  // as big as the face allows
{
  Label l;
  const float per_char = 0.62f * std::max<size_t>(1, g.label.size());
  l.size = std::min(g.h * 0.95f, (g.x1 - g.x0) * 0.9f / per_char);
  l.x = (g.x0 + g.x1) / 2;
  l.y = g.y + 6;
  l.z = (g.h - l.size) / 2;
  l.text = g.label;
  return l;
}
}  // namespace

// A flat glow on the floor.
void Scene3D::Glow(Batches& soft, int tex, float x, float y, float hw, float hh, uint32_t rgba)
{
  auto vert = [&](float px, float pz, float u, float v) {
    Vertex out = V(px, 0.4f, pz, u, v, rgba);
    out.emit = 110;
    out.soft = 255;
    return out;
  };
  Quad(soft, tex, vert(x - hw, y - hh, 0, 0), vert(x + hw, y - hh, 1, 0), vert(x + hw, y + hh, 1, 1), vert(x - hw, y + hh, 0, 1));
}

// The face is a translucent sheet of the gate's colour framed by glowing rails, with its light on the floor before it.
void Scene3D::BuildGate(const Gate& g, Batches& opaque, Batches& soft)
{
  const uint32_t col = GateColor(g), tint = col & 0x00FFFFFFu;
  auto vert = [&](float x, float y, uint32_t c) {
    Vertex v = V(x, y, g.y, 0.5f, 0.5f, c);
    v.emit = 120;
    v.soft = 255;
    return v;
  };
  const uint32_t low = tint | 0x8C000000u, top = tint | 0x50000000u;
  Quad(soft, m_white, vert(g.x0, 0, low), vert(g.x1, 0, low), vert(g.x1, g.h, top), vert(g.x0, g.h, top));
  constexpr float kRail = 4;
  Box(opaque, m_white, m_white, g.x0, g.y - kRail, g.x1, g.y + kRail, g.h + kRail, col, col, 0, g.h - kRail, 255);  // top rail
  Box(opaque, m_white, m_white, g.x0, g.y - kRail, g.x1, g.y + kRail, kRail, col, col, 0, 0, 255);
  Box(opaque, m_white, m_white, g.x0, g.y - kRail, g.x0 + kRail * 2, g.y + kRail, g.h, col, col, 0, 0, 255);
  Box(opaque, m_white, m_white, g.x1 - kRail * 2, g.y - kRail, g.x1, g.y + kRail, g.h, col, col, 0, 0, 255);
  Glow(soft, m_soft_rect, (g.x0 + g.x1) / 2, g.y + 30, (g.x1 - g.x0) / 2 + 14, 46, tint | 0x80000000u);
}

// The tank is a picture seen from above: stacked copies, darker toward the ground, give it a solid body.
void Scene3D::BuildTank(const Decal& d, Batches& opaque, Batches& soft)
{
  const float c = std::cos(d.angle), s = std::sin(d.angle), hw = d.w / 2, hh = d.h / 2;
  for (int i = 0; i < kTankLayers; ++i)
  {
    const bool top = i + 1 == kTankLayers;
    const float k = float(i) / (kTankLayers - 1), z = 3 + k * kTankHeightPx;
    const uint32_t shade = top ? 0xFFFFFFFF : Shade(0xFFFFFFFF, 0.28f + 0.37f * k);
    auto at = [&](float u, float v, float tu, float tv) {
      Vertex out = V(d.x + c * u - s * v, z, d.y + s * u + c * v, tu, tv, shade);
      out.emit = top ? kSpriteGlow : 0;
      return out;
    };
    Quad(opaque, d.tex, at(-hw, -hh, 0, 0), at(hw, -hh, 1, 0), at(hw, hh, 1, 1), at(-hw, hh, 0, 1));
  }
  Shadow(soft, m_soft_rect, d.x - hw - 10, d.y - hh - 6, d.x + hw + 10, d.y + hh + 12, kBlobAlpha);
}

// Bullets and pickups: bright balls with a halo, square on to the eye.
void Scene3D::BuildDot(const Dot& d, const DrawParams& p, Batches& opaque, Batches& soft)
{
  Facing f;
  if (!Face(p.eye, d.x, d.y, d.z, 1, f))
    return;
  const uint32_t c = 0xFF000000u | uint32_t(d.b) << 16 | uint32_t(d.g) << 8 | d.r;
  auto quad = [&](Batches& b, int tex, float h, uint32_t col, bool blended) {
    auto at = [&](float a, float e, float u, float v) {
      Vertex out = V(d.x + f.rx * a + f.ux * e, d.z + f.uy * e, d.y + f.rz * a + f.uz * e, u, v, col);
      out.emit = 255;
      out.soft = blended ? 255 : 0;
      return out;
    };
    Quad(b, tex, at(-h, -h, 0, 1), at(h, -h, 1, 1), at(h, h, 1, 0), at(-h, h, 0, 0));
  };
  // First person rides at bullet height: shots near your face shrink instead of filling the view.
  const float near_by = std::hypot(d.x - p.eye.x, d.y - p.eye.z);
  const float size = p.hide_self ? d.size * std::clamp(near_by / kFullShotPx, 0.15f, 1.f) : d.size;
  quad(opaque, m_dot, size / 2, c, false);
  quad(soft, m_soft, size * 1.3f, (c & 0x00FFFFFFu) | 0x70000000u, true);
}

void Scene3D::BuildBar(const Bar& b, const DrawParams& p, Batches& soft)
{
  Facing f;
  if (!Face(p.eye, b.x, b.y, b.z, p.lean, f))
    return;
  auto quad = [&](float a0, float a1, float hh, uint32_t col) {
    auto at = [&](float a, float e) {
      Vertex out = V(b.x + f.rx * a + f.ux * e, b.z + f.uy * e, b.y + f.rz * a + f.uz * e, 0.5f, 0.5f, col);
      out.emit = 255;
      out.soft = 255;
      return out;
    };
    Quad(soft, m_white, at(a0, -hh), at(a1, -hh), at(a1, hh), at(a0, hh));
  };
  constexpr float kHalf = 11, kEdge = 4;
  quad(-b.w / 2 - kEdge, b.w / 2 + kEdge, kHalf + kEdge, 0xE0140A14);
  quad(-b.w / 2, b.w * (b.fill - 0.5f), kHalf, b.rgba);
}

void Scene3D::BuildText(const Label& l, const DrawParams& p, Batches& soft)
{
  constexpr float kOwnLabelPx = 110;  // first person: a label this close is over your own head
  const int tex = TextureFor("@font");
  float y = l.y, z = l.z, size = l.size;
  if (p.hide_self && std::hypot(l.x - p.eye.x, y - p.eye.z) < kOwnLabelPx)  // ... so show it ahead of you, low
  {
    y -= 190;
    z *= 0.35f;
    size *= 0.6f;
  }
  Facing f;
  if (tex == m_white || !Face(p.eye, l.x, y, z, p.lean, f))
    return;
  const float cell_w = size * kFontCellAspect;
  auto index = [](char c) { return c >= kFontFirst && c < kFontFirst + kFontCount ? c - kFontFirst : 0; };
  auto advance = [&](char c) { return (m_glyph_r[index(c)] - m_glyph_l[index(c)] - 0.03f) * cell_w; };  // outlines may touch
  float width = 0;
  for (char c : l.text)
    width += advance(c);
  float at_x = -width / 2;
  for (char c : l.text)
  {
    const int g = index(c);
    const float w = (m_glyph_r[g] - m_glyph_l[g]) * cell_w;
    const float u0 = (g % kFontCols + m_glyph_l[g]) / kFontCols, u1 = (g % kFontCols + m_glyph_r[g]) / kFontCols;
    const float v0 = float(g / kFontCols) / kFontRows, v1 = float(g / kFontCols + 1) / kFontRows;
    auto at = [&](float a, float e, float u, float v) {
      Vertex out = V(l.x + f.rx * a + f.ux * e, z + f.uy * e, y + f.rz * a + f.uz * e, u, v, l.rgba);
      out.emit = 255;
      out.soft = 255;
      return out;
    };
    Quad(soft, tex, at(at_x, 0, u0, v1), at(at_x + w, 0, u1, v1), at(at_x + w, size, u1, v0), at(at_x, size, u0, v0));
    at_x += advance(c);
  }
}

void Scene3D::Prepare(const Frame& frame, const DrawParams& p)
{
  if (m_world_dirty)
    BuildWorld();
  if (!m_world_ready)
    return;
  Batches base, corridor, land, dyn, soft, bars, text;
  if (p.board_base)
  {
    // The slab: four sides from the board's surface down, and a bottom (the ground tiles are its top).
    Box(base, m_white, m_white, p.clip[0], p.clip[1], p.clip[2], p.clip[3], -1.f, 0xFF1A2430, 0xFF1A2430, 0);
    for (auto& [tex, v] : base)
      for (Vertex& vx : v)
        if (vx.y < 0)
          vx.y = -kBaseDepth;
  }
  BuildCorridor(frame.scroll, p, corridor);
  if (!p.board_base)  // the tabletop board stands in your room
    BuildLand(frame.scroll, land);
  BuildStandees(frame, p, dyn, soft);
  for (const Gate& g : frame.gates)
    BuildGate(g, dyn, soft);
  for (const Decal& d : frame.decals)
    BuildTank(d, dyn, soft);
  for (const Dot& d : frame.dots)
    BuildDot(d, p, dyn, soft);
  for (const Bar& b : frame.bars)
    BuildBar(b, p, bars);
  for (const Gate& g : frame.gates)
    BuildText(GateLabel(g), p, text);
  for (const Label& l : frame.labels)
    BuildText(l, p, text);
  const Batches* const built[kPassCount] = {&base, &corridor, &dyn, &land, &soft, &bars, &text};
  for (int i = 0; i < kPassCount; ++i)
    Upload(m_passes[i].vbo, *built[i], m_passes[i].ranges);
}

void Scene3D::DrawPass(Pass pass)
{
  if (!m_passes[pass].ranges.empty())
    DrawBatches(m_passes[pass].vbo, m_passes[pass].ranges);
}

void Scene3D::Draw(const xm::Mat& view_proj, const DrawParams& p)
{
  if (!m_world_ready)
    return;
  glUseProgram(m_program);
  glBindVertexArray(m_vao);
  glActiveTexture(GL_TEXTURE0);
  glUniform1i(m_u_tex, 0);
  const xm::Mat mvp = xm::Mul(view_proj, p.model);
  glUniformMatrix4fv(m_u_mvp, 1, GL_FALSE, mvp.data());
  glUniform4f(m_u_fog, 0.10f, 0.07f, 0.17f, p.fog);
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

  glUniform4f(m_u_clip, -1e9f, -1e9f, 1e9f, 1e9f);
  DrawPass(kBase);
  glUniform4f(m_u_clip, p.clip[0], p.clip[1], p.clip[2], p.clip[3]);
  DrawBatches(m_static_vbo, m_static);
  DrawPass(kCorridor);

  // Everything in play is already inside the lane; only the corridor is cut to the board (leaning cutouts may tip
  // over its edge).
  glUniform4f(m_u_clip, -1e9f, -1e9f, 1e9f, 1e9f);
  DrawPass(kOpaque);

  // Soft shadows last: blended over the ground, never writing depth, pulled forward so they never flicker.
  glEnable(GL_BLEND);
  glBlendFuncSeparate(GL_SRC_ALPHA, GL_ONE_MINUS_SRC_ALPHA, GL_ONE, GL_ONE_MINUS_SRC_ALPHA);  // keeps alpha for passthrough
  glDepthMask(GL_FALSE);
  glEnable(GL_POLYGON_OFFSET_FILL);
  glPolygonOffset(-1.f, -4.f);
  glUniform4f(m_u_clip, p.clip[0], p.clip[1], p.clip[2], p.clip[3]);  // the backdrop is not part of the tabletop board
  DrawPass(kLand);
  DrawBatches(m_static_soft_vbo, m_static_soft);
  glUniform4f(m_u_clip, -1e9f, -1e9f, 1e9f, 1e9f);
  DrawPass(kSoft);
  glDisable(GL_DEPTH_TEST);  // bars and numbers stay crisp over the glows, never hidden behind the crowd
  DrawPass(kBars);
  DrawPass(kText);
  glEnable(GL_DEPTH_TEST);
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

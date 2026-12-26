// Desktop preview of the Quest 3D views: the real scene3d / effects / views code drawn through ANGLE, fed with a
// captured game frame (quest/tools/preview.py does both).
//   preview <assets dir> <work dir with world.txt, frame_N.txt, font.png> <N> <out dir>
// Writes one .ppm per view. Not part of the APK.
#include <cstdint>


#include <algorithm>
#include <cmath>
#include <cstdio>
#include <fstream>
#include <sstream>
#include <string>
#include <vector>

#define STB_IMAGE_IMPLEMENTATION
#include "stb_image.h"

#include "effects.h"
#include "fireworks_draw.h"
#include "scene3d.h"
#include "scene_setup.h"
#include "views.h"

#include <EGL/egl.h>  // last: it brings in windows.h, whose "near" and "far" macros break xr_math.h

namespace
{
constexpr int kSize = 2000;

std::string ReadAll(const std::string& path)
{
  std::ifstream in(path, std::ios::binary);
  std::stringstream s;
  s << in.rdbuf();
  return s.str();
}

bool InitGl()
{
  EGLDisplay d = eglGetDisplay(EGL_DEFAULT_DISPLAY);
  if (!eglInitialize(d, nullptr, nullptr))
    return false;
  const EGLint attrs[] = {EGL_RENDERABLE_TYPE, EGL_OPENGL_ES2_BIT, EGL_SURFACE_TYPE, EGL_PBUFFER_BIT, EGL_NONE};
  EGLConfig config;
  EGLint n = 0;
  if (!eglChooseConfig(d, attrs, &config, 1, &n) || n < 1)
    return false;
  const EGLint ca[] = {EGL_CONTEXT_CLIENT_VERSION, 3, EGL_NONE}, pa[] = {EGL_WIDTH, 16, EGL_HEIGHT, 16, EGL_NONE};
  EGLContext c = eglCreateContext(d, config, EGL_NO_CONTEXT, ca);
  EGLSurface s = eglCreatePbufferSurface(d, config, pa);
  return c != EGL_NO_CONTEXT && eglMakeCurrent(d, s, s, c);
}

// The headset's neon lamps, as hive_xr.cpp GatherLights (nearest to the focus first).
int Lamps(const scene::Scene3D& world, const fx::Effects& effects, float fx, float fy, scene::Light* out)
{
  std::vector<scene::Light> all;
  for (auto [x, y] : world.Lamps())
  {
    const bool left = x < world.LaneMidX();
    all.push_back({x, scene::kLampHeadPx, y, 175, left ? 1.0f : 0.15f, left ? 0.25f : 0.85f, left ? 0.8f : 1.0f});
  }
  effects.CollectLights(all);
  auto d2 = [&](const scene::Light& l) { return (l.x - fx) * (l.x - fx) + (l.z - fy) * (l.z - fy); };
  std::sort(all.begin(), all.end(), [&](const scene::Light& a, const scene::Light& b) { return d2(a) < d2(b); });
  const int n = std::min<int>(int(all.size()), scene::kMaxLights);
  std::copy(all.begin(), all.begin() + n, out);
  return n;
}

// As the headset shows it: the game screen under the eye picture, which has a hole cut where the screen is.
int Fireworks(const char* picture, float seconds, const std::string& out)
{
  views::Views view;
  while (view.mode() != views::Mode::Flat)
    view.Cycle();
  const views::QuadPlacement at = view.Screen({0, 0, 0}, 960, 600);
  fireworks::Show show;
  fireworks::Renderer draw;
  if (!draw.Init())
    return 1;
  const char* colours[] = {"ff2a1e", "5dff3a", "a24bff", "ff8a1e", "3ad0ff"};
  const int styles[] = {0, 0, 1, 0, 2, 1, 0, 2};
  const float slots[] = {-0.95f, 0.95f, -0.7f, 0.75f, 0, -0.8f, 0.6f, 0};
  constexpr float kStep = 1 / 72.f;
  int next = 0;
  for (float t = 0; t < seconds; t += kStep)
  {
    for (; next < 8 && t >= float(next) * 0.3f; ++next)
    {
      fireworks::Launch l;
      if (fireworks::Parse(std::string("rocket ") + colours[next % 5] + " 2 " + std::to_string(styles[next]) + " " + std::to_string(slots[next]), l))
        show.Start(l, {0, 0, 0}, {at.pose.position.x, at.pose.position.y, at.pose.position.z});
    }
    show.Step(kStep);
  }
  std::vector<fireworks::Sprite> sprites;
  show.Sprites({0, 0, 0}, sprites);
  const float half = 0.85f;
  const xm::Mat vp = xm::Mul(xm::Projection({-half, half, half, -half}), xm::InversePose({{0, 0, 0, 1}, {0, 0, 0}}));
  glViewport(0, 0, kSize, kSize);
  glClearColor(0, 0, 0, 1);
  glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);
  draw.Window(vp, at);
  draw.Draw(vp, sprites, {0, 0, 0});
  std::vector<uint8_t> px(size_t(kSize) * kSize * 4);
  glReadPixels(0, 0, kSize, kSize, GL_RGBA, GL_UNSIGNED_BYTE, px.data());
  int w = 0, h = 0, n = 0;
  uint8_t* screen = stbi_load(picture, &w, &h, &n, 3);
  if (!screen)
    return std::fprintf(stderr, "no screen picture %s\n", picture), 1;
  const auto linear = [](uint8_t v) { return std::pow(float(v) / 255, 2.2f); };
  std::ofstream f(out, std::ios::binary);
  f << "P6\n" << kSize << ' ' << kSize << "\n255\n";
  const float reach = std::tan(half) * -at.pose.position.z, tall = at.width * views::Views::kScreenAspect;
  for (int y = kSize - 1; y >= 0; --y)
    for (int x = 0; x < kSize; ++x)
    {
      const uint8_t* p = &px[(size_t(y) * kSize + x) * 4];
      const float u = ((float(x) + .5f) / kSize * 2 - 1) * reach / at.width + 0.5f;
      const float v = 0.5f - (((float(y) + .5f) / kSize * 2 - 1) * reach - at.pose.position.y) / tall;
      const bool on = u >= 0 && u < 1 && v >= 0 && v < 1;
      const uint8_t* s = on ? &screen[(size_t(v * float(h)) * w + size_t(u * float(w))) * 3] : nullptr;
      for (int c = 0; c < 3; ++c)
      {
        const float light = linear(p[c]) + (s ? (1 - float(p[3]) / 255) * linear(s[c]) : 0);
        f.put(char(std::min(255.f, std::pow(light, 1 / 2.2f) * 255)));
      }
    }
  stbi_image_free(screen);
  std::printf("fireworks: %zu sparks, GL error 0x%x\n", sprites.size(), glGetError());
  return 0;
}
}  // namespace

int main(int argc, char** argv)
{
  if (argc < 5 || !InitGl())
    return std::fprintf(stderr, "usage: preview <assets> <work> <N> <out> (or no GL)\n"), 1;
  const std::string assets = argv[1], work = argv[2], id = argv[3], out = argv[4];
  scene::Scene3D world;
  fx::Effects effects;
  auto load = [&](const std::string& path, scene::Image& img) {
    if (path == "@logo")
      return false;
    int n = 0;
    uint8_t* p = stbi_load((path == "@font" ? work + "/font.png" : assets + "/" + path).c_str(), &img.width, &img.height, &n, 4);
    if (!p)
      return false;
    img.rgba.assign(p, p + size_t(img.width) * img.height * 4);
    stbi_image_free(p);
    return true;
  };
  if (!world.Init(load) || !effects.Init())
    return std::fprintf(stderr, "shaders failed\n"), 1;
  world.SetWorld(ReadAll(work + "/world.txt"));
  effects.SetWorld(world);
  const scene::Frame frame = world.ParseFrame(ReadAll(work + "/frame_" + id + ".txt"));
  effects.OnFrame(frame);
  std::printf("frame %s: %zu cutouts, %zu gates, %zu dots, %zu labels\n", id.c_str(), frame.standees.size(),
              frame.gates.size(), frame.dots.size(), frame.labels.size());

  GLuint fbo = 0, tex = 0, depth = 0;
  glGenFramebuffers(1, &fbo);
  glGenTextures(1, &tex);
  glBindTexture(GL_TEXTURE_2D, tex);
  glTexStorage2D(GL_TEXTURE_2D, 1, GL_SRGB8_ALPHA8, kSize, kSize);
  glGenRenderbuffers(1, &depth);
  glBindRenderbuffer(GL_RENDERBUFFER, depth);
  glRenderbufferStorage(GL_RENDERBUFFER, GL_DEPTH_COMPONENT24, kSize, kSize);
  glBindFramebuffer(GL_FRAMEBUFFER, fbo);
  glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, tex, 0);
  glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_RENDERBUFFER, depth);

  if (argc > 5)  // the fireworks in front of the game screen, `argv[5]` its picture: preview ... <screen.png> <seconds>
    return Fireworks(argv[5], argc > 6 ? float(std::atof(argv[6])) : 2.6f, out + "/" + id + "_fireworks.ppm");
  views::Views view;  // starts as a new install does; its save files go to the work folder
  std::remove((work + "/view_mode2").c_str());
  view.Load(work);
  // wide, side, back: the chase view again, at headset width, then looking right and behind.
  struct Shot { const char* name; float yaw, pitch, half_fov; bool last; } shots[] = {
      {"chase", 0, -0.36f, 0.72f, false}, {"wide", 0, -0.1f, 0.85f, false}, {"side", -1.3f, -0.2f, 0.85f, false},
      {"back", 3.1f, -0.2f, 0.85f, true}, {"table", 0, -0.62f, 0.5f, true}, {"fp", 0, -0.08f, 0.8f, true}};
  for (const Shot& shot : shots)
  {
    const bool table = view.mode() == views::Mode::Tabletop;
    views::Setup s = views::SceneSetup(view, frame, frame.cam_x, frame.cam_y, frame.player_x, frame.player_y, world.LaneMidX());
    for (int i = 0; i < 8; ++i)
      effects.Update(1 / 72.f, s.focus_x, s.focus_y);
    const xm::Mat inv = xm::InverseSimilarity(s.params.model);
    s.params.eye = xm::Apply(inv, 0, 0, 0);
    scene::Light lights[scene::kMaxLights];
    s.params.light_count = Lamps(world, effects, s.focus_x, s.focus_y, lights);
    s.params.lights = lights;
    effects.Prepare(s.params.eye);
    const XrFovf fov{-shot.half_fov, shot.half_fov, shot.half_fov, -shot.half_fov};
    const xm::Mat vp = xm::Mul(xm::Projection(fov), xm::InversePose({xm::YawPitch(shot.yaw, shot.pitch), {0, 0, 0}}));
    glViewport(0, 0, kSize, kSize);
    glClearColor(0.18f, 0.16f, 0.14f, 0);
    glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);
    if (!table)
      effects.DrawSky(vp, {0, 0, 0}, {-0.45f, 0.6f, -0.66f});
    world.Prepare(frame, s.params);
    world.Draw(vp, s.params);
    effects.Draw(xm::Mul(vp, s.params.model), s.params.clip, s.params.fog);
    std::vector<uint8_t> px(size_t(kSize) * kSize * 4);
    glReadPixels(0, 0, kSize, kSize, GL_RGBA, GL_UNSIGNED_BYTE, px.data());
    if (const GLenum err = glGetError())
      std::fprintf(stderr, "GL error 0x%x in %s\n", err, shot.name);
    std::ofstream f(out + "/" + id + "_" + shot.name + ".ppm", std::ios::binary);
    f << "P6\n" << kSize << ' ' << kSize << "\n255\n";
    for (int y = kSize - 1; y >= 0; --y)
      for (int x = 0; x < kSize; ++x)
        f.write(reinterpret_cast<const char*>(&px[(size_t(y) * kSize + x) * 4]), 3);
    if (shot.last)
      view.Cycle();
  }
  return 0;
}

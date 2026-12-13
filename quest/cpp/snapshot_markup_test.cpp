// Tests for snapshot_markup (ported from zelda-nes-vr src/snapshot_markup/tests.rs). No desktop compiler here:
// build for the headset and run it there:  bash quest/test_markup.sh

#include "snapshot_markup.h"

#include <sys/stat.h>
#include <unistd.h>
#include <zlib.h>

#include <chrono>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <iterator>
#include <string>
#include <thread>

using namespace markup;

namespace
{
int failures = 0, checks = 0;
#define CHECK(cond)                                                     \
  do                                                                    \
  {                                                                     \
    ++checks;                                                           \
    if (!(cond))                                                        \
    {                                                                   \
      ++failures;                                                       \
      std::printf("FAIL %s:%d  %s\n", __FILE__, __LINE__, #cond);      \
    }                                                                   \
  } while (0)

std::vector<uint8_t> Photo(int w, int h)
{
  std::vector<uint8_t> p(size_t(w) * h * 4);
  for (size_t i = 0; i < p.size(); i += 4)
    p[i] = 10, p[i + 1] = 20, p[i + 2] = 30, p[i + 3] = 255;
  return p;
}
std::string Scratch(const char* name)
{
  const std::string d = std::string("/data/local/tmp/markup_test_") + name;
  std::system(("rm -rf '" + d + "'").c_str());
  return d;
}
Controls At(float x, float y, float trigger = 0)
{
  Controls c;
  c.has_hit = true;
  c.hit[0] = x, c.hit[1] = y;
  c.trigger = trigger;
  return c;
}
float Cx(Rect r) { return r.x + r.w / 2; }
float Cy(Rect r) { return r.y + r.h / 2; }
Action Press(Markup& m, float x, float y)
{
  m.Update(At(x, y, 0), 0.016f);
  const Action a = m.Update(At(x, y, 1), 0.016f);
  m.Update(At(x, y, 0), 0.016f);
  return a;
}
bool Exists(const std::string& p)
{
  struct stat st{};
  return stat(p.c_str(), &st) == 0;
}
// Decodes our own PNGs (one IDAT, filter 0 rows) back to RGBA.
std::vector<uint8_t> ReadPng(const std::string& path, int w, int h)
{
  std::ifstream f(path, std::ios::binary);
  std::vector<uint8_t> b((std::istreambuf_iterator<char>(f)), {});
  size_t i = 8;
  std::vector<uint8_t> z;
  while (i + 8 <= b.size())
  {
    const uint32_t n = uint32_t(b[i]) << 24 | uint32_t(b[i + 1]) << 16 | uint32_t(b[i + 2]) << 8 | b[i + 3];
    if (std::string(b.begin() + i + 4, b.begin() + i + 8) == "IDAT")
      z.insert(z.end(), b.begin() + i + 8, b.begin() + i + 8 + n);
    i += 12 + n;
  }
  std::vector<uint8_t> rows(size_t(h) * (size_t(w) * 4 + 1));
  uLongf len = rows.size();
  if (uncompress(rows.data(), &len, z.data(), uLong(z.size())) != Z_OK)
    return {};
  std::vector<uint8_t> out;
  for (int y = 0; y < h; ++y)
    out.insert(out.end(), rows.begin() + y * (w * 4 + 1) + 1, rows.begin() + (y + 1) * (w * 4 + 1));
  return out;
}

void TriggerDragPaintsInTheChosenColour()
{
  Markup m(800, 600, Photo(800, 600), Scratch("paint"), "Cul-de-Sac Siege");
  Press(m, Cx(Swatch(3)), Cy(Swatch(3)));
  CHECK(m.Colour() == 3);
  const float y = Cy(kViewport);
  m.Update(At(300, y, 0), 0.016f);
  for (float x = 300; x <= 500; x += 10)
    m.Update(At(x, y, 1), 0.016f);
  m.Update(At(500, y, 0), 0.016f);
  CHECK(m.StrokeCount() == 1);
  float qx, qy;
  m.ToPhoto(400, y, qx, qy);
  const std::vector<uint8_t> marked = m.Marked();
  const size_t i = (size_t(qy) * 800 + size_t(qx)) * 4;
  CHECK(marked[i] == kColours[3][0] && marked[i + 1] == kColours[3][1] && marked[i + 2] == kColours[3][2]);
  CHECK(marked[0] == 10 && marked[1] == 20 && marked[2] == 30);
}

void UndoRemovesTheLastStroke()
{
  Markup m(400, 300, Photo(400, 300), Scratch("undo"), "T");
  Press(m, Cx(kViewport), Cy(kViewport));
  CHECK(m.StrokeCount() == 1);
  Controls u;
  u.undo = true;
  m.Update(u, 0.016f);
  CHECK(m.StrokeCount() == 0);
  bool clean = true;
  for (uint8_t b : m.Ink())
    clean = clean && b == 0;
  CHECK(clean);
}

void SticksZoomPanAndSizeTheBrushWithinLimits()
{
  Markup m(800, 600, Photo(800, 600), Scratch("sticks"), "T");
  Controls c;
  c.left[1] = 1, c.right[1] = 1;
  for (int i = 0; i < 100; ++i)
    m.Update(c, 0.1f);
  CHECK(m.Zoom() == kZoomMax);
  CHECK(m.Brush() == kBrushMax);
  const float x0 = m.Centre()[0], y0 = m.Centre()[1];
  Controls pan;
  pan.left[0] = 1;
  m.Update(pan, 0.05f);
  CHECK(m.Centre()[0] > x0);
  Controls grip;
  grip.left[1] = 1, grip.pan_lock = true;
  m.Update(grip, 0.05f);
  CHECK(m.Centre()[1] < y0 && m.Zoom() == kZoomMax);
  Controls out;
  out.left[1] = -1, out.right[1] = -1;
  for (int i = 0; i < 100; ++i)
    m.Update(out, 0.1f);
  CHECK(m.Zoom() == 1.f && m.Brush() == kBrushMin);
  CHECK(m.Centre()[0] == 400.f && m.Centre()[1] == 300.f);
}

void ZoomedInStrokesAreFiner()
{
  auto inked = [](bool zoomed) {
    Markup m(800, 600, Photo(800, 600), Scratch("fine"), "T");
    if (zoomed)
    {
      Controls c;
      c.left[1] = 1;
      for (int i = 0; i < 100; ++i)
        m.Update(c, 0.1f);
    }
    Press(m, Cx(kViewport), Cy(kViewport));
    int n = 0;
    for (size_t i = 3; i < m.Ink().size(); i += 4)
      n += m.Ink()[i] != 0;
    return n;
  };
  const int coarse = inked(false), fine = inked(true);
  CHECK(fine * 10 < coarse);
}

void ZoomGoesTowardWhereTheRayPoints()
{
  Markup m(800, 600, Photo(800, 600), Scratch("anchor"), "T");
  const float px = kViewport.x + 150, py = kViewport.y + 120;
  float tx, ty;
  m.ToPhoto(px, py, tx, ty);
  Controls c = At(px, py);
  c.left[1] = 1;
  for (int i = 0; i < 10; ++i)
    m.Update(c, 0.1f);
  CHECK(m.Zoom() > 2.f);
  float ux, uy;
  m.ToPhoto(px, py, ux, uy);
  CHECK(std::fabs(ux - tx) < 0.5f && std::fabs(uy - ty) < 0.5f);
}

void SaveWritesMarkedAndRawPngs()
{
  const std::string dir = Scratch("save") + "/logs/markup";
  Markup m(64, 48, Photo(64, 48), dir, "Cul-de-Sac Siege");
  Press(m, Cx(kViewport), Cy(kViewport));
  CHECK(Press(m, Cx(kSave), Cy(kSave)) == Action::Saved);
  CHECK(m.SavedMarked() == dir + "/Cul-de-Sac Siege 0001 marked.png");
  CHECK(m.SavedRaw() == dir + "/Cul-de-Sac Siege 0001 raw.png");
  for (int i = 0; i < 100 && !(Exists(m.SavedMarked()) && Exists(m.SavedRaw())); ++i)
    std::this_thread::sleep_for(std::chrono::milliseconds(20));
  CHECK(ReadPng(m.SavedRaw(), 64, 48) == Photo(64, 48));
  CHECK(ReadPng(m.SavedMarked(), 64, 48) == m.Marked());
  CHECK(m.Marked() != Photo(64, 48));
  std::string marked, raw;
  NextPaths(dir, "Cul-de-Sac Siege", marked, raw);
  CHECK(raw == dir + "/Cul-de-Sac Siege 0002 raw.png");
}

void DeleteDiscardsWithoutWriting()
{
  const std::string root = Scratch("delete");
  Markup m(64, 48, Photo(64, 48), root + "/logs/markup", "T");
  CHECK(Press(m, Cx(kDelete), Cy(kDelete)) == Action::Deleted);
  CHECK(!Exists(root + "/logs"));
}

void PanelRendersOpaqueAndOnlyWhenDirty()
{
  Markup m(320, 200, Photo(320, 200), Scratch("panel"), "T");
  CHECK(m.Dirty());
  const std::vector<uint8_t>& px = m.PanelRgba();
  CHECK(px.size() == size_t(kPanelW) * kPanelH * 4);
  bool opaque = true;
  for (size_t i = 3; i < px.size(); i += 4)
    opaque = opaque && px[i] == 255;
  CHECK(opaque);
  CHECK(!m.Dirty());
  m.Update(Controls{}, 0.016f);
  CHECK(!m.Dirty());
  m.Update(At(500, 400), 0.016f);
  CHECK(m.Dirty());
}

void PanelHitRoundTripsPanelPixels()
{
  const float head[3] = {0.3f, 1.6f, -0.2f};
  const PanelPose pose = PanelPose::Ahead(head, 0.7f);
  const float targets[3][2] = {{640, 430}, {100, 80}, {1200, 800}};
  for (const auto& t : targets)
  {
    // The world point of panel pixel t, then a ray from the head toward it.
    const float lx = (t[0] / kPanelW - 0.5f) * pose.width, ly = (0.5f - t[1] / kPanelH) * pose.Height();
    const float c = std::cos(pose.yaw), s = std::sin(pose.yaw);
    const float w[3] = {pose.pos[0] + c * lx, pose.pos[1] + ly, pose.pos[2] - s * lx};
    const float d[3] = {w[0] - head[0], w[1] - head[1], w[2] - head[2]};
    float px = 0, py = 0, dist = 0;
    CHECK(pose.Hit(head, d, px, py, dist));
    CHECK(std::fabs(px - t[0]) < 0.05f && std::fabs(py - t[1]) < 0.05f && std::fabs(dist - 1) < 1e-3f);
  }
  const float away[3] = {std::sin(0.7f), 0, std::cos(0.7f)};  // pointing backwards
  float px, py, dist;
  CHECK(!pose.Hit(head, away, px, py, dist));
}
}  // namespace

int main()
{
  TriggerDragPaintsInTheChosenColour();
  UndoRemovesTheLastStroke();
  SticksZoomPanAndSizeTheBrushWithinLimits();
  ZoomedInStrokesAreFiner();
  ZoomGoesTowardWhereTheRayPoints();
  SaveWritesMarkedAndRawPngs();
  DeleteDiscardsWithoutWriting();
  PanelRendersOpaqueAndOnlyWhenDirty();
  PanelHitRoundTripsPanelPixels();
  std::system("rm -rf /data/local/tmp/markup_test_*");
  std::printf("%s: %d checks, %d failed\n", failures ? "FAILED" : "ok", checks, failures);
  return failures ? 1 : 0;
}

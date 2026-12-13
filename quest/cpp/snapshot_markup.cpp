// Snapshot markup logic, panel raster and PNG saving. See snapshot_markup.h.

#include "snapshot_markup.h"

#include <dirent.h>
#include <sys/stat.h>
#include <zlib.h>

#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstring>
#include <map>
#include <memory>
#include <mutex>
#include <thread>
#include <tuple>
#include <utility>

#include "questpad/questpad_fonts.h"
#pragma clang diagnostic push
#pragma clang diagnostic ignored "-Wunused-function"
#define STBTT_STATIC
#define STB_TRUETYPE_IMPLEMENTATION
#include "questpad/stb_truetype.h"  // (unused-function is reported at the end of the file: no pop)

namespace markup
{
namespace
{
constexpr float kBrushStart = 8.f;
constexpr float kBrushRate = 40.f;   // panel px per second at full right stick
constexpr float kZoomRate = 1.6f;    // doublings per second at full left stick
constexpr float kPanRate = 700.f;    // panel px per second at full left stick
constexpr float kDeadzone = 0.2f;
constexpr float kPressed = 0.5f;     // trigger travel that counts as pressed
constexpr float kToolX = 1048, kToolW = 208, kSwatchW = 92, kSwatchH = 70, kSwatchTop = 128;
constexpr float kBrushCentreX = kToolX + kToolW / 2, kBrushCentreY = 478;

using Rgb = std::array<uint8_t, 3>;
constexpr Rgb Hex(uint32_t v) { return {uint8_t(v >> 16), uint8_t(v >> 8), uint8_t(v)}; }
constexpr Rgb kCyan = Hex(0x22d3ee), kViolet = Hex(0xa78bfa), kSurface = Hex(0x101418), kVoid = Hex(0x05070d),
              kText = Hex(0xe6edf3), kMuted = Hex(0x8b949e), kTrack = Hex(0x30363d), kDanger = Hex(0xf85149),
              kDangerFill = Hex(0x5c1a1a);
constexpr const char* kHint = "TRIGGER draw  \xc2\xb7  B undo  \xc2\xb7  L-STICK zoom / pan (grip: up-down)  \xc2\xb7  R-STICK brush";

float Dz(float v) { return std::fabs(v) < kDeadzone ? 0.f : v; }
Rgb Lighter(Rgb c) { return {uint8_t(std::min(255, c[0] + 40)), uint8_t(std::min(255, c[1] + 40)), uint8_t(std::min(255, c[2] + 40))}; }

// --- text (Exo 2 via stb_truetype, glyphs cached) ---
struct Font
{
  stbtt_fontinfo info{};
  explicit Font(const unsigned char* data) { stbtt_InitFont(&info, data, stbtt_GetFontOffsetForIndex(data, 0)); }
  float Scale(float size) const { return stbtt_ScaleForMappingEmToPixels(&info, size); }
};
const Font& GetFont(bool bold)
{
  static const Font b{questpad::kExo2Bold}, s{questpad::kExo2SemiBold};
  return bold ? b : s;
}
struct Glyph
{
  int x0 = 0, y0 = 0, w = 0, h = 0;
  float advance = 0;
  std::vector<uint8_t> coverage;
};
const Glyph& GetGlyph(int cp, float size, bool bold)
{
  static std::mutex lock;
  static std::map<std::tuple<int, float, bool>, std::unique_ptr<Glyph>> cache;
  std::lock_guard<std::mutex> guard(lock);
  auto& slot = cache[{cp, size, bold}];
  if (!slot)
  {
    const Font& f = GetFont(bold);
    slot = std::make_unique<Glyph>();
    const float s = f.Scale(size);
    int adv = 0, lsb = 0, x1 = 0, y1 = 0;
    stbtt_GetCodepointHMetrics(&f.info, cp, &adv, &lsb);
    slot->advance = adv * s;
    stbtt_GetCodepointBitmapBox(&f.info, cp, s, s, &slot->x0, &slot->y0, &x1, &y1);
    slot->w = std::max(0, x1 - slot->x0);
    slot->h = std::max(0, y1 - slot->y0);
    slot->coverage.resize(size_t(slot->w) * size_t(slot->h));
    if (slot->w > 0 && slot->h > 0)
      stbtt_MakeCodepointBitmap(&f.info, slot->coverage.data(), slot->w, slot->h, slot->w, s, s, cp);
  }
  return *slot;
}
std::vector<int> Codepoints(const std::string& s)
{
  std::vector<int> out;
  for (size_t i = 0; i < s.size();)
  {
    const unsigned char c = s[i];
    if (c >= 0xC0 && c < 0xE0 && i + 1 < s.size())
    {
      out.push_back((c & 31) << 6 | (s[i + 1] & 63));
      i += 2;
    }
    else
    {
      out.push_back(c);
      i += 1;
    }
  }
  return out;
}
float TextWidth(const std::string& s, float size, bool bold)
{
  float w = 0;
  for (int cp : Codepoints(s))
    w += GetGlyph(cp, size, bold).advance;
  return w;
}

// --- the panel canvas ---
struct Canvas
{
  std::vector<uint8_t>& px;
  void Set(int x, int y, Rgb c)
  {
    if (x < 0 || y < 0 || x >= kPanelW || y >= kPanelH)
      return;
    uint8_t* p = &px[(size_t(y) * kPanelW + x) * 4];
    p[0] = c[0], p[1] = c[1], p[2] = c[2], p[3] = 255;
  }
  void Blend(int x, int y, Rgb c, float a)
  {
    if (a <= 0 || x < 0 || y < 0 || x >= kPanelW || y >= kPanelH)
      return;
    a = std::min(a, 1.f);
    uint8_t* p = &px[(size_t(y) * kPanelW + x) * 4];
    for (int k = 0; k < 3; ++k)
      p[k] = uint8_t(std::lround(c[k] * a + p[k] * (1 - a)));
  }
  void Fill(Rect r, Rgb c)
  {
    for (int y = int(r.y); y < int(r.y + r.h); ++y)
      for (int x = int(r.x); x < int(r.x + r.w); ++x)
        Set(x, y, c);
  }
  void Border(Rect r, float t, Rgb c)
  {
    Fill({r.x, r.y, r.w, t}, c);
    Fill({r.x, r.y + r.h - t, r.w, t}, c);
    Fill({r.x, r.y, t, r.h}, c);
    Fill({r.x + r.w - t, r.y, t, r.h}, c);
  }
  // A disc (ring = 0) or a ring `ring` pixels thick, anti-aliased.
  void Circle(float cx, float cy, float r, float ring, Rgb col)
  {
    const float reach = r + 1.5f;
    for (int y = int(cy - reach); y <= int(cy + reach); ++y)
      for (int x = int(cx - reach); x <= int(cx + reach); ++x)
      {
        const float d = std::hypot(x + 0.5f - cx, y + 0.5f - cy);
        const float outer = std::clamp(r + 0.5f - d, 0.f, 1.f);
        const float inner = ring > 0 ? std::clamp(d - (r - ring) + 0.5f, 0.f, 1.f) : 1.f;
        Blend(x, y, col, outer * inner);
      }
  }
  // Text with its baseline at y; x is the left edge, or the centre when `centred`.
  void Text(float x, float y, const std::string& s, float size, bool bold, Rgb c, bool centred = false)
  {
    float pen = centred ? x - TextWidth(s, size, bold) / 2 : x;
    for (int cp : Codepoints(s))
    {
      const Glyph& g = GetGlyph(cp, size, bold);
      const int gx = int(std::lround(pen)) + g.x0, gy = int(std::lround(y)) + g.y0;
      for (int row = 0; row < g.h; ++row)
        for (int col = 0; col < g.w; ++col)
          Blend(gx + col, gy + row, c, g.coverage[size_t(row) * g.w + col] / 255.f);
      pen += g.advance;
    }
  }
};

bool MakeDirs(const std::string& path)
{
  for (size_t i = 1; i <= path.size(); ++i)
    if (i == path.size() || path[i] == '/')
    {
      const std::string part = path.substr(0, i);
      struct stat st{};
      if (stat(part.c_str(), &st) != 0 && mkdir(part.c_str(), 0775) != 0)
        return false;
    }
  return true;
}

void PutU32(std::vector<uint8_t>& out, uint32_t v)
{
  for (int s = 24; s >= 0; s -= 8)
    out.push_back(uint8_t(v >> s));
}
void Chunk(std::vector<uint8_t>& out, const char* type, const std::vector<uint8_t>& data)
{
  PutU32(out, uint32_t(data.size()));
  const size_t start = out.size();
  out.insert(out.end(), type, type + 4);
  out.insert(out.end(), data.begin(), data.end());
  PutU32(out, uint32_t(crc32(0, out.data() + start, uInt(out.size() - start))));
}
}  // namespace

Rect Swatch(int i)
{
  const float col = float(i % 2), row = float(i / 2);
  return {kToolX + col * (kSwatchW + 24), kSwatchTop + row * (kSwatchH + 14), kSwatchW, kSwatchH};
}

Markup::Markup(int w, int h, std::vector<uint8_t> photo, std::string folder, std::string title)
    : w_(w), h_(h), photo_(std::move(photo)), ink_(size_t(w) * h * 4, 0), panel_(size_t(kPanelW) * kPanelH * 4, 0),
      brush_(kBrushStart), centre_{w / 2.f, h / 2.f}, folder_(std::move(folder)), title_(std::move(title))
{
  photo_.resize(size_t(w) * h * 4, 0);
}

float Markup::Fit() const { return std::min(kViewport.w / w_, kViewport.h / h_); }

void Markup::ToPhoto(float px, float py, float& qx, float& qy) const
{
  const float s = Scale();
  qx = centre_[0] + (px - (kViewport.x + kViewport.w / 2)) / s;
  qy = centre_[1] + (py - (kViewport.y + kViewport.h / 2)) / s;
}

Action Markup::Update(const Controls& c, float dt)
{
  dt = std::clamp(dt, 0.f, 0.1f);
  if (c.has_hit != has_hover_ || (c.has_hit && (c.hit[0] != hover_[0] || c.hit[1] != hover_[1])))
  {
    has_hover_ = c.has_hit;
    hover_[0] = c.hit[0], hover_[1] = c.hit[1];
    dirty_ = true;
  }
  Steer(c, dt);
  const bool undo = c.undo && !undo_was_;
  undo_was_ = c.undo;
  if (undo && !drawing_ && !strokes_.empty())
  {
    strokes_.pop_back();
    Repaint();
  }
  const bool down = c.trigger >= kPressed;
  const bool pressed = down && !trigger_was_;
  trigger_was_ = down;
  if (pressed)
  {
    const Action a = Click(c);
    if (a != Action::None)
      return a;
  }
  Paint(c, down, pressed);
  return Action::None;
}

void Markup::Steer(const Controls& c, float dt)
{
  const float lx = Dz(c.left[0]), ly = Dz(c.left[1]), ry = Dz(c.right[1]);
  const float old[4] = {zoom_, centre_[0], centre_[1], brush_};
  if (c.pan_lock)
    centre_[1] -= ly * kPanRate * dt / Scale();
  else if (ly != 0)
  {
    // Zoom toward where the right controller points (the photo pixel under the ray stays under it).
    const bool anchored = c.has_hit && kViewport.Contains(c.hit[0], c.hit[1]);
    float qx = 0, qy = 0;
    if (anchored)
      ToPhoto(c.hit[0], c.hit[1], qx, qy);
    zoom_ = std::clamp(zoom_ * std::exp2(ly * kZoomRate * dt), 1.f, kZoomMax);
    if (anchored)
    {
      const float s = Scale();
      centre_[0] = qx - (c.hit[0] - (kViewport.x + kViewport.w / 2)) / s;
      centre_[1] = qy - (c.hit[1] - (kViewport.y + kViewport.h / 2)) / s;
    }
  }
  centre_[0] += lx * kPanRate * dt / Scale();
  brush_ = std::clamp(brush_ + ry * kBrushRate * dt, kBrushMin, kBrushMax);
  ClampCentre();
  if (old[0] != zoom_ || old[1] != centre_[0] || old[2] != centre_[1] || old[3] != brush_)
    dirty_ = true;
}

// Keeps the view on the photo: an axis that fits is centred.
void Markup::ClampCentre()
{
  const float s = Scale();
  const float span[2] = {kViewport.w / s, kViewport.h / s}, size[2] = {float(w_), float(h_)};
  for (int a = 0; a < 2; ++a)
    centre_[a] = span[a] >= size[a] ? size[a] / 2 : std::clamp(centre_[a], span[a] / 2, size[a] - span[a] / 2);
}

Action Markup::Click(const Controls& c)
{
  if (!c.has_hit)
    return Action::None;
  for (int i = 0; i < int(kColours.size()); ++i)
    if (Swatch(i).Contains(c.hit[0], c.hit[1]))
    {
      colour_ = i;
      dirty_ = true;
      return Action::None;
    }
  if (kSave.Contains(c.hit[0], c.hit[1]))
    return Save();
  if (kDelete.Contains(c.hit[0], c.hit[1]))
    return Action::Deleted;
  return Action::None;
}

void Markup::Paint(const Controls& c, bool down, bool pressed)
{
  const bool over = c.has_hit && kViewport.Contains(c.hit[0], c.hit[1]);
  if (!down || !over)
  {
    if (!down)
      drawing_ = false;
    return;
  }
  if (!pressed && !drawing_)
    return;
  float q[2];
  ToPhoto(c.hit[0], c.hit[1], q[0], q[1]);
  if (!drawing_)
  {
    strokes_.push_back({kColours[size_t(colour_)], brush_ / Scale(), {}});
    drawing_ = true;
  }
  Stroke& s = strokes_.back();
  const float from[2] = {s.points.empty() ? q[0] : s.points.back()[0], s.points.empty() ? q[1] : s.points.back()[1]};
  s.points.push_back({q[0], q[1]});
  Stamp(ink_, w_, h_, from, q, s.radius, s.colour);
  dirty_ = true;
}

void Markup::Repaint()
{
  std::fill(ink_.begin(), ink_.end(), 0);
  for (const Stroke& s : strokes_)
    for (size_t i = 0; i < s.points.size(); ++i)
    {
      const auto& a = s.points[i ? i - 1 : 0];
      Stamp(ink_, w_, h_, a.data(), s.points[i].data(), s.radius, s.colour);
    }
  dirty_ = true;
}

std::vector<uint8_t> Markup::Marked() const
{
  std::vector<uint8_t> out(photo_.size());
  for (size_t i = 0; i < out.size(); i += 4)
  {
    const uint8_t* src = ink_[i + 3] ? &ink_[i] : &photo_[i];
    out[i] = src[0], out[i + 1] = src[1], out[i + 2] = src[2], out[i + 3] = 255;
  }
  return out;
}

Action Markup::Save()
{
  NextPaths(folder_, title_, saved_marked_, saved_raw_);
  // Encoding ~4 MP twice takes a second or two: off the frame loop.
  std::thread([w = w_, h = h_, raw = saved_raw_, marked = saved_marked_, photo = photo_, inked = Marked()] {
    WritePng(raw, w, h, photo);
    WritePng(marked, w, h, inked);
  }).detach();
  return Action::Saved;
}

const std::vector<uint8_t>& Markup::PanelRgba()
{
  if (dirty_)
    Render();
  dirty_ = false;
  return panel_;
}

void Markup::Render()
{
  Canvas cv{panel_};
  const Rect all{0, 0, float(kPanelW), float(kPanelH)};
  cv.Fill(all, kSurface);
  cv.Border(all, 3, kCyan);
  cv.Text(28, 54, "SNAPSHOT", 36, true, kCyan);
  cv.Text(238, 52, "mark it up for the team", 20, false, kViolet);
  cv.Text(kPanelW - 28 - TextWidth(kHint, 16, false), 50, kHint, 16, false, kMuted);
  cv.Fill({24, 74, kPanelW - 48.f, 2}, kTrack);

  // The photo, zoomed and panned, with the ink over it.
  const Rect v = kViewport;
  const float s = Scale();
  float ox = 0, oy = 0;
  ToPhoto(v.x, v.y, ox, oy);
  for (int y = int(v.y); y < int(v.y + v.h); ++y)
  {
    const float py = oy + (y + 0.5f - v.y) / s;
    const bool row_in = py >= 0 && py < h_;
    for (int x = int(v.x); x < int(v.x + v.w); ++x)
    {
      const float px = ox + (x + 0.5f - v.x) / s;
      Rgb c = kVoid;
      if (row_in && px >= 0 && px < w_)
      {
        const size_t j = (size_t(py) * w_ + size_t(px)) * 4;
        const uint8_t* src = ink_[j + 3] ? &ink_[j] : &photo_[j];
        c = {src[0], src[1], src[2]};
      }
      cv.Set(x, y, c);
    }
  }
  cv.Border({v.x - 2, v.y - 2, v.w + 4, v.h + 4}, 2, kTrack);
  if (has_hover_ && v.Contains(hover_[0], hover_[1]))
  {
    const Rgb c = kColours[size_t(colour_)];
    cv.Circle(hover_[0], hover_[1], brush_ + 2, 2, kVoid);
    cv.Circle(hover_[0], hover_[1], brush_, 2, c);
    cv.Circle(hover_[0], hover_[1], 1.5f, 0, c);
  }

  // Tools: colours, brush, zoom, Save, Delete.
  const float hx = has_hover_ ? hover_[0] : -1, hy = has_hover_ ? hover_[1] : -1;
  cv.Text(kToolX, kSwatchTop - 14, "COLOUR", 18, true, kMuted);
  for (int i = 0; i < int(kColours.size()); ++i)
  {
    const Rect r = Swatch(i);
    cv.Fill(r, kColours[size_t(i)]);
    if (i == colour_)
    {
      cv.Border(r, 4, kText);
      cv.Border({r.x - 4, r.y - 4, r.w + 8, r.h + 8}, 2, kCyan);
    }
    else if (r.Contains(hx, hy))
      cv.Border(r, 3, kTrack);
  }
  cv.Text(kToolX, kSwatchTop + 3 * (kSwatchH + 14) + 24, "BRUSH", 18, true, kMuted);
  cv.Fill({kToolX, kBrushCentreY - kBrushMax - 4, kToolW, 2 * kBrushMax + 8}, kVoid);
  cv.Circle(kBrushCentreX, kBrushCentreY, brush_, 0, kColours[size_t(colour_)]);
  char zoom[32];
  std::snprintf(zoom, sizeof zoom, "ZOOM %.1fx", zoom_);
  cv.Text(kToolX, 590, zoom, 20, false, kText);
  cv.Fill(kSave, kSave.Contains(hx, hy) ? Lighter(kCyan) : kCyan);
  cv.Text(kSave.x + kSave.w / 2, kSave.y + 54, "SAVE", 32, true, kVoid, true);
  cv.Fill(kDelete, kDelete.Contains(hx, hy) ? Lighter(kDangerFill) : kDangerFill);
  cv.Border(kDelete, 3, kDanger);
  cv.Text(kDelete.x + kDelete.w / 2, kDelete.y + 54, "DELETE", 32, true, kText, true);
}

PanelPose PanelPose::Ahead(const float head[3], float head_yaw)
{
  PanelPose p;
  constexpr float kDistance = 1.2f, kDrop = 0.15f;
  p.yaw = head_yaw;
  p.pos[0] = head[0] - std::sin(head_yaw) * kDistance;
  p.pos[1] = head[1] - kDrop;
  p.pos[2] = head[2] - std::cos(head_yaw) * kDistance;
  return p;
}

bool PanelPose::Hit(const float o[3], const float d[3], float& px, float& py, float& dist) const
{
  // Into the panel's frame (undo the yaw about +Y); the panel lies in its local z = 0 plane.
  const float c = std::cos(yaw), s = std::sin(yaw);
  auto local = [&](float x, float y, float z, float out[3]) {
    out[0] = c * x - s * z;
    out[1] = y;
    out[2] = s * x + c * z;
  };
  float lo[3], ld[3];
  local(o[0] - pos[0], o[1] - pos[1], o[2] - pos[2], lo);
  local(d[0], d[1], d[2], ld);
  if (std::fabs(ld[2]) < 1e-6f)
    return false;
  const float t = -lo[2] / ld[2];
  if (t <= 0)
    return false;
  const float x = lo[0] + ld[0] * t, y = lo[1] + ld[1] * t;
  px = (x / width + 0.5f) * kPanelW;
  py = (0.5f - y / Height()) * kPanelH;
  dist = t;
  return px >= 0 && px < kPanelW && py >= 0 && py < kPanelH;
}

void PanelPose::Quat(float q[4]) const
{
  q[0] = 0, q[1] = std::sin(yaw / 2), q[2] = 0, q[3] = std::cos(yaw / 2);
}

void NextPaths(const std::string& folder, const std::string& title, std::string& marked, std::string& raw)
{
  int taken = 0;
  if (DIR* d = opendir(folder.c_str()))
  {
    while (dirent* e = readdir(d))
    {
      const std::string n = e->d_name;
      if (n.rfind(title, 0) == 0 && n.size() > 8 && n.compare(n.size() - 8, 8, " raw.png") == 0)
        ++taken;
    }
    closedir(d);
  }
  char num[16];
  std::snprintf(num, sizeof num, " %04d", taken + 1);
  marked = folder + "/" + title + num + " marked.png";
  raw = folder + "/" + title + num + " raw.png";
}

std::string WritePng(const std::string& path, int w, int h, const std::vector<uint8_t>& rgba)
{
  if (w <= 0 || h <= 0 || rgba.size() < size_t(w) * h * 4)
    return "bad image size";
  const size_t slash = path.rfind('/');
  if (slash != std::string::npos && !MakeDirs(path.substr(0, slash)))
    return "cannot make " + path.substr(0, slash);
  std::vector<uint8_t> rows;  // each row: filter byte 0 + RGBA
  rows.reserve(size_t(h) * (size_t(w) * 4 + 1));
  for (int y = 0; y < h; ++y)
  {
    rows.push_back(0);
    rows.insert(rows.end(), rgba.begin() + size_t(y) * w * 4, rgba.begin() + size_t(y + 1) * w * 4);
  }
  uLongf zlen = compressBound(uLong(rows.size()));
  std::vector<uint8_t> z(zlen);
  if (compress2(z.data(), &zlen, rows.data(), uLong(rows.size()), 6) != Z_OK)
    return "compress failed";
  z.resize(zlen);
  std::vector<uint8_t> png = {0x89, 'P', 'N', 'G', '\r', '\n', 0x1a, '\n'};
  std::vector<uint8_t> ihdr;
  PutU32(ihdr, uint32_t(w));
  PutU32(ihdr, uint32_t(h));
  ihdr.insert(ihdr.end(), {8, 6, 0, 0, 0});  // 8-bit RGBA
  Chunk(png, "IHDR", ihdr);
  Chunk(png, "IDAT", z);
  Chunk(png, "IEND", {});
  const std::string tmp = path + ".part";
  FILE* f = std::fopen(tmp.c_str(), "wb");
  if (!f)
    return "cannot write " + tmp;
  const bool ok = std::fwrite(png.data(), 1, png.size(), f) == png.size();
  std::fclose(f);
  if (!ok || std::rename(tmp.c_str(), path.c_str()) != 0)
    return "cannot finish " + path;
  return "";
}

void Stamp(std::vector<uint8_t>& ink, int w, int h, const float a[2], const float b[2], float radius,
           const std::array<uint8_t, 3>& c)
{
  const float r = std::max(radius, 0.75f);  // every stamp covers the pixel it lands in
  const int x0 = std::max(0, int(std::floor(std::min(a[0], b[0]) - r)));
  const int y0 = std::max(0, int(std::floor(std::min(a[1], b[1]) - r)));
  const int x1 = std::min(w, int(std::ceil(std::max(a[0], b[0]) + r)));
  const int y1 = std::min(h, int(std::ceil(std::max(a[1], b[1]) + r)));
  const float dx = b[0] - a[0], dy = b[1] - a[1], len2 = std::max(dx * dx + dy * dy, 1e-6f);
  for (int y = y0; y < y1; ++y)
    for (int x = x0; x < x1; ++x)
    {
      const float px = x + 0.5f - a[0], py = y + 0.5f - a[1];
      const float t = std::clamp((px * dx + py * dy) / len2, 0.f, 1.f);
      const float ex = px - dx * t, ey = py - dy * t;
      if (ex * ex + ey * ey <= r * r)
      {
        uint8_t* p = &ink[(size_t(y) * w + x) * 4];
        p[0] = c[0], p[1] = c[1], p[2] = c[2], p[3] = 255;
      }
    }
}
}  // namespace markup

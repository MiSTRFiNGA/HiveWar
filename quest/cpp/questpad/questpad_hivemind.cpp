// The HiVEMiND look for the QuestPad menu: Exo 2 text (SIL OFL 1.1), the alien logo, and the empire palette
// from EMPIRE_APP_BASICS.md (cyan #22d3ee, violet #a78bfa, surface #101418, void #05070d). A port of
// questpad-rs/src/hivemind.rs, so the C++ and Rust games show the same menu (Eric approved it 2026-12-11).
// Pixels are premultiplied RGBA (r | g<<8 | b<<16 | a<<24): the quad layer blends with
// BLEND_TEXTURE_SOURCE_ALPHA and no UNPREMULTIPLIED flag. The panel itself is opaque: at 0.97 the Quest showed
// the game through it at about half strength.

#include "questpad.h"

#include <algorithm>
#include <cmath>
#include <map>
#include <memory>
#include <mutex>
#include <string>
#include <tuple>
#include <vector>

#include "questpad_fonts.h"
#include "questpad_logo.h"

// Static: some ports also link Dear ImGui, which carries its own copy of stb_truetype.
#define STBTT_STATIC
#define STB_TRUETYPE_IMPLEMENTATION
#include "stb_truetype.h"

namespace questpad
{
namespace
{
struct Rgb
{
  float r, g, b;
};
constexpr Rgb Hex(uint32_t v)
{
  return {float(v >> 16 & 0xFF) / 255.f, float(v >> 8 & 0xFF) / 255.f, float(v & 0xFF) / 255.f};
}
constexpr Rgb kCyan = Hex(0x22d3ee);
constexpr Rgb kViolet = Hex(0xa78bfa);
constexpr Rgb kSurface = Hex(0x101418);
constexpr Rgb kVoid = Hex(0x05070d);
constexpr Rgb kText = Hex(0xe6edf3);
constexpr Rgb kMuted = Hex(0x8b949e);
constexpr Rgb kWarn = Hex(0xd29922);
constexpr Rgb kTrack = Hex(0x30363d);
constexpr Rgb kWhite = {1, 1, 1};

constexpr int W = Mapper::kMenuWidth;
constexpr int H = Mapper::kMenuHeight;
constexpr int kPad = 24;
constexpr int kHeaderH = 118;
constexpr int kRowsTop = 130;
constexpr int kRowH = 32;
constexpr int kVisibleRows = 13;  // thirteen rows fit between the header and the status + footer
constexpr int kStatusBase = kRowsTop + kVisibleRows * kRowH + 26;
constexpr int kFooterBase = H - 22;
constexpr int kValueRight = W - kPad - 14;
constexpr int kHintH = 140;

using Pixels = std::vector<uint32_t>;

// Source-over a straight colour at `alpha` onto one premultiplied pixel. Integer maths: this runs for every
// covered pixel of every redraw.
inline void Blend(Pixels& px, int x, int y, Rgb c, float alpha)
{
  if (alpha <= 0.f || x < 0 || y < 0 || x >= W || y >= H)
    return;
  const uint32_t a = uint32_t(std::min(alpha, 1.f) * 255.f + 0.5f);
  if (a == 0)
    return;
  uint32_t& d = px[size_t(y) * W + x];
  const uint32_t inv = 255 - a;
  auto ch = [&](float src, int shift) {
    const uint32_t s = uint32_t(src * 255.f + 0.5f);
    return ((s * a + (d >> shift & 0xFF) * inv + 127) / 255) << shift;
  };
  d = ch(c.r, 0) | ch(c.g, 8) | ch(c.b, 16) | ch(1.f, 24);
}

Rgb Lerp(Rgb a, Rgb b, float t)
{
  t = std::clamp(t, 0.f, 1.f);
  return {a.r + (b.r - a.r) * t, a.g + (b.g - a.g) * t, a.b + (b.b - a.b) * t};
}

// Coverage of pixel (x, y) by a rounded rectangle, anti-aliased over one pixel.
float RrCover(int x, int y, float x0, float y0, float x1, float y1, float r)
{
  const float px = x + 0.5f, py = y + 0.5f;
  const float cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const float hw = (x1 - x0) / 2 - r, hh = (y1 - y0) / 2 - r;
  const float dx = std::max(std::fabs(px - cx) - hw, 0.f);
  const float dy = std::max(std::fabs(py - cy) - hh, 0.f);
  return std::clamp(r - std::sqrt(dx * dx + dy * dy) + 0.5f, 0.f, 1.f);
}

// Fill a rounded rectangle; paint(x, y, &colour) returns that pixel's alpha.
template <typename Paint>
void RRect(Pixels& px, int x0, int y0, int x1, int y1, float r, Paint paint)
{
  for (int y = std::max(y0, 0); y < std::min(y1, H); ++y)
    for (int x = std::max(x0, 0); x < std::min(x1, W); ++x)
    {
      const float cov = RrCover(x, y, float(x0), float(y0), float(x1), float(y1), r);
      if (cov > 0.f)
      {
        Rgb c;
        const float a = paint(x, y, c);
        Blend(px, x, y, c, a * cov);
      }
    }
}

// A `width`-pixel outline of a rounded rectangle.
template <typename Paint>
void RStroke(Pixels& px, int x0, int y0, int x1, int y1, float r, float width, Paint paint)
{
  for (int y = std::max(y0, 0); y < std::min(y1, H); ++y)
    for (int x = std::max(x0, 0); x < std::min(x1, W); ++x)
    {
      const float outer = RrCover(x, y, float(x0), float(y0), float(x1), float(y1), r);
      const float inner =
          RrCover(x, y, x0 + width, y0 + width, x1 - width, y1 - width, std::max(r - width, 0.f));
      const float cov = outer - inner;
      if (cov > 0.f)
      {
        Rgb c;
        const float a = paint(x, y, c);
        Blend(px, x, y, c, a * cov);
      }
    }
}

auto Solid(Rgb colour, float alpha)
{
  return [=](int, int, Rgb& c) {
    c = colour;
    return alpha;
  };
}

// ring > 0: only an outline that wide.
void Circle(Pixels& px, float cx, float cy, float r, Rgb c, float alpha, float ring = 0)
{
  for (int y = int(cy - r - 1); y <= int(cy + r + 1); ++y)
    for (int x = int(cx - r - 1); x <= int(cx + r + 1); ++x)
    {
      const float d = std::hypot(x + 0.5f - cx, y + 0.5f - cy);
      float cov = std::clamp(r - d + 0.5f, 0.f, 1.f);
      if (ring > 0)
        cov -= std::clamp(r - ring - d + 0.5f, 0.f, 1.f);
      Blend(px, x, y, c, alpha * cov);
    }
}

// --- text: stb_truetype, glyphs cached (the menu redraws the same few dozen on every cursor move) ---
struct Font
{
  stbtt_fontinfo info{};
  explicit Font(const unsigned char* data) { stbtt_InitFont(&info, data, stbtt_GetFontOffsetForIndex(data, 0)); }
  // fontdue's "size" is pixels per em, as here.
  float Scale(float size) const { return stbtt_ScaleForMappingEmToPixels(&info, size); }
};
struct Fonts
{
  Font bold{kExo2Bold};
  Font semi{kExo2SemiBold};
};
const Fonts& GetFonts()
{
  static const Fonts fonts;
  return fonts;
}

struct Glyph
{
  int x0 = 0, y0 = 0, w = 0, h = 0;  // bitmap box relative to the pen on the baseline, y down
  float advance = 0;
  std::vector<uint8_t> coverage;
};

const Glyph& GetGlyph(const Font& f, int cp, float size)
{
  static std::mutex lock;
  static std::map<std::tuple<const Font*, int, float>, std::unique_ptr<Glyph>> cache;
  std::lock_guard<std::mutex> guard(lock);
  auto& slot = cache[{&f, cp, size}];
  if (!slot)
  {
    slot = std::make_unique<Glyph>();
    const float s = f.Scale(size);
    int adv = 0, lsb = 0, x1 = 0, y1 = 0;
    stbtt_GetCodepointHMetrics(&f.info, cp, &adv, &lsb);
    slot->advance = adv * s;
    stbtt_GetCodepointBitmapBox(&f.info, cp, s, s, &slot->x0, &slot->y0, &x1, &y1);
    slot->w = std::max(0, x1 - slot->x0);
    slot->h = std::max(0, y1 - slot->y0);
    slot->coverage.resize(size_t(slot->w) * slot->h);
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
    int cp = c, n = 1;
    if (c >= 0xF0 && i + 3 < s.size() + 0)
      cp = (c & 7) << 18 | (s[i + 1] & 63) << 12 | (s[i + 2] & 63) << 6 | (s[i + 3] & 63), n = 4;
    else if (c >= 0xE0 && i + 2 < s.size())
      cp = (c & 15) << 12 | (s[i + 1] & 63) << 6 | (s[i + 2] & 63), n = 3;
    else if (c >= 0xC0 && i + 1 < s.size())
      cp = (c & 31) << 6 | (s[i + 1] & 63), n = 2;
    out.push_back(cp);
    i += n;
  }
  return out;
}

float Kern(const Font& f, float size, int a, int b)
{
  return stbtt_GetCodepointKernAdvance(&f.info, a, b) * f.Scale(size);
}

// Width in pixels of `s` at `size`, with `track` extra pixels between letters.
float Measure(const Font& f, float size, const std::string& s, float track = 0)
{
  float w = 0;
  int prev = -1;
  for (int cp : Codepoints(s))
  {
    if (prev >= 0)
      w += Kern(f, size, prev, cp) + track;
    w += GetGlyph(f, cp, size).advance;
    prev = cp;
  }
  return w;
}

// Draw `s` with its baseline at `base`; returns the width drawn.
float Text(Pixels& px, const Font& f, float size, float x, int base, const std::string& s, Rgb c, float track = 0)
{
  float pen = x;
  int prev = -1;
  for (int cp : Codepoints(s))
  {
    if (prev >= 0)
      pen += Kern(f, size, prev, cp) + track;
    const Glyph& g = GetGlyph(f, cp, size);
    const int gx = int(std::lround(pen)) + g.x0, gy = base + g.y0;
    for (int row = 0; row < g.h; ++row)
      for (int col = 0; col < g.w; ++col)
        if (const uint8_t cov = g.coverage[size_t(row) * g.w + col])
          Blend(px, gx + col, gy + row, c, cov / 255.f);
    pen += g.advance;
    prev = cp;
  }
  return pen - x;
}

// `s` cut with an ellipsis to fit `max` pixels.
std::string Fit(const Font& f, float size, const std::string& s, float max)
{
  if (Measure(f, size, s) <= max)
    return s;
  std::string cut = s;
  while (!cut.empty() && Measure(f, size, cut + "\xE2\x80\xA6") > max)
  {
    cut.pop_back();
    while (!cut.empty() && (static_cast<unsigned char>(cut.back()) & 0xC0) == 0x80)
      cut.pop_back();  // whole UTF-8 sequences only
    if (!cut.empty() && static_cast<unsigned char>(cut.back()) >= 0xC0)
      cut.pop_back();
  }
  return cut + "\xE2\x80\xA6";
}

void Logo(Pixels& px, int x0, int y0)
{
  for (int y = 0; y < kLogoSize; ++y)
    for (int x = 0; x < kLogoSize; ++x)
    {
      const uint32_t p = kLogo[y * kLogoSize + x];
      const float a = float(p >> 24) / 255.f;
      Blend(px, x0 + x, y0 + y, {float(p & 0xFF) / 255.f, float(p >> 8 & 0xFF) / 255.f, float(p >> 16 & 0xFF) / 255.f},
            a);
    }
}

// Void-to-surface gradient, soft cyan and violet glows, gradient edge.
void DrawPanel(Pixels& px, int y0, int y1)
{
  const float h = float(std::max(y1 - y0, 1));
  auto glow = [](int x, int y, float gx, float gy, float rad) {
    const float d = std::hypot(x - gx, y - gy) / rad;
    const float g = std::max(1.f - d, 0.f);
    return g * g;
  };
  RRect(px, 0, y0, W, y1, 26.f, [&](int x, int y, Rgb& c) {
    c = Lerp(kVoid, kSurface, (y - y0) / h);
    c = Lerp(c, kCyan, 0.16f * glow(x, y, 80.f, y0 + 40.f, 420.f));
    c = Lerp(c, kViolet, 0.14f * glow(x, y, W - 60.f, y1 - 30.f, 460.f));
    return 1.f;
  });
  RStroke(px, 0, y0, W, y1, 26.f, 2.f, [](int x, int, Rgb& c) {
    c = Lerp(kCyan, kViolet, float(x) / W);
    return 0.75f;
  });
}

// The panel, drawn once per height and copied after: drawing it is most of a redraw.
void Panel(Pixels& px, int h)
{
  static Pixels menu, hint;
  Pixels& bg = h == kHintH ? hint : menu;
  if (bg.empty())
  {
    bg.assign(size_t(W) * H, 0u);
    DrawPanel(bg, 0, h);
  }
  px = bg;
}

// A horizontal cyan-to-violet rule that fades out at its right end.
void Rule(Pixels& px, int x0, int x1, int y, float alpha)
{
  const float span = float(std::max(x1 - x0, 1));
  for (int x = x0; x < x1; ++x)
  {
    const float t = (x - x0) / span;
    const Rgb c = Lerp(kCyan, kViolet, t);
    Blend(px, x, y, c, alpha * (1 - t * t));
    Blend(px, x, y + 1, c, alpha * 0.35f * (1 - t * t));
  }
}

// A rounded pill holding `s`, right-aligned to `right`; returns its left edge.
float Chip(Pixels& px, float right, int mid, const std::string& s, Rgb c)
{
  const Font& f = GetFonts().semi;
  const float w = Measure(f, 17.f, s, 0.3f) + 22.f;
  const int x0 = int(right - w), x1 = int(right);
  RRect(px, x0, mid - 13, x1, mid + 13, 13.f, Solid(c, 0.14f));
  RStroke(px, x0, mid - 13, x1, mid + 13, 13.f, 1.2f, Solid(c, 0.55f));
  Text(px, f, 17.f, x0 + 11.f, mid + 6, s, c, 0.3f);
  return float(x0);
}

// An on/off switch whose right edge is at `right`.
void Toggle(Pixels& px, int right, int mid, bool on)
{
  const int x0 = right - 50, x1 = right;
  RRect(px, x0, mid - 12, x1, mid + 12, 12.f, Solid(on ? kCyan : kTrack, on ? 0.9f : 1.f));
  const float kx = on ? x1 - 12.f : x0 + 12.f;
  Circle(px, kx, float(mid), 9.f, on ? kWhite : kMuted, 1.f);
}

// A round button badge with a letter, for the footer legend; returns the x after it.
float Badge(Pixels& px, float x, int base, const std::string& key)
{
  const Font& f = GetFonts().bold;
  const float w = Measure(f, 14.f, key);
  const float r = std::max(w / 2 + 7.f, 11.f);
  const float cy = base - 5.f;
  if (key.size() > 1)
  {
    const int x0 = int(x), y0 = int(cy - 11), x1 = int(x + w + 16), y1 = int(cy + 11);
    RRect(px, x0, y0, x1, y1, 11.f, Solid(kCyan, 0.16f));
    RStroke(px, x0, y0, x1, y1, 11.f, 1.2f, Solid(kCyan, 0.8f));
    Text(px, f, 14.f, x + 8, base, key, kCyan);
    return x + w + 16;
  }
  Circle(px, x + r, cy, r, kCyan, 0.16f);
  Circle(px, x + r, cy, r, kCyan, 0.8f, 1.2f);
  Text(px, f, 14.f, x + r - w / 2, base, key, kCyan);
  return x + 2 * r;
}

void Header(Pixels& px, const std::string& title)
{
  const Fonts& f = GetFonts();
  Logo(px, kPad - 6, 8);
  const float tx = float(kPad + kLogoSize + 8);
  const float wx = Text(px, f.bold, 15.f, tx, 42, "HiVEMiND", kCyan, 3.5f);
  Text(px, f.semi, 15.f, tx + wx + 14, 42, "QUESTPAD  \xC2\xB7  CONTROLS & CHEATS", kMuted, 2.f);
  Text(px, f.bold, 38.f, tx, 90, Fit(f.bold, 38.f, title, (W - kPad) - tx), kWhite, 0.5f);
  Rule(px, kPad, W - kPad, kHeaderH, 0.9f);
}

void SelectionBar(Pixels& px, int y, bool capture)
{
  const Rgb c = capture ? kWarn : kCyan;
  RRect(px, kPad - 8, y + 2, W - kPad + 2, y + kRowH - 2, 9.f, [&](int x, int, Rgb& out) {
    out = c;
    return 0.20f * (1 - 0.6f * float(x - kPad) / float(W - 2 * kPad));
  });
  RStroke(px, kPad - 8, y + 2, W - kPad + 2, y + kRowH - 2, 9.f, 1.2f, Solid(c, 0.6f));
  RRect(px, kPad - 8, y + 6, kPad - 4, y + kRowH - 6, 2.f, Solid(c, 1.f));
}

void Scrollbar(Pixels& px, int total, int scroll)
{
  const int t0 = kRowsTop + 4, t1 = kRowsTop + kVisibleRows * kRowH - 4;
  const float len = float(t1 - t0);
  const float thumb = std::max(len * kVisibleRows / total, 24.f);
  const float top = t0 + (len - thumb) * scroll / float(total - kVisibleRows);
  const int x = W - 12;
  RRect(px, x, t0, x + 4, t1, 2.f, Solid(kTrack, 0.8f));
  RRect(px, x, int(top), x + 4, int(top + thumb), 2.f, [&](int, int y, Rgb& c) {
    c = Lerp(kCyan, kViolet, (y - t0) / len);
    return 1.f;
  });
}

void Footer(Pixels& px)
{
  const Font& f = GetFonts().semi;
  float x = float(kPad);
  const char* legend[][2] = {{"A", "rebind"}, {"X", "add 2nd"}, {"B", "default"}, {"MENU", "save & close"}};
  for (const auto& item : legend)
  {
    x = Badge(px, x, kFooterBase, item[0]) + 7;
    x += Text(px, f, 15.f, x, kFooterBase, item[1], kMuted, 0.3f) + 20;
  }
  Text(px, f, 15.f, x, kFooterBase, "Stick up/down to choose", kMuted, 0.3f);
}
}  // namespace

void Mapper::Render()
{
  const Fonts& f = GetFonts();
  Panel(m_pixels, H);
  Header(m_pixels, m_title);

  if (m_row < m_scroll)
    m_scroll = m_row;
  if (m_row >= m_scroll + kVisibleRows)
    m_scroll = m_row - kVisibleRows + 1;
  const bool capture = m_capture != Capture::kNone;
  const int n_set = SettingCount(), n_act = (int)m_actions.size(), total = RowCount();
  const float label_max = float(W / 2 + 40 - kPad);
  for (int r = m_scroll; r < std::min(total, m_scroll + kVisibleRows); ++r)
  {
    const int y = kRowsTop + (r - m_scroll) * kRowH;
    const int mid = y + kRowH / 2, base = mid + 7;
    const bool sel = r == m_row;
    // A faint line where one group of rows gives way to the next.
    if (r > m_scroll && ((r == n_set && n_set > 0) || r == n_set + n_act))
      for (int x = kPad + 8; x < W - kPad - 8; ++x)
        Blend(m_pixels, x, y, kMuted, 0.18f);
    if (sel)
      SelectionBar(m_pixels, y, capture);
    const Rgb label_c = sel ? kWhite : kText;
    const float lx = float(kPad + 6);
    if (r < n_set)
    {
      Text(m_pixels, f.semi, 20.f, lx, base, Fit(f.semi, 20.f, m_settings[r].label, label_max + 120), label_c, 0.2f);
      const bool on = m_setting_values[r];
      Toggle(m_pixels, kValueRight, mid, on);
      const std::string word = on ? "ON" : "OFF";
      const float w = Measure(f.bold, 13.f, word, 1.5f);
      Text(m_pixels, f.bold, 13.f, kValueRight - 62.f - w, base - 2, word, on ? kCyan : kMuted, 1.5f);
    }
    else if (r < n_set + n_act)
    {
      const int a = r - n_set;
      Text(m_pixels, f.semi, 20.f, lx, base, Fit(f.semi, 20.f, m_actions[a].label, label_max), label_c, 0.2f);
      const Binding& b = m_bindings[a];
      if (sel && capture)
      {
        const std::string ask =
            m_capture == Capture::kReplace ? "press new input\xE2\x80\xA6" : "press 2nd input\xE2\x80\xA6";
        Text(m_pixels, f.semi, 18.f, kValueRight - Measure(f.semi, 18.f, ask), base, ask, kWarn);
      }
      else
      {
        float right = float(kValueRight);
        if (b.inputs[1] != kNone)
          right = Chip(m_pixels, right, mid, InputLabel(b.inputs[1]), kViolet) - 8;
        Chip(m_pixels, right, mid, InputLabel(b.inputs[0]), kCyan);
      }
    }
    else
    {
      const bool reset = r == n_set + n_act;
      const Rgb c = reset ? kWarn : kCyan;
      Text(m_pixels, f.semi, 20.f, lx, base, reset ? "Reset all to defaults" : "Save and close", sel ? kWhite : c,
           0.4f);
    }
  }
  if (total > kVisibleRows)
    Scrollbar(m_pixels, total, m_scroll);

  Rule(m_pixels, kPad, W - kPad, kStatusBase - 24, 0.35f);
  const Rgb status_c = capture ? kWarn : kCyan;
  Circle(m_pixels, kPad + 5.f, kStatusBase - 6.f, 4.f, status_c, 1.f);
  Text(m_pixels, f.semi, 18.f, kPad + 18.f, kStatusBase, Fit(f.semi, 18.f, m_status, float(W - 2 * kPad - 20)),
       status_c, 0.2f);
  Footer(m_pixels);
}

void Mapper::RenderHint()
{
  const Fonts& f = GetFonts();
  Panel(m_pixels, kHintH);
  Logo(m_pixels, kPad - 6, (kHintH - kLogoSize) / 2 + 6);
  const float x = float(kPad + kLogoSize + 10);
  Text(m_pixels, f.bold, 14.f, x, 36, "HiVEMiND", kCyan, 3.5f);
  Text(m_pixels, f.bold, 28.f, x, 76, "Hold BOTH thumbsticks in for 1.5 s", kWhite, 0.3f);
  // Build the menu's panel now, while the game is starting, not on the first menu open.
  Pixels warm;
  Panel(warm, H);
  const char* what = m_settings.empty() ? "to change the controls" : "for controls, settings and cheats";
  Text(m_pixels, f.semi, 20.f, x, 110, what, kCyan, 0.3f);
}
}  // namespace questpad

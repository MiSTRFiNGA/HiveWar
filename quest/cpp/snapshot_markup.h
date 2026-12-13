// Snapshot markup: a quick click of both thumbsticks pauses the game and puts a photo of what you see on a
// floating panel, where Eric draws on it with the right controller to point things out to us. Save writes the
// marked photo and the raw shot to <files>/logs/markup/; Delete discards it. Either one resumes the game.
//
// C++ port of the Zelda 1 port's module (D:/Dev/QuestPorts/zelda-nes-vr/src/snapshot_markup, Eric 2026-12-13:
// "adopt zelda 1 screenshot modifier to all games"). Same controls, panel look, colours and file names, so the
// art pages' Playtest marks section reads every game the same way.
//
// Self-contained so any C++ port can copy it: no GL, no OpenXR, no game types. The port feeds Update() one
// Controls a frame (the ray's hit on the panel in panel pixels) and shows PanelRgba() when Dirty().
#pragma once

#include <array>
#include <cstdint>
#include <string>
#include <vector>

namespace markup
{
constexpr int kPanelW = 1280, kPanelH = 860;
constexpr float kBrushMin = 2.f, kBrushMax = 60.f, kZoomMax = 8.f;

// Ink colours, toolbar order: red, yellow, empire cyan, green, empire violet, white.
constexpr std::array<std::array<uint8_t, 3>, 6> kColours{{
    {0xff, 0x3b, 0x30}, {0xff, 0xd6, 0x0a}, {0x22, 0xd3, 0xee}, {0x34, 0xc7, 0x59}, {0xa7, 0x8b, 0xfa}, {0xff, 0xff, 0xff}}};

struct Rect
{
  float x, y, w, h;
  bool Contains(float px, float py) const { return px >= x && px < x + w && py >= y && py < y + h; }
};
constexpr Rect kViewport{24, 88, 1000, 748};  // where the photo shows
constexpr Rect kSave{1048, 640, 208, 84};
constexpr Rect kDelete{1048, 740, 208, 84};
Rect Swatch(int i);

// One frame of controller input, already in panel terms.
struct Controls
{
  bool has_hit = false;
  float hit[2] = {0, 0};      // where the aim ray meets the panel, panel pixels (top-left origin)
  float trigger = 0;          // drawing trigger, 0-1
  float left[2] = {0, 0};     // left stick, y up: up/down zooms (toward the ray), left/right pans
  float right[2] = {0, 0};    // right stick, y up: up/down sizes the brush
  bool pan_lock = false;      // left grip: left stick up/down pans instead of zooming
  bool undo = false;          // B
};

enum class Action { None, Saved, Deleted };

class Markup
{
public:
  // `photo`: w x h RGBA, top row first. Saved files: <folder>/<title> NNNN marked.png and ... raw.png.
  Markup(int w, int h, std::vector<uint8_t> photo, std::string folder, std::string title);

  Action Update(const Controls& c, float dt);
  bool Dirty() const { return dirty_; }
  // The panel picture (kPanelW x kPanelH RGBA, top row first, opaque); clears Dirty().
  const std::vector<uint8_t>& PanelRgba();
  std::vector<uint8_t> Marked() const;  // the photo with the ink on it, full size
  int StrokeCount() const { return int(strokes_.size()); }
  const std::string& SavedMarked() const { return saved_marked_; }
  const std::string& SavedRaw() const { return saved_raw_; }

  // For tests and the panel.
  int Width() const { return w_; }
  int Height() const { return h_; }
  float Zoom() const { return zoom_; }
  float Brush() const { return brush_; }
  int Colour() const { return colour_; }
  const float* Centre() const { return centre_; }
  void ToPhoto(float px, float py, float& qx, float& qy) const;
  const std::vector<uint8_t>& Ink() const { return ink_; }

private:
  struct Stroke
  {
    std::array<uint8_t, 3> colour;
    float radius;  // photo pixels
    std::vector<std::array<float, 2>> points;
  };
  float Fit() const;
  float Scale() const { return Fit() * zoom_; }
  void Steer(const Controls& c, float dt);
  void ClampCentre();
  Action Click(const Controls& c);
  void Paint(const Controls& c, bool down, bool pressed);
  void Repaint();
  Action Save();
  void Render();

  int w_, h_;
  std::vector<uint8_t> photo_, ink_, panel_;
  std::vector<Stroke> strokes_;
  bool drawing_ = false, trigger_was_ = false, undo_was_ = false, dirty_ = true;
  bool has_hover_ = false;
  float hover_[2] = {0, 0};
  int colour_ = 0;
  float brush_ = 8.f, zoom_ = 1.f;
  float centre_[2];
  std::string folder_, title_, saved_marked_, saved_raw_;
};

// Where the panel floats: upright, facing the head, `yaw` about +Y (OpenXR: -Z is forward at yaw 0).
struct PanelPose
{
  float pos[3] = {0, 0, -1.2f};
  float yaw = 0;
  float width = 1.1f;  // metres; the height follows kPanelH / kPanelW
  float Height() const { return width * kPanelH / kPanelW; }
  // 1.2 m ahead of the head, a little below eye level.
  static PanelPose Ahead(const float head[3], float head_yaw);
  // The panel pixel a ray (origin o, direction d) hits, and how far along d; false if it misses or points away.
  bool Hit(const float o[3], const float d[3], float& px, float& py, float& dist) const;
  // Orientation as a quaternion (x, y, z, w) for an OpenXR quad layer.
  void Quat(float q[4]) const;
};

// "<folder>/<title> NNNN marked.png" and "... raw.png", numbered after the raw shots already there.
void NextPaths(const std::string& folder, const std::string& title, std::string& marked, std::string& raw);
// Writes an RGBA PNG (zlib), creating the folder. Returns "" or an error.
std::string WritePng(const std::string& path, int w, int h, const std::vector<uint8_t>& rgba);
// Paints a round-ended line of `radius` photo pixels from a to b into RGBA `ink`.
void Stamp(std::vector<uint8_t>& ink, int w, int h, const float a[2], const float b[2], float radius,
           const std::array<uint8_t, 3>& c);
}  // namespace markup

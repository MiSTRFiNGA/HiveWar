// The 3D HiVE WAR corridor for the chase, tabletop and first-person views.
//
// quest_scene.js publishes two kinds of text messages through the WebView bridge:
//   world  (each level): the corridor's shape and the level's art (path floor, side walls, backdrop);
//   frame  (every game frame): the board window, the player the first-person view rides on, the floor
//          scroll, and every sprite in play (standees, optionally one frame of a sheet), flat ground
//          sprites (decals: the tanks), coloured dots (bullets, pickups), labels and health bars.
// Positions are a real straight lane: x across, y along it (the squad near the large-y end, the hive at small
// y), linear in the flat game's steady screen speeds. The floor and wall texture is linear along the lane and
// only its offset (the game's scroll) changes, at the speed the gates move, so they ride on it. Everything is
// in game pixels (height up), so one model matrix places the same scene before you, on a table or around you.
#pragma once
#include <GLES3/gl3.h>

#include <cstdint>
#include <functional>
#include <map>
#include <string>
#include <vector>

#include "xr_math.h"

namespace scene
{
struct Image
{
  int width = 0, height = 0;
  std::vector<uint8_t> rgba;  // straight alpha, top row first
};
// Loads a picture from the APK's game/assets (path like "chars/juno.png"). Runs on the GL thread.
using ImageLoader = std::function<bool(const std::string& path, Image& out)>;

struct Standee
{
  int tex = -1;
  float x = 0, y = 0, h = 0;  // feet at (x, y), height in game px
  bool left = false;          // faces -x (the art faces +x)
  bool self = false;          // the first-person viewer's own sprite
  float step = 0;             // walk-cycle phase (radians): bob, squash and sway as in the flat game
  bool flash = false;         // just hit: drawn lighter
  float u0 = 0, u1 = 1;       // the visible part of the picture (one frame of a sheet, trimmed): texture u
  float v0 = 0, v1 = 1;       // ... and texture v; h is the height of that part
  uint32_t ring = 0;          // 0xAABBGGRR glow ring on the floor under it (0 = none)
};
struct Label  // text facing the viewer, its bottom z px above (x, y), size px tall
{
  uint32_t rgba = 0xFFFFFFFF;
  float x = 0, y = 0, z = 0, size = 40;
  std::string text;
};
struct Bar  // a health bar facing the viewer, w px wide, centred z px above (x, y)
{
  uint32_t rgba = 0xFFFFFFFF;
  float x = 0, y = 0, z = 0, w = 100, fill = 1;
};

// A HiVE WAR gate: a glowing barrier across part of the lane with its value (+5, x2, -3, WPN+1) on the face.
struct Gate
{
  float x0 = 0, x1 = 0, y = 0, h = 0;
  int look = 0;  // 0 good (cyan), 1 bad (red), 2 spent (grey)
  std::string label;
};
// A shot in flight. kind: 0 hose, 1 soda rocket, 2 razor frisbee, 3 leaf blower, 4 HOA citation.
struct Shot
{
  int kind = 0;
  float x = 0, y = 0, vx = 0, vy = 0;
  bool mine = false;  // fired by the player first person rides on
};
// Something that happened since the last frame (quest_scene.js wraps the game's own functions).
struct Event
{
  enum Kind { kMuzzle, kBoom, kKill, kHit } kind = kHit;
  float x = 0, y = 0;
  float a = 0, b = 0, c = 0;  // muzzle: angle; hit: push direction x, y and damage
  int sub = 0;                // muzzle: weapon kind (as Shot); kill: 0 goo 1 acid 2 psychic 3 cyber 4 boss
  bool mine = false;          // muzzle: fired by the player first person rides on
};
struct Decal
{
  int tex = -1;
  float x = 0, y = 0, w = 0, h = 0, angle = 0;  // centre, size, turn (radians, game screen convention)
};
struct Dot
{
  uint8_t r = 255, g = 255, b = 255;
  float x = 0, y = 0, z = 0, size = 4;  // z = height above the ground
};
struct Frame
{
  bool valid = false;
  float cam_x = 0, cam_y = 0, view_w = 960, view_h = 600;  // the flat game's visible window, game px
  int state = 0;
  bool has_player = false;
  float player_x = 0, player_y = 0;
  float scroll = 0;            // the floor's scroll in tiles (the flat game's vAt offset)
  int weapon = 0;              // the viewer's weapon (Shot kinds)
  bool firing = false;
  bool has_mower = false;      // the boss: position, heading and phase (0 stalk, 1 wind-up, 2 charge)
  float mower_x = 0, mower_y = 0, mower_angle = 0;
  int mower_phase = 0;
  std::vector<Standee> standees;
  std::vector<Decal> decals;
  std::vector<Gate> gates;
  std::vector<Dot> dots;
  std::vector<Shot> shots;
  std::vector<Event> events;
  std::vector<Label> labels;
  std::vector<Bar> bars;
};

// A point light in game px (y = height); radius in px; colour linear.
struct Light
{
  float x = 0, y = 0, z = 0, radius = 100;
  float r = 1, g = 1, b = 1;
};
constexpr int kMaxLights = 12;
// Heights (game px) of the world features effects and lights hang off.
constexpr float kChimneyTopPx = 74, kLampHeadPx = 62, kTorchPx = 30;
// The moon is up and to the north-west of the map: shadows fall this far (px per px of height) toward +x, +y.
constexpr float kShadowX = 0.34f, kShadowY = 0.24f;
int ShotKind(const std::string& name);

struct DrawParams
{
  xm::Mat model = xm::Identity();      // game px -> stage metres
  float clip[4] = {-1e9f, -1e9f, 1e9f, 1e9f};  // x0, y0, x1, y1 in game px; outside is not drawn
  XrVector3f eye{0, 100, 0};           // the viewer's head in game px space (cutouts turn to face it)
  float fog = 0;                       // per metre
  bool hide_self = false;              // first person: do not draw the viewer's own sprite
  bool board_base = false;             // tabletop: draw the board's slab under the clip rectangle
  float wall_scale = 1;                // chase, tabletop: lower corridor walls so you can see in
  float lean = 0;                      // how far cutouts tip back to face a viewer above them (0 upright, 1 fully)
  const Light* lights = nullptr;       // at most kMaxLights, nearest first
  int light_count = 0;
};

class Scene3D
{
public:
  bool Init(ImageLoader loader);
  void SetWorld(const std::string& text);    // world message
  Frame ParseFrame(const std::string& text);  // frame message (textures are loaded here, GL thread)
  bool HasWorld() const { return m_world_ready; }
  float LaneMidX() const { return (m_corridor.x0 + m_corridor.x1) / 2; }
  // World features the effects and lights hang off (game px).
  const std::vector<std::pair<float, float>>& Lamps() const { return m_lamps; }
  const std::vector<std::pair<float, float>>& Crypts() const { return m_crypts; }
  std::vector<std::pair<float, float>> Chimneys() const;
  uint64_t WorldVersion() const { return m_world_version; }
  // Once per frame: builds and uploads what is in play. Cutouts face the head, not each eye, so both eyes share it.
  void Prepare(const Frame& frame, const DrawParams& p);
  void Draw(const xm::Mat& view_proj, const DrawParams& p);  // once per eye, with Prepare's params
  // Grab handles: the logo picture standing at each point (stage metres), `height` metres tall, facing the head.
  void DrawMarkers(const xm::Mat& view_proj, const XrVector3f* at, int count, XrVector3f head, float height);

  struct Vertex  // public so the file's helpers can build them
  {
    float x, y, z, u, v;
    uint8_t r, g, b, a;
    uint8_t emit = 0, flash = 0, lift = 0, soft = 0;  // glow, hit flash, opened dark tones, blended (no cut-out)
  };

private:
  struct Texture
  {
    GLuint id = 0;
    int width = 1, height = 1;
  };
  struct Range
  {
    int tex;
    GLint first;
    GLsizei count;
  };
  using Batches = std::map<int, std::vector<Vertex>>;
  enum Pass { kBase, kCorridor, kOpaque, kLand, kSoft, kBars, kText, kPassCount };
  struct PassBuffer
  {
    GLuint vbo = 0;
    std::vector<Range> ranges;
  };
  PassBuffer m_passes[kPassCount];
  void DrawPass(Pass pass);

  int TextureFor(const std::string& path);
  GLuint Upload(const Image& img, bool repeat);
  void BuildWorld();
  void Quad(Batches& b, int tex, const Vertex& a, const Vertex& c, const Vertex& d, const Vertex& e);
  void Box(Batches& b, int top_tex, int side_tex, float x0, float y0, float x1, float y1, float h, uint32_t top_rgba,
           uint32_t side_rgba, float uv_period, float base = 0, uint8_t emit = 0);
  void Shadow(Batches& soft, int tex, float x0, float y0, float x1, float y1, float alpha);
  void Cross(Batches& b, int tex, float x, float y, float h);
  void DrawBatches(GLuint vbo, const std::vector<Range>& ranges);
  void Upload(GLuint vbo, const Batches& b, std::vector<Range>& ranges);
  void BuildStandees(const Frame& frame, const DrawParams& p, Batches& opaque, Batches& soft);
  void BuildCorridor(float scroll, const DrawParams& p, Batches& b);
  void BuildLand(float scroll, Batches& b);
  void BuildGate(const Gate& g, Batches& opaque, Batches& soft);
  void BuildTank(const Decal& d, Batches& opaque, Batches& soft);
  void BuildDot(const Dot& d, const DrawParams& p, Batches& opaque, Batches& soft);
  void BuildBar(const Bar& b, const DrawParams& p, Batches& soft);
  void BuildText(const Label& l, const DrawParams& p, Batches& soft);
  void Glow(Batches& soft, int tex, float x, float y, float hw, float hh, uint32_t rgba);
  void MeasureFont(const Image& img);
  float FarY() const;

  ImageLoader m_loader;
  std::map<std::string, int> m_by_path;
  std::vector<Texture> m_textures;
  int m_white = -1, m_dot = -1, m_soft = -1, m_soft_rect = -1, m_ring = -1;
  float m_glyph_l[96] = {}, m_glyph_r[96] = {};  // each "@font" glyph's ink, left and right, as a fraction of its cell
  GLuint m_program = 0, m_vao = 0, m_static_vbo = 0, m_static_soft_vbo = 0, m_dynamic_vbo = 0;
  GLint m_u_mvp = -1, m_u_clip = -1, m_u_fog = -1, m_u_tex = -1, m_u_lights = -1,
        m_u_light_colors = -1, m_u_light_count = -1;
  std::vector<Range> m_static, m_static_soft;
  uint64_t m_world_version = 0;
  bool m_world_ready = false, m_world_dirty = false;
  struct Corridor
  {
    float x0 = 0, x1 = 540;          // the lane's edges
    float near_y = 930;              // depth 1: the squad's feet
    float tile_len = 70;             // one floor tile along the lane, px
    float behind = 400;              // floor past the squad's feet, px
    float wall_h = 300;              // side wall height
    float tiles_across = 4, wall_units = 14, density = 13;  // as drawPerspectiveRoad: 4 tiles across, S = 13
    std::string path, side_l, side_r, backdrop;
  } m_corridor;
  std::vector<std::pair<float, float>> m_crypts, m_lamps;  // crypts stay empty (effects.cpp reads them)
};
}  // namespace scene

// View modes for HiVE WAR VR, following the Quest port standard (TMNT, Zelda NES VR):
//   Flat         the game page on a big world-locked screen;
//   Tabletop     the 3D cul-de-sac on a board on a table in front of you (the game camera's window of the map);
//   FirstPerson  the 3D cul-de-sac around you at full size, riding on player 1.
// In both 3D views the game's own radar and your HUD box ride on your left hand; the whole game screen comes
// back low in front only between rounds (title, cleared, game over, paused).
// Right thumbstick click cycles the modes. The handles at the corners of the flat screen or the board move it
// (grip one) or turn and scale it (grip two).
// Mode and placement are saved in the files dir.
#pragma once
#include <openxr/openxr.h>

#include <array>
#include <string>

#include "xr_math.h"

namespace views
{
enum class Mode { Flat = 0, Tabletop = 1, FirstPerson = 2 };
const char* Name(Mode m);

struct Hands
{
  XrVector3f pos[2]{};
  XrQuaternionf rot[2]{{0, 0, 0, 1}, {0, 0, 0, 1}};
  bool valid[2]{};
  float grip[2]{};
};

struct QuadPlacement
{
  XrPosef pose{{0, 0, 0, 1}, {0, 0, 0}};
  float width = 1;  // metres; height follows the screen's aspect
};

struct HandPanels  // crops of the game screen on the left hand: the radar, and player 1's HUD box beyond it
{
  QuadPlacement radar, hud;
};

class Views
{
public:
  static constexpr float kScreenAspect = 1920.f / 1080.f;  // the WebView's height / width
  static constexpr float kHudPanelAspect = 74.f / 240.f;    // the HUD box crop's height / width
  static constexpr float kRadarPanelAspect = 111.f / 144.f; // the radar crop's height / width
  static constexpr float kEyeM = 1.6f;  // first person: the ground is this far below the LOCAL origin (head at start)

  void Load(const std::string& files_dir);
  Mode mode() const { return m_mode; }
  void Cycle();
  // Grabbing handles; call every focused frame with the current window (tabletop) and head pose.
  void Grab(const Hands& hands, const std::array<XrVector3f, 4>& handles);
  void ReleaseGrab();
  // The left hand's grip pose, for the hand panels (kept where it was while the hand is not tracked).
  void TrackHand(const Hands& hands);
  HandPanels Panels() const;
  bool Grabbing() const { return m_grabbed[0] || m_grabbed[1]; }

  // First person: turn (right stick x, -1..1) and the floating HUD following the head.
  void Turn(float stick_x, float dt);
  void FollowHead(float head_yaw, float dt);

  // Game px -> stage metres.
  xm::Mat BoardModel(float cam_x, float cam_y, float view_w, float view_h) const;
  xm::Mat FirstPersonModel(float player_x, float player_y) const;
  // The four handle positions (stage metres): flat screen corners pushed outward, or the board corners.
  std::array<XrVector3f, 4> FlatHandles() const;
  std::array<XrVector3f, 4> BoardHandles(float cam_x, float cam_y, float view_w, float view_h) const;
  // Where the game screen quad goes in the current mode.
  QuadPlacement Screen(XrVector3f head, float view_w, float view_h) const;

  // Stick (x right, y up, -1..1) -> game direction (x right, y down the map) for the current mode, so "up"
  // means away from you along where you look (first person) or across the board from where you stand.
  void StickToGame(float sx, float sy, float head_yaw, float& gx, float& gy) const;
  // A stage-space direction (first person aiming) -> game direction.
  void StageDirToGame(float dx, float dz, float& gx, float& gy) const;

private:
  void Save() const;
  float WorldYaw() const;
  void GrabPlacement(const Hands& hands, const std::array<XrVector3f, 4>& handles, XrVector3f& pos, float& yaw,
                     float& scale);

  std::string m_files;
  Mode m_mode = Mode::Flat;
  XrVector3f m_flat_pos{0, -0.1f, -2.7f};
  float m_flat_yaw = 0, m_flat_scale = 1;
  XrVector3f m_board_pos{0, -0.55f, -0.75f};
  float m_board_yaw = 0, m_board_scale = 1;
  float m_fp_yaw = 0, m_hud_yaw = 0, m_turn_rate = 0;
  XrPosef m_hand{{0, 0, 0, 1}, {0, -0.35f, -0.45f}};
  // grabbing
  bool m_grabbed[2]{}, m_both = false, m_grip_was[2]{};
  int m_corner[2]{-1, -1};
  XrVector3f m_last_hand[2]{}, m_grab_mid{}, m_grab_pos{};
  float m_grab_dist = 1, m_grab_angle = 0, m_grab_scale = 1, m_grab_yaw = 0;
};
}  // namespace views

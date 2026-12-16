// How each 3D view frames the scene: shared by the headset app (hive_xr.cpp) and the desktop preview
// (quest/tools/preview.cpp), so the preview shows what the headset shows.
#pragma once
#include "scene3d.h"
#include "views.h"

namespace views
{
struct Setup
{
  scene::DrawParams params;
  bool draw = false;               // a 3D picture is on
  float focus_x = 0, focus_y = 0;  // where lights and effects gather (game px)
};

constexpr int kStatePlay = 1;   // Frame::state while a round is on
constexpr float kSquadY = 672;  // the squad's front row in the lane (quest_scene.js laneY(playerY()))

// cam_x, cam_y: the board window's eased corner; px, py: the eased viewer; lane_mid_x: the lane's centre line.
inline Setup SceneSetup(const Views& v, const scene::Frame& f, float cam_x, float cam_y, float px, float py,
                        float lane_mid_x)
{
  Setup s;
  s.focus_x = px;
  s.focus_y = py;
  switch (v.mode())
  {
  case Mode::Flat: break;
  case Mode::Tabletop:
    if (!f.valid)
      break;
    s.params.model = v.BoardModel(cam_x, cam_y, f.view_w, f.view_h);
    s.params.clip[0] = cam_x;
    s.params.clip[1] = cam_y;
    s.params.clip[2] = cam_x + f.view_w;
    s.params.clip[3] = cam_y + f.view_h;
    s.params.board_base = true;
    s.params.wall_scale = 0.2f;
    s.params.lean = 0.6f;
    s.focus_x = cam_x + f.view_w / 2;
    s.focus_y = cam_y + f.view_h / 2;
    s.draw = true;
    break;
  case Mode::FirstPerson:
    s.params.model = v.FirstPersonModel(px, py);
    s.params.fog = 0.012f;
    s.params.hide_self = true;
    s.draw = true;
    break;
  case Mode::Chase:  // between rounds the big game screen hangs there instead
    s.params.model = Views::ChaseModel(lane_mid_x, kSquadY);
    s.params.wall_scale = 0.3f;
    s.params.lean = 0.75f;
    s.focus_y = kSquadY - 260;
    s.draw = f.valid && f.state == kStatePlay;
    break;
  }
  return s;
}
}  // namespace views

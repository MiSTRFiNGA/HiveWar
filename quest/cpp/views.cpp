#include "views.h"

#include <android/log.h>

#include <algorithm>
#include <cmath>
#include <cstdio>
#include <fstream>

#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, "HiveWarVR", __VA_ARGS__)

namespace views
{
namespace
{
#ifdef HIVE_CITY
constexpr float kScreenWidthM = 3.6f;      // a wide cinema screen
#else
constexpr float kScreenWidthM = 1.4f;      // flat screen at scale 1 (portrait game)
#endif
constexpr float kBoardWidthM = 0.5f;       // the table board shows the game window (lane plus walls) this wide at scale 1
// Chase: the squad stands this far below and ahead of your head, on a ramp that tips up toward the hive.
constexpr float kChaseDropM = 1.15f, kChaseAheadM = 1.9f, kChaseRamp = 0.38f, kChaseMetresPerPx = 0.00315f;
// "2": the chase view became the default (2026-12), so a mode saved before it existed does not hide it.
constexpr const char* kModeFile = "/view_mode2";
constexpr float kBoardHandleOutM = 0.05f;
constexpr float kTurnEase = 9.0f;          // 1/s: how fast turning reaches the stick's rate (no jolt)
constexpr float kFpMetresPerPx = 0.031f;   // first person: a 58 px trooper is ~1.8 m
constexpr float kTurnRate = 2.0f;          // rad/s at full stick (smooth turning, never snap)
constexpr float kHudDistM = 0.95f, kHudDropM = 0.55f, kHudWidthM = 0.78f, kHudPitch = -0.5f;
constexpr float kHandleReachM = 0.18f;
constexpr float kFlatHandleOutM = 0.09f;

XrVector3f Offset(XrVector3f base, float yaw, float x, float y, float z)
{
  const float c = std::cos(yaw), s = std::sin(yaw);
  return {base.x + c * x + s * z, base.y + y, base.z - s * x + c * z};
}
}  // namespace

const char* Name(Mode m)
{
  switch (m)
  {
  case Mode::Flat: return "flat";
  case Mode::Tabletop: return "tabletop";
  case Mode::FirstPerson: return "first person";
  case Mode::Chase: return "chase";
  }
  return "?";
}

void Views::Load(const std::string& files_dir)
{
  m_files = files_dir;
  std::ifstream mode(m_files + kModeFile);
  int m = 0;
  if (mode >> m && m >= 0 && m <= 3)
    m_mode = Mode(m);
  std::ifstream in(m_files + "/view_placement");
  std::string key;
  float x, y, z, yaw, scale;
  while (in >> key >> x >> y >> z >> yaw >> scale)
  {
    const bool sane = std::fabs(x) + std::fabs(y) + std::fabs(z) < 20 && scale >= 0.2f && scale <= 4 && std::isfinite(yaw);
    if (!sane)
      continue;
    if (key == "flat")
    {
      m_flat_pos = {x, y, z}; m_flat_yaw = yaw; m_flat_scale = scale;
    }
    else if (key == "board")
    {
      m_board_pos = {x, y, z}; m_board_yaw = yaw; m_board_scale = scale;
    }
  }
  LOGI("view: %s", Name(m_mode));
}

void Views::Save() const
{
  {
    std::ofstream mode(m_files + kModeFile);
    mode << int(m_mode) << '\n';
  }
  const std::string tmp = m_files + "/view_placement.tmp";
  {
    std::ofstream out(tmp);
    out << "flat " << m_flat_pos.x << ' ' << m_flat_pos.y << ' ' << m_flat_pos.z << ' ' << m_flat_yaw << ' '
        << m_flat_scale << "\nboard " << m_board_pos.x << ' ' << m_board_pos.y << ' ' << m_board_pos.z << ' '
        << m_board_yaw << ' ' << m_board_scale << '\n';
    if (!out)
    {
      LOGI("view: placement save failed");
      return;
    }
  }
  std::rename(tmp.c_str(), (m_files + "/view_placement").c_str());
}

void Views::Cycle()
{
  ReleaseGrab();
  switch (m_mode)
  {
  case Mode::Chase: m_mode = Mode::Tabletop; break;
  case Mode::Tabletop: m_mode = Mode::FirstPerson; break;
  case Mode::FirstPerson: m_mode = Mode::Flat; break;
  case Mode::Flat: m_mode = Mode::Chase; break;
  }
  m_hud_yaw = NAN;  // first person: the HUD settles where you look
  Save();
  LOGI("view: %s", Name(m_mode));
}

void Views::ReleaseGrab()
{
  if (Grabbing())
    Save();
  m_grabbed[0] = m_grabbed[1] = m_both = false;
  m_corner[0] = m_corner[1] = -1;
}

void Views::Grab(const Hands& h, const std::array<XrVector3f, 4>& handles)
{
  if (m_mode == Mode::Flat || m_mode == Mode::Chase)
    GrabPlacement(h, handles, m_flat_pos, m_flat_yaw, m_flat_scale);
  else if (m_mode == Mode::Tabletop)
    GrabPlacement(h, handles, m_board_pos, m_board_yaw, m_board_scale);
}

// Grip a handle to move the screen or board; grip two to turn and scale it.
void Views::GrabPlacement(const Hands& h, const std::array<XrVector3f, 4>& handles, XrVector3f& pos, float& yaw,
                          float& scale)
{
  bool down[2]{};
  for (int i = 0; i < 2; ++i)
  {
    const bool pressed = h.grip[i] > 0.7f;
    down[i] = h.valid[i] && h.grip[i] > (m_grabbed[i] ? 0.3f : 0.7f);
    if (!m_grabbed[i])
    {
      // A new grab needs a fresh squeeze near a handle the other hand is not holding.
      down[i] = down[i] && pressed && !m_grip_was[i];
      int nearest = -1;
      float best = kHandleReachM;
      for (int c = 0; c < 4; ++c)
      {
        const float d = xm::Distance(h.pos[i], handles[c]);
        if (d < best && !(m_grabbed[1 - i] && m_corner[1 - i] == c))
        {
          best = d;
          nearest = c;
        }
      }
      m_corner[i] = down[i] ? nearest : -1;
      down[i] = down[i] && nearest >= 0;
    }
    m_grip_was[i] = pressed;
  }
  if ((m_grabbed[0] && !down[0]) || (m_grabbed[1] && !down[1]))
    Save();
  const bool both = down[0] && down[1];
  if (both)
  {
    const XrVector3f mid = xm::Mid(h.pos[0], h.pos[1]);
    const float d = xm::Distance(h.pos[0], h.pos[1]);
    const float angle = std::atan2(h.pos[1].z - h.pos[0].z, h.pos[1].x - h.pos[0].x);
    if (!m_both)
    {
      m_grab_mid = mid; m_grab_dist = std::max(d, 0.05f); m_grab_angle = angle;
      m_grab_scale = scale; m_grab_yaw = yaw; m_grab_pos = pos;
    }
    else
    {
      scale = std::clamp(m_grab_scale * d / m_grab_dist, 0.2f, 4.f);
      const float turn = std::remainder(m_grab_angle - angle, xm::kTau);
      yaw = m_grab_yaw + turn;
      const float dx = m_grab_pos.x - m_grab_mid.x, dz = m_grab_pos.z - m_grab_mid.z;
      const float c = std::cos(turn), s = std::sin(turn), k = scale / m_grab_scale;
      pos = {mid.x + k * (c * dx + s * dz), mid.y + k * (m_grab_pos.y - m_grab_mid.y), mid.z + k * (-s * dx + c * dz)};
    }
  }
  else if (!m_both)
  {
    for (int i = 0; i < 2; ++i)
      if (down[i] && m_grabbed[i])
      {
        pos.x += h.pos[i].x - m_last_hand[i].x;
        pos.y += h.pos[i].y - m_last_hand[i].y;
        pos.z += h.pos[i].z - m_last_hand[i].z;
      }
  }
  m_both = both;
  for (int i = 0; i < 2; ++i)
  {
    m_grabbed[i] = down[i];
    if (!down[i])
      m_corner[i] = -1;
    m_last_hand[i] = h.pos[i];
  }
}

// Smooth turning (never snap): a gentle curve on the stick, and the rate eases in and out.
void Views::Turn(float stick_x, float dt)
{
  const float a = std::fabs(stick_x);
  const float target = a < 0.2f ? 0.f : std::copysign(std::pow((a - 0.2f) / 0.8f, 1.6f) * kTurnRate, stick_x);
  m_turn_rate += (target - m_turn_rate) * std::min(1.f, dt * kTurnEase);
  m_fp_yaw = std::remainder(m_fp_yaw + m_turn_rate * dt, xm::kTau);
}

void Views::FollowHead(float head_yaw, float dt)
{
  if (std::isnan(m_hud_yaw))
  {
    m_hud_yaw = head_yaw;
    return;
  }
  const float diff = std::remainder(head_yaw - m_hud_yaw, xm::kTau);
  if (std::fabs(diff) > 0.55f)  // glance freely; turn away and the HUD comes along
    m_hud_yaw += diff * std::min(1.f, dt * 3);
}

xm::Mat Views::BoardModel(float cam_x, float cam_y, float view_w, float view_h) const
{
  const float s = kBoardWidthM * m_board_scale / std::max(1.f, view_w);
  const xm::Mat local = xm::Mul(xm::Scale(s), xm::Translate(-(cam_x + view_w / 2), 0, -(cam_y + view_h / 2)));
  const xm::Mat place = xm::Mul(xm::Translate(m_board_pos.x, m_board_pos.y, m_board_pos.z), xm::RotateY(m_board_yaw));
  return xm::Mul(place, local);
}

xm::Mat Views::FirstPersonModel(float px, float py) const
{
  return xm::Mul(xm::Translate(0, -kEyeM, 0),
                 xm::Mul(xm::RotateY(m_fp_yaw), xm::Mul(xm::Scale(kFpMetresPerPx), xm::Translate(-px, 0, -py))));
}

xm::Mat Views::ChaseModel(float lane_mid_x, float squad_y)
{
  return xm::Mul(xm::Mul(xm::Translate(0, -kChaseDropM, -kChaseAheadM), xm::RotateX(kChaseRamp)),
                 xm::Mul(xm::Scale(kChaseMetresPerPx), xm::Translate(-lane_mid_x, 0, -squad_y)));
}

std::array<XrVector3f, 4> Views::FlatHandles() const
{
  const float hw = kScreenWidthM * m_flat_scale / 2 + kFlatHandleOutM;
  const float hh = kScreenWidthM * m_flat_scale * kScreenAspect / 2 + kFlatHandleOutM;
  std::array<XrVector3f, 4> out{};
  for (int i = 0; i < 4; ++i)
    out[i] = Offset(m_flat_pos, m_flat_yaw, (i & 1) ? hw : -hw, (i & 2) ? hh : -hh, 0.02f);
  return out;
}

std::array<XrVector3f, 4> Views::BoardHandles(float cam_x, float cam_y, float view_w, float view_h) const
{
  const xm::Mat m = BoardModel(cam_x, cam_y, view_w, view_h);
  std::array<XrVector3f, 4> out{};
  const float out_px = kBoardHandleOutM / std::max(1e-4f, std::hypot(m[0], m[1], m[2]));  // metres -> game px
  for (int i = 0; i < 4; ++i)
    out[i] = xm::Apply(m, cam_x + ((i & 1) ? view_w + out_px : -out_px), 0, cam_y + ((i & 2) ? view_h + out_px : -out_px));
  return out;
}

QuadPlacement Views::Screen(XrVector3f head, float view_w, float view_h) const
{
  QuadPlacement q;
  switch (m_mode)
  {
  case Mode::Flat:
  case Mode::Chase:  // between rounds
    q.pose = {xm::YawPitch(m_flat_yaw, 0), m_flat_pos};
    q.width = kScreenWidthM * m_flat_scale;
    break;
  case Mode::Tabletop:  // only shown between rounds (title, cleared, game over, paused): low and in front
  case Mode::FirstPerson:
  {
    const float yaw = std::isnan(m_hud_yaw) ? 0 : m_hud_yaw;
    q.width = kHudWidthM;
    q.pose = {xm::YawPitch(yaw, kHudPitch),
              {head.x - std::sin(yaw) * kHudDistM, head.y - kHudDropM, head.z - std::cos(yaw) * kHudDistM}};
    break;
  }
  }
  return q;
}

float Views::WorldYaw() const
{
  return m_mode == Mode::Tabletop ? m_board_yaw : (m_mode == Mode::FirstPerson ? m_fp_yaw : 0.f);
}

void Views::StickToGame(float sx, float sy, float head_yaw, float& gx, float& gy) const
{
  if (m_mode == Mode::Flat || m_mode == Mode::Chase)
  {
    gx = sx;
    gy = -sy;
    return;
  }
  const float c = std::cos(head_yaw), s = std::sin(head_yaw);
  StageDirToGame(sx * c - sy * s, -sx * s - sy * c, gx, gy);
}

void Views::StageDirToGame(float dx, float dz, float& gx, float& gy) const
{
  const float w = WorldYaw(), c = std::cos(w), s = std::sin(w);
  gx = c * dx - s * dz;
  gy = s * dx + c * dz;
  const float len = std::hypot(gx, gy);
  if (len > 1)
  {
    gx /= len;
    gy /= len;
  }
}
}  // namespace views

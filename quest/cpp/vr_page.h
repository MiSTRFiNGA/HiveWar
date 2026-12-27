// The city round in VR: the page draws the street once for each eye, side by side, for a head position we sent it a few frames earlier.
// The picture carries the number of that position as black and white squares in its corner, so each headset frame can turn it by
// exactly how far the head has moved since. Looking around therefore stays smooth even when the page draws slower than the headset.
#pragma once
#include <GLES3/gl3.h>
#include <openxr/openxr.h>

#include <array>
#include <string>

#include "xr_math.h"

namespace vr_page
{
constexpr int kKept = 64;           // head positions remembered; 6 bits in the picture's corner (city/main.js MARK)
constexpr float kMargin = 1.08f;    // the page draws this much wider than the eye sees, for turning into

struct Tangents { float left = -1, right = 1, up = 1, down = -1; };
Tangents Wider(const XrFovf& fov);

class Page
{
public:
  bool Init();                      // needs the GL context; false = no VR, the page stays on the flat screen
  bool Ready() const { return m_program != 0; }
  GLuint Texture() const { return m_texture; }  // the page draws into this (SurfaceTexture)
  // Where the player sits: eyes are sent relative to this, facing the game screen. Frozen while a round runs in VR.
  void Sit(XrVector3f head, XrVector3f screen);
  // Remembers these eyes and returns them for the page: [id, left eye's 11 numbers, right eye's 11 numbers].
  // taken: the last number the page picked up. Only numbers it never saw are written over, so a slow page keeps a true position.
  std::string Send(const XrView* views, int taken);
  int LastSent() const { return m_sent; }
  // Fills the bound eye buffer with the page's picture turned to where the eye looks now. transform: SurfaceTexture's matrix.
  void Draw(int eye, const XrView& now, const float* transform) const;

private:
  struct Shot { XrQuaternionf turn[2]{{0, 0, 0, 1}, {0, 0, 0, 1}}; Tangents edge[2]; };
  std::array<Shot, kKept> m_shots;
  int m_sent = 0;
  XrVector3f m_seat{};
  float m_facing = 0;
  GLuint m_program = 0, m_texture = 0, m_vao = 0;
  GLint m_u_turns = -1, m_u_edges = -1, m_u_now = -1, m_u_view = -1, m_u_eye = -1, m_u_transform = -1;
};
}  // namespace vr_page

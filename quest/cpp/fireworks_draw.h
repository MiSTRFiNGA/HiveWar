// Draws the fireworks (fireworks.h) into the eyes as light only: it adds to what is behind it and never darkens it.
// While they fly, the game screen lies UNDER the eye pictures (hive_xr.cpp turns the layers around), so Window first cuts
// a see-through hole where the screen is; the sparks then fly in front of it.
#pragma once
#include <GLES3/gl3.h>

#include <vector>

#include "fireworks.h"
#include "views.h"
#include "xr_math.h"

namespace fireworks
{
class Renderer
{
public:
  bool Init();
  void Window(const xm::Mat& view_proj, const views::QuadPlacement& screen) const;
  void Draw(const xm::Mat& view_proj, const std::vector<Sprite>& sprites, V3 head);

private:
  GLuint m_program = 0, m_hole = 0, m_vao = 0, m_corners = 0, m_instances = 0;
  GLint m_mvp = -1, m_eye = -1, m_hole_mvp = -1;
};
}  // namespace fireworks

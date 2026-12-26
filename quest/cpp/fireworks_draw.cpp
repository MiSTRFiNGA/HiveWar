#include "fireworks_draw.h"

#include <android/log.h>

namespace fireworks
{
namespace
{
static_assert(sizeof(Sprite) == 11 * sizeof(float), "Sprite goes to the GPU as it is");

const char* kVertex = R"(#version 300 es
uniform mat4 uMVP;
uniform vec3 uEye;
layout(location = 0) in vec2 aCorner;   // x: -1..1 across, y: 0..1 along
layout(location = 1) in vec3 iHead;
layout(location = 2) in vec3 iTail;
layout(location = 3) in float iWidth;
layout(location = 4) in vec3 iColour;
layout(location = 5) in float iStreak;
out vec2 vLocal;
out vec3 vColour;
out float vLen;
out float vWidth;
out float vStreak;
void main() {                            // a dot or a streak, turned to face the head
  vec3 d = iTail - iHead, v = normalize(uEye - (iHead + iTail) * 0.5), dir, side;
  float len = length(d);
  if (len < 1e-5) {
    side = cross(v, vec3(0.0, 1.0, 0.0));
    side = length(side) < 1e-3 ? vec3(1.0, 0.0, 0.0) : normalize(side);
    dir = normalize(cross(side, v));
    len = 0.0;
  } else {
    dir = d / len;
    side = cross(dir, v);
    side = length(side) < 1e-6 ? normalize(cross(dir, vec3(0.0, 0.0, 1.0)) + vec3(1e-4)) : normalize(side);
  }
  float t = mix(-iWidth, len + iWidth, aCorner.y);
  vLocal = vec2(aCorner.x * iWidth, t);
  vColour = iColour;
  vLen = len;
  vWidth = iWidth;
  vStreak = iStreak;
  gl_Position = uMVP * vec4(iHead + dir * t + side * vLocal.x, 1.0);
})";
const char* kFragment = R"(#version 300 es
precision highp float;
in vec2 vLocal;
in vec3 vColour;
in float vLen;
in float vWidth;
in float vStreak;
out vec4 outColor;
void main() {
  float dist = length(vec2(vLocal.x, vLocal.y - clamp(vLocal.y, 0.0, vLen))) / vWidth, tail = 1.0, white = 0.7;
  if (vStreak > 0.5) {
    float along = clamp(vLocal.y / max(vLen, 1e-5), 0.0, 1.0);
    tail = (1.0 - along) * (1.0 - along);
    dist = min(length(vLocal) / vWidth, dist / mix(0.55, 0.12, along));
    white = 0.9 * tail * tail;           // white-hot at the head only, so the tail keeps its colour
  }
  if (dist >= 1.0) discard;
  float bright = max(vColour.r, max(vColour.g, vColour.b));
  vec3 c = vColour * (1.0 - dist) * (1.0 - dist) + vec3(1.0, 0.97, 0.9) * bright * exp(-dist * dist * 14.0) * white;
  outColor = vec4(c * tail, 0.0);
})";
const char* kHoleVertex = R"(#version 300 es
uniform mat4 uMVP;
layout(location = 0) in vec2 aCorner;
void main() { gl_Position = uMVP * vec4(aCorner.x * 0.5, aCorner.y - 0.5, 0.0, 1.0); })";
const char* kHoleFragment = R"(#version 300 es
precision mediump float;
out vec4 outColor;
void main() { outColor = vec4(0.0); })";

GLuint Compile(GLenum type, const char* src)
{
  const GLuint s = glCreateShader(type);
  glShaderSource(s, 1, &src, nullptr);
  glCompileShader(s);
  GLint ok = 0;
  glGetShaderiv(s, GL_COMPILE_STATUS, &ok);
  if (!ok)
  {
    char log[1024] = {};
    glGetShaderInfoLog(s, sizeof log, nullptr, log);
    __android_log_print(ANDROID_LOG_ERROR, "HiveWarVR", "fireworks shader: %s", log);
  }
  return s;
}

GLuint Link(const char* vs, const char* fs)  // 0 when it fails (the log says why)
{
  const GLuint p = glCreateProgram(), v = Compile(GL_VERTEX_SHADER, vs), f = Compile(GL_FRAGMENT_SHADER, fs);
  glAttachShader(p, v);
  glAttachShader(p, f);
  glLinkProgram(p);
  glDeleteShader(v);
  glDeleteShader(f);
  GLint ok = 0;
  glGetProgramiv(p, GL_LINK_STATUS, &ok);
  if (ok)
    return p;
  glDeleteProgram(p);
  return 0;
}
}  // namespace

bool Renderer::Init()
{
  m_program = Link(kVertex, kFragment);
  m_hole = Link(kHoleVertex, kHoleFragment);
  if (!m_program || !m_hole)
    return false;
  m_mvp = glGetUniformLocation(m_program, "uMVP");
  m_eye = glGetUniformLocation(m_program, "uEye");
  m_hole_mvp = glGetUniformLocation(m_hole, "uMVP");
  const float corners[8] = {-1, 0, 1, 0, -1, 1, 1, 1};
  glGenVertexArrays(1, &m_vao);
  glBindVertexArray(m_vao);
  glGenBuffers(1, &m_corners);
  glBindBuffer(GL_ARRAY_BUFFER, m_corners);
  glBufferData(GL_ARRAY_BUFFER, sizeof corners, corners, GL_STATIC_DRAW);
  glEnableVertexAttribArray(0);
  glVertexAttribPointer(0, 2, GL_FLOAT, GL_FALSE, 0, nullptr);
  glGenBuffers(1, &m_instances);
  glBindBuffer(GL_ARRAY_BUFFER, m_instances);
  const struct
  {
    GLuint loc;
    GLint size;
    size_t at;
  } attrs[] = {{1, 3, 0}, {2, 3, 3}, {3, 1, 6}, {4, 3, 7}, {5, 1, 10}};
  for (const auto& a : attrs)
  {
    glEnableVertexAttribArray(a.loc);
    glVertexAttribPointer(a.loc, a.size, GL_FLOAT, GL_FALSE, sizeof(Sprite), reinterpret_cast<void*>(a.at * sizeof(float)));
    glVertexAttribDivisor(a.loc, 1);
  }
  glBindVertexArray(0);
  return true;
}

void Renderer::Window(const xm::Mat& view_proj, const views::QuadPlacement& screen) const
{
  const XrVector3f p = screen.pose.position;
  xm::Mat size = xm::Identity();
  size[0] = screen.width, size[5] = screen.width * views::Views::kScreenAspect;
  const xm::Mat mvp = xm::Mul(view_proj, xm::Mul(xm::Translate(p.x, p.y, p.z), xm::Mul(xm::Rotation(screen.pose.orientation), size)));
  glUseProgram(m_hole);
  glUniformMatrix4fv(m_hole_mvp, 1, GL_FALSE, mvp.data());
  glBindVertexArray(m_vao);
  glDisable(GL_DEPTH_TEST);
  glDisable(GL_BLEND);
  glDisable(GL_CULL_FACE);
  glDrawArrays(GL_TRIANGLE_STRIP, 0, 4);
  glBindVertexArray(0);
}

void Renderer::Draw(const xm::Mat& view_proj, const std::vector<Sprite>& sprites, V3 head)
{
  if (sprites.empty())
    return;
  glUseProgram(m_program);
  glUniformMatrix4fv(m_mvp, 1, GL_FALSE, view_proj.data());
  glUniform3f(m_eye, head.x, head.y, head.z);
  glBindVertexArray(m_vao);
  glBindBuffer(GL_ARRAY_BUFFER, m_instances);
  glBufferData(GL_ARRAY_BUFFER, GLsizeiptr(sprites.size() * sizeof(Sprite)), sprites.data(), GL_STREAM_DRAW);
  glDisable(GL_DEPTH_TEST);
  glDisable(GL_CULL_FACE);
  glEnable(GL_BLEND);
  glBlendFuncSeparate(GL_ONE, GL_ONE, GL_ZERO, GL_ONE);  // add light; keep the see-through alpha
  glDrawArraysInstanced(GL_TRIANGLE_STRIP, 0, 4, GLsizei(sprites.size()));
  glDisable(GL_BLEND);
  glBindVertexArray(0);
}
}  // namespace fireworks

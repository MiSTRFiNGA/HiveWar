#include "vr_page.h"

#include <GLES2/gl2ext.h>
#include <android/log.h>

#include <cmath>
#include <cstdio>

namespace vr_page
{
namespace
{
const char* kVertex = R"(#version 300 es
#extension GL_OES_EGL_image_external_essl3 : require
precision highp float;
uniform samplerExternalOES uPage;
uniform mat4 uTransform;
uniform vec4 uTurns[64];                 // which way the eye looked for each remembered number
uniform vec4 uEdges[64];                 // left, right, up, down slopes of that picture
uniform vec4 uNow;
uniform vec4 uView;
out vec3 vRay;                           // in the frame of the eye the picture was drawn for
flat out vec4 vEdge;
flat out float vGood;
vec3 turn(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
float square(int i) {                    // city/main.js MARK: 128 across, 64 up, from the bottom left corner
  vec2 at = (uTransform * vec4((float(i) + 0.5) / 128.0, 0.5 / 64.0, 0.0, 1.0)).xy;
  return step(0.5, texture(uPage, at).g);
}
void main() {
  vec2 c = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  gl_Position = vec4(c * 2.0 - 1.0, 0.0, 1.0);
  vGood = square(0) * (1.0 - square(1)) * square(2) * square(3);
  int id = 0;
  for (int i = 0; i < 6; ++i) id += int(square(4 + i)) << i;
  vEdge = uEdges[id];
  vec3 ray = vec3(mix(uView.x, uView.y, c.x), mix(uView.w, uView.z, c.y), -1.0);
  vRay = turn(uTurns[id] * vec4(-1.0, -1.0, -1.0, 1.0), turn(uNow, ray));
})";
const char* kFragment = R"(#version 300 es
#extension GL_OES_EGL_image_external_essl3 : require
precision highp float;
uniform samplerExternalOES uPage;
uniform mat4 uTransform;
uniform float uEye;
in vec3 vRay;
flat in vec4 vEdge;
flat in float vGood;
out vec4 outColor;
void main() {
  outColor = vec4(0.0, 0.0, 0.0, 1.0);
  if (vGood < 0.5 || vRay.z > -0.05) return;
  vec2 slope = vRay.xy / -vRay.z;
  vec2 at = vec2((slope.x - vEdge.x) / (vEdge.y - vEdge.x), (slope.y - vEdge.w) / (vEdge.z - vEdge.w));
  vec2 inside = smoothstep(vec2(0.0, 0.018), vec2(0.025, 0.045), at) * smoothstep(vec2(0.0), vec2(0.025), 1.0 - at);  // the lowest rows hold the number
  float show = inside.x * inside.y;
  if (show <= 0.0) return;
  vec3 c = texture(uPage, (uTransform * vec4((clamp(at.x, 0.001, 0.999) + uEye) * 0.5, at.y, 0.0, 1.0)).xy).rgb;
  c = mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));  // the eye buffer takes linear light
  outColor = vec4(c * show, 1.0);
})";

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
    __android_log_print(ANDROID_LOG_ERROR, "HiveWarVR", "vr page shader: %s", log);
  }
  return s;
}
}  // namespace

Tangents Wider(const XrFovf& f)
{
  return {std::tan(f.angleLeft) * kMargin, std::tan(f.angleRight) * kMargin, std::tan(f.angleUp) * kMargin,
          std::tan(f.angleDown) * kMargin};
}

bool Page::Init()
{
  const GLuint p = glCreateProgram(), v = Compile(GL_VERTEX_SHADER, kVertex), f = Compile(GL_FRAGMENT_SHADER, kFragment);
  glAttachShader(p, v);
  glAttachShader(p, f);
  glLinkProgram(p);
  glDeleteShader(v);
  glDeleteShader(f);
  GLint ok = 0;
  glGetProgramiv(p, GL_LINK_STATUS, &ok);
  if (!ok)
  {
    glDeleteProgram(p);
    return false;
  }
  m_program = p;
  m_u_turns = glGetUniformLocation(p, "uTurns");
  m_u_edges = glGetUniformLocation(p, "uEdges");
  m_u_now = glGetUniformLocation(p, "uNow");
  m_u_view = glGetUniformLocation(p, "uView");
  m_u_eye = glGetUniformLocation(p, "uEye");
  m_u_transform = glGetUniformLocation(p, "uTransform");
  glGenVertexArrays(1, &m_vao);
  glGenTextures(1, &m_texture);
  glBindTexture(GL_TEXTURE_EXTERNAL_OES, m_texture);
  for (GLenum side : {GL_TEXTURE_WRAP_S, GL_TEXTURE_WRAP_T})
    glTexParameteri(GL_TEXTURE_EXTERNAL_OES, side, GL_CLAMP_TO_EDGE);
  for (GLenum way : {GL_TEXTURE_MIN_FILTER, GL_TEXTURE_MAG_FILTER})
    glTexParameteri(GL_TEXTURE_EXTERNAL_OES, way, GL_LINEAR);
  return true;
}

void Page::Sit(XrVector3f head, XrVector3f screen)
{
  m_seat = head;
  const float dx = screen.x - head.x, dz = screen.z - head.z;
  if (std::hypot(dx, dz) > 0.2f)
    m_facing = std::atan2(-dx, -dz);
}

std::string Page::Send(const XrView* views, int taken)
{
  int id = (taken + 1) % kKept;
  if (id == m_sent)  // out there and the page may be reading it right now
    id = (taken + 2) % kKept;
  m_sent = id;
  std::string out = "[" + std::to_string(id);
  const XrQuaternionf back{0, std::sin(-m_facing / 2), 0, std::cos(-m_facing / 2)};
  const float s = std::sin(-m_facing), c = std::cos(-m_facing);
  for (int i = 0; i < 2; ++i)
  {
    const XrPosef& at = views[i].pose;
    const Tangents t = Wider(views[i].fov);
    m_shots[id].turn[i] = at.orientation;
    m_shots[id].edge[i] = t;
    const float dx = at.position.x - m_seat.x, dy = at.position.y - m_seat.y, dz = at.position.z - m_seat.z;
    const XrQuaternionf q = xm::QuatMul(back, at.orientation);
    char text[240];
    std::snprintf(text, sizeof text, ",%.4f,%.4f,%.4f,%.5f,%.5f,%.5f,%.5f,%.4f,%.4f,%.4f,%.4f", c * dx + s * dz, dy, -s * dx + c * dz,
                  q.x, q.y, q.z, q.w, t.left, t.right, t.up, t.down);
    out += text;
  }
  return out + "]";
}

void Page::Draw(int eye, const XrView& now, const float* transform) const
{
  float turns[kKept * 4], edges[kKept * 4];
  for (int i = 0; i < kKept; ++i)
  {
    const XrQuaternionf& q = m_shots[i].turn[eye];
    const Tangents& t = m_shots[i].edge[eye];
    const float a[4] = {q.x, q.y, q.z, q.w}, b[4] = {t.left, t.right, t.up, t.down};
    for (int k = 0; k < 4; ++k)
      turns[i * 4 + k] = a[k], edges[i * 4 + k] = b[k];
  }
  const XrQuaternionf& q = now.pose.orientation;
  glUseProgram(m_program);
  glUniform4fv(m_u_turns, kKept, turns);
  glUniform4fv(m_u_edges, kKept, edges);
  glUniform4f(m_u_now, q.x, q.y, q.z, q.w);
  glUniform4f(m_u_view, std::tan(now.fov.angleLeft), std::tan(now.fov.angleRight), std::tan(now.fov.angleUp), std::tan(now.fov.angleDown));
  glUniform1f(m_u_eye, float(eye));
  glUniformMatrix4fv(m_u_transform, 1, GL_FALSE, transform);
  glActiveTexture(GL_TEXTURE0);
  glBindTexture(GL_TEXTURE_EXTERNAL_OES, m_texture);
  glBindVertexArray(m_vao);
  glDisable(GL_DEPTH_TEST);
  glDisable(GL_BLEND);
  glDisable(GL_CULL_FACE);
  glDrawArrays(GL_TRIANGLE_STRIP, 0, 4);
  glBindVertexArray(0);
}
}  // namespace vr_page

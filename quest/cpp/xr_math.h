// Small column-major 4x4 matrix + pose helpers for the Quest host (OpenXR / GLES conventions).
#pragma once
#include <openxr/openxr.h>

#include <array>
#include <cmath>

namespace xm
{
using Mat = std::array<float, 16>;  // column-major, like GLSL

inline Mat Identity() { return {1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1}; }

inline Mat Mul(const Mat& a, const Mat& b)
{
  Mat r{};
  for (int c = 0; c < 4; ++c)
    for (int rr = 0; rr < 4; ++rr)
    {
      float s = 0;
      for (int k = 0; k < 4; ++k)
        s += a[k * 4 + rr] * b[c * 4 + k];
      r[c * 4 + rr] = s;
    }
  return r;
}

inline Mat Translate(float x, float y, float z)
{
  Mat m = Identity();
  m[12] = x; m[13] = y; m[14] = z;
  return m;
}

inline Mat Scale(float s)
{
  Mat m = Identity();
  m[0] = m[5] = m[10] = s;
  return m;
}

// Rotation about +Y by `a` radians (counter-clockwise seen from above): -Z turns toward -X.
inline Mat RotateY(float a)
{
  Mat m = Identity();
  const float c = std::cos(a), s = std::sin(a);
  m[0] = c; m[2] = -s; m[8] = s; m[10] = c;
  return m;
}

// Rotation about +X by `a` radians: -Z turns toward +Y (a board's far edge tips up).
inline Mat RotateX(float a)
{
  Mat m = Identity();
  const float c = std::cos(a), s = std::sin(a);
  m[5] = c; m[6] = s; m[9] = -s; m[10] = c;
  return m;
}

inline Mat Rotation(XrQuaternionf q)
{
  const float x = q.x, y = q.y, z = q.z, w = q.w;
  return {1 - 2 * (y * y + z * z), 2 * (x * y + w * z), 2 * (x * z - w * y), 0,
          2 * (x * y - w * z), 1 - 2 * (x * x + z * z), 2 * (y * z + w * x), 0,
          2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y), 0,
          0, 0, 0, 1};
}

// World -> eye (inverse of a rigid pose).
inline Mat InversePose(XrPosef p)
{
  Mat r = Rotation(p.orientation);
  Mat inv = Identity();
  for (int i = 0; i < 3; ++i)
    for (int j = 0; j < 3; ++j)
      inv[j * 4 + i] = r[i * 4 + j];
  const XrVector3f t = p.position;
  inv[12] = -(inv[0] * t.x + inv[4] * t.y + inv[8] * t.z);
  inv[13] = -(inv[1] * t.x + inv[5] * t.y + inv[9] * t.z);
  inv[14] = -(inv[2] * t.x + inv[6] * t.y + inv[10] * t.z);
  return inv;
}

// Inverse of rotation * uniform scale + translation (the scene model matrices).
inline Mat InverseSimilarity(const Mat& m)
{
  const float s2 = m[0] * m[0] + m[1] * m[1] + m[2] * m[2];
  Mat inv = Identity();
  for (int i = 0; i < 3; ++i)
    for (int j = 0; j < 3; ++j)
      inv[j * 4 + i] = m[i * 4 + j] / s2;
  inv[12] = -(inv[0] * m[12] + inv[4] * m[13] + inv[8] * m[14]);
  inv[13] = -(inv[1] * m[12] + inv[5] * m[13] + inv[9] * m[14]);
  inv[14] = -(inv[2] * m[12] + inv[6] * m[13] + inv[10] * m[14]);
  return inv;
}

inline Mat Projection(XrFovf f, float n = 0.05f, float far = 200.f)
{
  const float l = std::tan(f.angleLeft), r = std::tan(f.angleRight), d = std::tan(f.angleDown),
              u = std::tan(f.angleUp);
  const float w = r - l, h = u - d;
  Mat m{};
  m[0] = 2 / w; m[5] = 2 / h;
  m[8] = (r + l) / w; m[9] = (u + d) / h; m[10] = -(far + n) / (far - n); m[11] = -1;
  m[14] = -2 * far * n / (far - n);
  return m;
}

inline XrVector3f Apply(const Mat& m, float x, float y, float z)
{
  return {m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13],
          m[2] * x + m[6] * y + m[10] * z + m[14]};
}

// Heading of an orientation: the angle about +Y that turns -Z toward where it faces (same sign as RotateY).
inline float Yaw(XrQuaternionf q)
{
  const Mat r = Rotation(q);
  const float fx = -r[8], fz = -r[10];  // forward = -Z column
  return std::atan2(-fx, -fz);
}

inline XrQuaternionf YawPitch(float yaw, float pitch)
{
  const float cy = std::cos(yaw / 2), sy = std::sin(yaw / 2), cp = std::cos(pitch / 2), sp = std::sin(pitch / 2);
  // q = qYaw(Y) * qPitch(X)
  return {cy * sp, sy * cp, -sy * sp, cy * cp};
}

inline XrQuaternionf QuatMul(XrQuaternionf a, XrQuaternionf b)
{
  return {a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y, a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
          a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w, a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z};
}
// Rotation about +X by `a` (same sense as RotateX).
inline XrQuaternionf QuatX(float a) { return {std::sin(a / 2), 0, 0, std::cos(a / 2)}; }

inline float Distance(XrVector3f a, XrVector3f b) { return std::hypot(a.x - b.x, a.y - b.y, a.z - b.z); }
inline XrVector3f Mid(XrVector3f a, XrVector3f b) { return {(a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2}; }
constexpr float kTau = 6.2831853f;
}  // namespace xm

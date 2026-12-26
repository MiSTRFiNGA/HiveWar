#include "fireworks.h"

#include <algorithm>
#include <cmath>
#include <cstdio>

namespace fireworks
{
namespace
{
constexpr float kTau = 6.2831853f;
constexpr float kFadeNear = 0.38f;                                           // sparks this near the eyes start to fade
constexpr float kMaxWidthPerMetre = 0.05f, kMaxHazePerMetre = 0.4f;          // no spark, no smoke, covers more of your view
constexpr float kAhead = 1.05f, kSpread = 0.95f, kAbove = 0.3f, kFollowGaze = 0.5f;  // where they burst, from your head
constexpr float kStartBelow = 1.1f, kStartAhead = 1.2f;                      // where they start: low in front of you

V3 operator+(V3 a, V3 b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
V3 operator-(V3 a, V3 b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
V3 operator*(V3 a, float k) { return {a.x * k, a.y * k, a.z * k}; }
V3 Cross(V3 a, V3 b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
float Length(V3 a) { return std::sqrt(a.x * a.x + a.y * a.y + a.z * a.z); }
V3 Unit(V3 a, V3 otherwise)
{
  const float l = Length(a);
  return l > 1e-4f ? a * (1 / l) : otherwise;
}
float Mix(float a, float b, float k) { return a + (b - a) * k; }
float Smooth(float lo, float hi, float v)
{
  const float k = std::clamp((v - lo) / (hi - lo), 0.f, 1.f);
  return k * k * (3 - 2 * k);
}
}  // namespace

bool Parse(const std::string& line, Launch& out)
{
  unsigned colour = 0;
  int style = 0;
  Launch l;
  if (std::sscanf(line.c_str(), "rocket %6x %f %d %f", &colour, &l.size, &style, &l.slot) != 4)
    return false;
  if (style < 0 || style >= int(Style::Count) || !std::isfinite(l.size) || !std::isfinite(l.slot))
    return false;
  l.r = float(colour >> 16 & 255) / 255, l.g = float(colour >> 8 & 255) / 255, l.b = float(colour & 255) / 255;
  l.size = std::clamp(l.size, 0.f, 4.f), l.slot = std::clamp(l.slot, -1.f, 1.f);
  l.style = Style(style);
  out = l;
  return true;
}

void Show::Add(const Spark& s)
{
  if (int(sparks_.size()) < kMaxSparks)
    sparks_.push_back(s);
}

V3 Show::Direction()
{
  const float z = U(-1, 1), a = U(0, kTau), h = std::sqrt(1 - z * z);
  return {h * std::cos(a), h * std::sin(a), z};
}

void Show::Start(const Launch& launch, V3 head, V3 screen)
{
  if (int(rockets_.size()) >= kMaxRockets)
    return;
  const V3 to = screen - head;
  const float flat = std::hypot(to.x, to.z);
  const V3 forward = flat > 0.15f ? V3{to.x / flat, 0, to.z / flat} : V3{0, 0, -1}, right = Cross(forward, {0, 1, 0});
  // A screen low in front of you: burst lower, between it and straight ahead, or you would not see it.
  const float slope = std::clamp(to.y / std::max(0.15f, flat), -1.f, 1.f) * kFollowGaze, slot = launch.slot;
  Rocket k{};
  k.look = launch;
  k.from = head + forward * kStartAhead + right * (kSpread * slot * 0.5f) + V3{0, -kStartBelow, 0};
  // An arc around you, so a burst at the side is as near as one in the middle.
  k.to = head + forward * (kAhead - 0.35f * slot * slot) + right * (kSpread * slot) + V3{0, kAbove + slope + U(-0.12f, 0.16f), 0};
  rockets_.push_back(k);
}

void Show::Bloom(V3 at, const Launch& look)
{
  const float size = 0.35f + 0.05f * look.size;
  for (int i = 0; i < 6; ++i)
  {
    Spark s;
    const bool flash = i == 0;
    s.haze = true;
    s.pos = flash ? at : at + Direction() * (0.3f * size);
    s.vel = flash ? V3{} : Direction() * 0.12f;
    s.size = size * (flash ? 0.5f : U(0.35f, 0.6f)), s.bright = flash ? 0.8f : 0.1f;
    s.r = flash ? 1 : look.r, s.g = flash ? .8f : look.g, s.b = flash ? .5f : look.b;
    s.life = flash ? 0.22f : U(0.9f, 1.5f);
    Add(s);
  }
}

void Show::Trail(Rocket& k, float dt)
{
  const float t = std::min(1.f, k.age / kFlight), ease = 1 - (1 - t) * (1 - t);
  V3 at = k.from + (k.to - k.from) * ease;
  at.y += 0.12f * std::sin(t * kTau / 2);
  for (k.trail += dt * 150; k.trail >= 1; k.trail -= 1)
  {
    Spark s;
    s.pos = at + Direction() * 0.006f;
    s.vel = Direction() * 0.12f;
    s.size = U(0.004f, 0.008f), s.gravity = 0.5f, s.bright = 1.2f;
    s.r = 1, s.g = 0.72f, s.b = 0.32f;
    s.life = U(0.25f, 0.55f);
    Add(s);
  }
}

void Show::Explode(const Rocket& k)
{
  Bloom(k.to, k.look);
  switch (k.look.style)
  {
    case Style::Willow: Willow(k); break;
    case Style::Ring: Ring(k); break;
    default: Ball(k); break;
  }
}

// A ball of stars wide enough to pass on both sides of your head, with a white-gold heart.
void Show::Ball(const Rocket& k)
{
  const float reach = 0.75f + 0.2f * k.look.size;
  for (int i = 0; i < 230; ++i)
  {
    const bool heart = i % 4 == 0;
    Spark s;
    s.pos = k.to, s.drag = 2.1f, s.gravity = 0.35f, s.stretch = 0.14f;
    s.vel = Direction() * (reach * s.drag * (heart ? U(.3f, .5f) : U(.9f, 1.05f)));
    s.size = U(0.011f, 0.017f), s.bright = 1.5f, s.twinkle = i % 3 == 0;
    s.r = heart ? 1 : Mix(k.look.r, 1, .12f), s.g = heart ? .82f : Mix(k.look.g, 1, .12f), s.b = heart ? .45f : Mix(k.look.b, 1, .12f);
    s.life = U(1.3f, 2.f);
    Add(s);
  }
}

// Long golden strands that droop and rain down around you.
void Show::Willow(const Rocket& k)
{
  const float reach = 0.9f + 0.2f * k.look.size;
  for (int i = 0; i < 150; ++i)
  {
    V3 d = Direction();
    d.y = std::fabs(d.y) * 0.8f + 0.1f;
    Spark s;
    s.pos = k.to, s.drag = 1.9f, s.gravity = 1.1f, s.stretch = 0.38f;
    s.vel = d * (reach * s.drag * U(.6f, 1.05f));
    s.size = U(0.009f, 0.014f), s.bright = 1.2f, s.twinkle = true;
    s.r = 1, s.g = U(.4f, .6f), s.b = .1f;
    s.life = U(2.f, 3.f);
    Add(s);
  }
}

// A tilted hoop of stars that opens around you, with a small ball in its middle.
void Show::Ring(const Rocket& k)
{
  constexpr int kHoop = 120, kAll = 170;
  const V3 axis = Direction(), a = Unit(Cross(axis, std::fabs(axis.y) > .9f ? V3{1, 0, 0} : V3{0, 1, 0}), {1, 0, 0}), b = Cross(axis, a);
  const float reach = 0.95f + 0.2f * k.look.size;
  for (int i = 0; i < kAll; ++i)
  {
    const bool hoop = i < kHoop;
    const float at = kTau * float(i) / kHoop;
    Spark s;
    s.pos = k.to, s.drag = 2.1f, s.gravity = 0.3f, s.stretch = 0.16f;
    s.vel = (hoop ? a * std::cos(at) + b * std::sin(at) : Direction() * 0.35f) * (reach * s.drag);
    s.size = 0.014f, s.bright = 1.5f;
    s.r = hoop ? k.look.r : 1, s.g = hoop ? k.look.g : .85f, s.b = hoop ? k.look.b : .5f;
    s.life = U(1.4f, 1.9f);
    Add(s);
  }
}

void Show::Step(float dt)
{
  dt = std::clamp(dt, 0.f, 0.1f);
  std::vector<Rocket> flying;
  std::swap(flying, rockets_);
  for (Rocket& k : flying)
  {
    k.age += dt;
    Trail(k, dt);
    if (k.age >= kFlight)
      Explode(k);
    else
      rockets_.push_back(k);
  }
  for (Spark& s : sparks_)
  {
    s.age += dt;
    s.vel.y -= s.gravity * dt;
    // drag taken exactly: the same shape at any frame rate
    const float keep = std::exp(-s.drag * dt), way = s.drag > 0 ? (1 - keep) / s.drag : dt;
    s.pos = s.pos + s.vel * way;
    s.vel = s.vel * keep;
  }
  sparks_.erase(std::remove_if(sparks_.begin(), sparks_.end(), [](const Spark& s) { return s.age >= s.life; }), sparks_.end());
}

void Show::Sprites(V3 head, std::vector<Sprite>& out) const
{
  out.clear();
  for (const Spark& s : sparks_)
  {
    const float near_m = Length(s.pos - head), k = s.age / s.life;
    const float width = s.haze ? std::min(s.size * (0.5f + 0.5f * std::sqrt(k)), near_m * kMaxHazePerMetre)
                               : std::min(s.size, near_m * kMaxWidthPerMetre);
    float alpha = s.bright * std::min(1.f, s.age / 0.03f) * (1 - k * k) * Smooth(kFaceClear, kFadeNear, near_m);
    if (s.twinkle)
      alpha *= 0.6f + 0.4f * std::sin(s.age * 26 + s.size * 9000);
    if (alpha > 0.002f)
      out.push_back({s.pos, s.pos - s.vel * std::min(s.stretch, s.age), width, s.r * alpha, s.g * alpha, s.b * alpha,
                     s.stretch > 0 ? 1.f : 0.f});
  }
}
}  // namespace fireworks

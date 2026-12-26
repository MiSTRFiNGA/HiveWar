// Tests for fireworks (the show around your head). Built and run by quest/tools/test_fireworks.py.
#include "fireworks.h"

#include <algorithm>
#include <cmath>
#include <cstdio>

namespace
{
int failed = 0;
#define CHECK(x) ((x) ? void() : (++failed, void(std::printf("FAILED line %d: %s\n", __LINE__, #x))))
constexpr float kFrame = 1.f / 72;
using fireworks::V3;

const V3 kHead{0, 0, 0}, kBigScreen{0, -0.1f, -2.7f}, kLowScreen{0, -0.55f, -0.95f};
float Far(V3 a, V3 b) { return std::hypot(a.x - b.x, a.y - b.y, a.z - b.z); }
void Run(fireworks::Show& s, int frames)
{
  for (int i = 0; i < frames; ++i)
    s.Step(kFrame);
}
fireworks::Launch Rocket(const char* line)
{
  fireworks::Launch l;
  CHECK(fireworks::Parse(line, l));
  return l;
}

void ReadsLines()
{
  const fireworks::Launch l = Rocket("rocket ff8000 1.5 2 -0.95");
  CHECK(l.r == 1 && std::fabs(l.g - .502f) < .01f && l.b == 0 && l.size == 1.5f && l.style == fireworks::Style::Ring && l.slot == -0.95f);
  fireworks::Launch same = l;
  for (const char* bad : {"", "rocket", "rocket ff8000 2 3 0", "rocket ff8000 2 -1 0", "rocket ff8000 nan 0 0", "boom ff8000 2 0 0", "rocket ff8000 2 0"})
    CHECK(!fireworks::Parse(bad, same) && same.slot == l.slot);
  CHECK(Rocket("rocket ffffff 99 0 -7").size == 4 && Rocket("rocket ffffff 99 0 -7").slot == -1);
}

// Bursts after kFlight, passes you on both sides, and is gone a few seconds later.
void BurstsInFrontOfYou(V3 screen, const char* line)
{
  fireworks::Show s;
  s.Start(Rocket(line), kHead, screen);
  CHECK(s.Busy() && s.Rockets() == 1 && s.Sparks().empty());
  Run(s, int(fireworks::kFlight / kFrame) - 2);
  CHECK(s.Rockets() == 1);
  const size_t trail = s.Sparks().size();
  Run(s, 5);
  CHECK(trail > 10 && s.Rockets() == 0 && s.Sparks().size() > trail + 80);
  float left = 0, right = 0, nearest = 9;
  for (int f = 0; f < 72; ++f)
  {
    s.Step(kFrame);
    for (const fireworks::Spark& p : s.Sparks())
      left = std::min(left, p.pos.x), right = std::max(right, p.pos.x), nearest = std::min(nearest, Far(p.pos, kHead));
  }
  CHECK(left < -0.35f && right > 0.35f && nearest < 0.75f);
  Run(s, 72 * 4);
  CHECK(!s.Busy());
  s.Start(Rocket(line), kHead, screen);
  Run(s, 70);
  CHECK(s.Busy());
  s.Clear();
  CHECK(!s.Busy());
}

// Turned around, the show is there too: it follows where the screen is, not a fixed wall of the room.
void FollowsTheScreen()
{
  fireworks::Show s;
  s.Start(Rocket("rocket ff3030 2 0 0"), {1, 0, 1}, {3.7f, 0, 1});
  Run(s, 60);
  float x = 0, z = 0;
  for (const fireworks::Spark& p : s.Sparks())
    x += p.pos.x / float(s.Sparks().size()), z += p.pos.z / float(s.Sparks().size());
  CHECK(x > 1.5f && std::fabs(z - 1) < 0.4f);
}

void ClearOfYourEyesAndCapped()
{
  fireworks::Show s;
  for (int i = 0; i < 60; ++i)
    s.Start(Rocket(i % 2 ? "rocket ff3030 4 0 0" : "rocket ff3030 4 1 0.5"), kHead, kLowScreen);
  CHECK(int(s.Rockets()) <= fireworks::kMaxRockets);
  std::vector<fireworks::Sprite> sprites;
  for (int f = 0; f < 160; ++f)
  {
    s.Step(kFrame);
    CHECK(int(s.Sparks().size()) <= fireworks::kMaxSparks);
    const V3 moved{0.3f * std::sin(float(f) * .1f), 0.1f, -0.4f};  // leaning into it
    s.Sprites(moved, sprites);
    for (const fireworks::Sprite& q : sprites)
    {
      const float d = Far(q.head, moved);
      CHECK(d >= fireworks::kFaceClear && q.width <= d * 0.41f && std::isfinite(q.tail.x) && std::max({q.r, q.g, q.b}) > 0);
    }
  }
}
}  // namespace

int main()
{
  ReadsLines();
  for (const char* line : {"rocket ff3030 2 0 0", "rocket ff3030 2 1 0", "rocket ff3030 2 2 0"})
    for (V3 screen : {kBigScreen, kLowScreen})
      BurstsInFrontOfYou(screen, line);
  FollowsTheScreen();
  ClearOfYourEyesAndCapped();
  std::printf(failed ? "%d failed\n" : "all passed\n", failed);
  return failed ? 1 : 0;
}

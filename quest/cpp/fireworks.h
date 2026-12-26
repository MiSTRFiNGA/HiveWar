// The fireworks for a cleared level, in the room around your head: rockets climb, burst in front of you and rain past on
// every side. Eric's, from Skull Crush (quest/cpp/fanfare.cpp at c93ecc7): its ball, golden willow and ring; not its skull.
// The page (SHOW in index.html) decides when each rocket starts and plays the sounds; it sends one line per rocket:
//   rocket <rrggbb> <size> <style> <slot>      (or "clear": the next round has begun)
//   style: 0 ball, 1 golden willow, 2 ring. slot: -1..1, where it bursts across your view, kFlight seconds later.
// Pure C++ (no GL, no OpenXR): fireworks_draw.cpp draws it, fireworks_test.cpp tests it on the PC.
// Units: metres in the room, x right, y up, z toward you when you face -z.
#pragma once
#include <cstdint>
#include <random>
#include <string>
#include <vector>

namespace fireworks
{
struct V3
{
  float x = 0, y = 0, z = 0;
};

constexpr float kFlight = 0.75f;     // seconds a rocket climbs before it bursts (the page's FLIGHT)
constexpr int kMaxSparks = 2600, kMaxRockets = 24;
constexpr float kFaceClear = 0.12f;  // nothing is drawn nearer to your eyes than this (metres)

enum class Style
{
  Ball,
  Willow,
  Ring,
  Count,
};

struct Launch
{
  float r = 1, g = 1, b = 1, size = 2, slot = 0;
  Style style = Style::Ball;
};
/** One "rocket ..." line. false for anything else or nonsense. */
bool Parse(const std::string& line, Launch& out);

/** A point of light: a dot, or a streak drawn over the last `stretch` seconds of its way. */
struct Spark
{
  V3 pos, vel;
  float size = 0.008f;  // half width, metres
  float r = 1, g = 1, b = 1, bright = 1;
  float age = 0, life = 1;
  float gravity = 0, drag = 0, stretch = 0;
  bool twinkle = false;
  bool haze = false;    // a big soft glow: may fill more of your view than a star, and swells as it fades
};

/** What the renderer draws: a glow from head to tail, its colour already multiplied by its strength. */
struct Sprite
{
  V3 head, tail;
  float width, r, g, b;
  float streak;         // 1: a bright head with a thinning tail; 0: a soft dot
};

class Show
{
public:
  explicit Show(uint32_t seed = 11) : rng_(seed) {}
  /** `head`: your eyes; `screen`: the middle of the game screen, so it bursts where you are looking. */
  void Start(const Launch& launch, V3 head, V3 screen);
  void Step(float dt);
  void Clear() { rockets_.clear(), sparks_.clear(); }
  bool Busy() const { return !rockets_.empty() || !sparks_.empty(); }
  /** Faded out near the eyes. */
  void Sprites(V3 head, std::vector<Sprite>& out) const;
  const std::vector<Spark>& Sparks() const { return sparks_; }
  size_t Rockets() const { return rockets_.size(); }

private:
  struct Rocket
  {
    V3 from, to;
    Launch look;
    float age, trail;
  };
  void Explode(const Rocket& rocket);
  void Ball(const Rocket& rocket);
  void Willow(const Rocket& rocket);
  void Ring(const Rocket& rocket);
  void Bloom(V3 at, const Launch& look);  // the flash, and the lit smoke it leaves
  void Trail(Rocket& rocket, float dt);
  V3 Direction();
  float U(float lo, float hi) { return std::uniform_real_distribution<float>(lo, hi)(rng_); }
  void Add(const Spark& s);

  std::mt19937 rng_;
  std::vector<Spark> sparks_;
  std::vector<Rocket> rockets_;
};
}  // namespace fireworks

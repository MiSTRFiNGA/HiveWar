// Effects for the 3D views, all procedural (no art files): fire, smoke, sparks, water spray, goo, confetti,
// glows and their lights; the night sky (gradient, stars, moon); and the weapon in your right hand in first
// person.
//
// Sources: the world (crypt torches, chimneys, street lamps), each page frame (shots in flight, the mower,
// and the events quest_scene.js reports: muzzle flashes, explosions, kills, hits), plus ambient fireflies.
// Particles live in game px like the scene (x right, y up, z down the map) so the same model matrix places
// them on the board in your hand or around you.
#pragma once
#include <GLES3/gl3.h>
#include <openxr/openxr.h>

#include <cstdint>
#include <vector>

#include "scene3d.h"
#include "xr_math.h"

namespace fx
{
class Effects
{
public:
  bool Init();
  void SetWorld(const scene::Scene3D& world);
  // A new page frame: spawn its events and remember its shots and mower (they are extrapolated until the next).
  void OnFrame(const scene::Frame& frame);
  // Advance the simulation. `focus` is where the viewer is looking from, in game px (map x, map y).
  void Update(float dt, float focus_x, float focus_y);
  // First person: the weapon tip in game px (x, height, map y) and the player it belongs to. Player shots and
  // muzzle flashes start there and blend onto the game's own path over their first stretch. `on` false = off.
  void SetLaunch(bool on, XrVector3f muzzle, float player_x, float player_y);
  // Lights from fire, flashes and glowing shots (game px), appended to `out`.
  void CollectLights(std::vector<scene::Light>& out) const;
  // Build the camera-facing quads once per frame (eye in game px), then draw them for each eye.
  void Prepare(XrVector3f eye);
  void Draw(const xm::Mat& mvp, const float clip[4], float fog);
  // The night sky around the head (stage metres); `moon` is a unit direction in stage space.
  void DrawSky(const xm::Mat& view_proj, XrVector3f head, XrVector3f moon);
  // First person: the weapon in the right hand at `aim` (stage), its tip glowing while it fires.
  void DrawGadget(const xm::Mat& view_proj, const XrPosef& aim, int weapon, bool firing);

  struct Vertex
  {
    float x, y, z, u, v;
    uint32_t rgba;  // 0xAABBGGRR, sRGB
  };

private:
  enum Kind : uint8_t { kSmoke, kWater, kChunk, kFire, kSpark, kGlow, kKindCount };
  struct Particle
  {
    float x, y, z, vx, vy, vz;
    float age, life, size0, size1, drag, gravity;
    uint32_t c0, c1;
    Kind kind;
  };
  struct Flash  // a short-lived light
  {
    float x, y, z, radius, r, g, b, age, life;
  };
  struct Burner  // something left burning (the mower's wreck)
  {
    float x, z, left;
  };
  struct Fly
  {
    float x, y, z, phase;
  };

  float Rand();
  float Range(float a, float b) { return a + (b - a) * Rand(); }
  void Emit(Kind k, float x, float y, float z, float vx, float vy, float vz, float life, float s0, float s1,
            uint32_t c0, uint32_t c1, float drag = 0, float gravity = 0);
  void Burst(Kind k, int n, float x, float y, float z, float speed, float up, float life, float s0, float s1,
             uint32_t c0, uint32_t c1, float drag, float gravity);
  void Fire(float x, float y, float z, float scale);
  void Smoke(float x, float y, float z, float scale, uint32_t c);
  void Explosion(float x, float z, float scale);
  void Kill(const scene::Event& e);
  void Spray(float dt);
  void Ambient(float dt, float fx, float fy);
  void Light(float x, float y, float z, float radius, float r, float g, float b, float life);
  XrVector3f Launch(float x, float z, bool mine) const;
  void Quad(std::vector<Vertex>& out, float x, float y, float z, float size, uint32_t c, float ex, float ey, float ez,
            int tex_row);

  GLuint m_program = 0, m_sky_program = 0, m_vao = 0, m_vbo = 0, m_sky_vbo = 0, m_atlas = 0;
  GLint m_u_mvp = -1, m_u_clip = -1, m_u_fog = -1, m_u_add = -1;
  GLint m_u_sky_vp = -1, m_u_sky_head = -1, m_u_sky_moon = -1, m_u_sky_time = -1;
  uint32_t m_seed = 0x9E3779B9u;
  float m_time = 0, m_since_frame = 0;
  std::vector<Particle> m_particles;
  std::vector<Flash> m_flashes;
  std::vector<Burner> m_burners;
  std::vector<Fly> m_flies;
  std::vector<std::pair<float, float>> m_torches, m_chimneys, m_lamps;
  std::vector<scene::Shot> m_shots;
  scene::Frame m_mower;  // only the mower fields are used
  XrVector3f m_eye{};
  bool m_launch_on = false;
  XrVector3f m_muzzle{};
  float m_launch_x = 0, m_launch_y = 0;
  std::vector<Vertex> m_soft, m_glow;  // blended and additive quads for this frame
};
}  // namespace fx

// QuestPad: per-game, remappable Touch-controller bindings with an in-headset controls menu.
// Shared by the QuestPorts native ports.
//
// A port describes its game's actions (N64 "Z", GameCube "C-Stick Up", ...) with default physical inputs.
// Each frame it hands QuestPad the raw Touch state; the game then reads action values instead of buttons.
// Bindings live in an ini next to the session logs and are edited in the headset:
//
//   hold BOTH thumbsticks in for 1.5 s  -> controls menu opens (the game sees no input while it is open)
//   stick up/down  move        A  rebind (then press the new input)     X  add a second input
//   B  restore this action's default        Menu / both sticks  save and close
//   (adb: create "<ini>.open" to open the menu remotely, for headset checks)
// For the first seconds after start a hint band says how to open the menu (the game keeps its input).
// The ini records a fingerprint of the port's defaults: when a port changes its default layout, a file saved
// with the old defaults (or none: files from before 2026-10-11) is replaced by the new defaults.
//
// No graphics API here: the menu is rasterised to an RGBA buffer (MenuPixels) that questpad_xr.h shows as an
// OpenXR quad layer. Thread model: Update/Value are called from one thread (the port's XR/input thread).
#pragma once

#include <cstdint>
#include <functional>
#include <string>
#include <vector>

namespace questpad
{
// Physical Touch inputs. Stick directions are separate inputs so a direction can be bound like a button
// (and still reads analog through Value()).
enum Input : uint8_t
{
  kA, kB, kX, kY, kMenu, kLStickClick, kRStickClick, kLTrigger, kRTrigger, kLGrip, kRGrip,
  kLStickUp, kLStickDown, kLStickLeft, kLStickRight, kRStickUp, kRStickDown, kRStickLeft, kRStickRight,
  kInputCount,
  kNone = 0xFF,
};

// Raw controller state, as read from OpenXR (stick y is up-positive, OpenXR convention).
struct Touch
{
  bool a = false, b = false, x = false, y = false, menu = false, l_click = false, r_click = false;
  float l_trigger = 0, r_trigger = 0, l_grip = 0, r_grip = 0;
  float lx = 0, ly = 0, rx = 0, ry = 0;
};

struct ActionDef
{
  const char* id;     // ini key, stable: "Z", "CUp", "StickLeft"
  const char* label;  // menu text: "Z (fire)", "C-Up"
  Input primary;
  Input secondary = kNone;
};

// An on/off option shown at the top of the menu (A toggles, B restores the default), saved in the ini as
// "Setting.<id> = On|Off". Read it with Mapper::Setting(index).
struct SettingDef
{
  const char* id;     // ini key, stable: "Passthrough"
  const char* label;  // menu text: "Passthrough (see your room)"
  bool default_on;
};

const char* InputName(Input input);  // ini token: "RTrigger"
const char* InputLabel(Input input); // menu text: "R Trigger"

class Mapper
{
public:
  static constexpr int kMenuWidth = 768;
  static constexpr int kMenuHeight = 640;

  // ini_path: e.g. <externalDataPath>/questpad.ini. Missing or partial files fall back to the defaults.
  void Init(const std::string& ini_path, const std::string& title, std::vector<ActionDef> actions,
            std::vector<SettingDef> settings = {});

  // The current value of setting `index` (Init's order); false for an unknown index.
  bool Setting(int index) const { return index >= 0 && index < (int)m_setting_values.size() && m_setting_values[index]; }

  // Optional: receives one line per menu event (gesture progress, open/close, capture start/result/timeout), so a
  // port can put QuestPad's behaviour in its session log. Call before Update.
  void SetLogger(std::function<void(const std::string&)> logger) { m_log = std::move(logger); }

  void Update(const Touch& touch, double now_seconds);

  // 0..1. Buttons are 0 or 1; triggers, grips and stick directions are analog. Always 0 while the menu is open.
  // Ports with their own stick-click gesture (the both-sticks photo) run QuestPad on the raw clicks, so the 1.5 s
  // hold still opens the menu, and hand it the clicks the game should see each frame (after the gesture). Opt-in:
  // until a port calls SetGameplayClicks, stick-click actions read the raw clicks.
  void CancelStickHold() { m_both_sticks_since = m_both_lost_at = -1; m_gesture_latched = false; }
  void SetGameplayClicks(bool left, bool right)
  {
    m_gameplay_clicks = true;
    m_game_left = left;
    m_game_right = right;
  }
  // clicks_only: read only the stick-click inputs of the action's bindings (others read 0).
  float Value(int action, bool clicks_only = false) const;
  bool Pressed(int action) const { return Value(action) > 0.5f; }
  // Convenience for a game axis built from two actions: Value(positive) - Value(negative).
  float Axis(int positive, int negative) const { return Value(positive) - Value(negative); }

  bool MenuOpen() const { return m_menu_open; }
  // Opens the menu from a port's own button (e.g. the left Menu button as pause). No-op when open.
  void Open(const char* why);
  bool HintVisible() const { return m_hint_visible; }
  // Show the panel (MenuPixels) when this is true: the menu, or the start-up hint.
  bool PanelVisible() const { return m_menu_open || m_hint_visible; }
  // True once after the panel image changed; the pixels are RGBA8, kMenuWidth x kMenuHeight, top row first.
  bool TakeMenuDirty();
  const uint32_t* MenuPixels() const { return m_pixels.data(); }

private:
  struct Binding
  {
    Input inputs[2] = {kNone, kNone};
  };
  enum class Capture { kNone, kReplace, kAdd };

  float Raw(Input input) const;
  void Load();
  void Save() const;
  void HandleMenu(double now);
  void Close(const char* status);
  void Render();
  void RenderHint();
  std::string DefaultsTag() const;
  // Rows: settings, then actions, then "Reset all" and "Save and close".
  int SettingCount() const { return (int)m_settings.size(); }
  int RowCount() const { return SettingCount() + (int)m_actions.size() + 2; }

  std::string m_ini_path;
  std::string m_title;
  std::vector<SettingDef> m_settings;
  std::vector<bool> m_setting_values;
  std::vector<ActionDef> m_actions;
  std::vector<Binding> m_bindings;
  Touch m_touch;
  Touch m_prev;
  bool m_blocked[kInputCount] = {};  // held when the menu closed; ignored until released
  bool m_gameplay_clicks = false, m_game_left = false, m_game_right = false;
  double m_both_sticks_since = -1;
  double m_both_lost_at = -1;  // when one stick click let up during a hold
  bool m_gesture_latched = false;
  bool m_menu_open = false;
  int m_row = 0;
  int m_scroll = 0;
  double m_next_nav = 0;
  double m_next_open_poll = 0;
  Capture m_capture = Capture::kNone;
  bool m_capture_armed = false;  // all inputs released since the capture started
  double m_capture_deadline = 0;
  std::string m_status;
  std::function<void(const std::string&)> m_log;
  void Log(const std::string& line) const
  {
    if (m_log)
      m_log("QuestPad: " + line);
  }
  std::string DescribeHeld() const;  // inputs currently past the release threshold, for the log
  double m_last_capture_log = 0;
  std::string m_defaults_tag;
  double m_hint_until = -1;  // set on the first Update
  bool m_hint_visible = false;
  bool m_dirty = false;
  std::vector<uint32_t> m_pixels;
};
}  // namespace questpad

// QuestPad core: bindings, ini persistence, menu logic and CPU rendering. See questpad.h.

#include "questpad.h"

#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cctype>
#include <cstring>
#include <fstream>
#include <sstream>


namespace questpad
{
namespace
{
constexpr double kMenuHoldSeconds = 1.5;
constexpr double kHoldGraceSeconds = 0.25;
constexpr double kCaptureSeconds = 6.0;
constexpr double kNavRepeatSeconds = 0.2;
constexpr double kHintSeconds = 10.0;
constexpr float kStickDeadzone = 0.12f;
constexpr float kNavThreshold = 0.6f;
constexpr float kCaptureThreshold = 0.6f;
constexpr float kReleasedThreshold = 0.3f;

constexpr const char* kDefaultsKey = "# defaults: ";
constexpr const char* kSettingPrefix = "Setting.";

struct InputInfo
{
  const char* name;
  const char* label;
};
constexpr InputInfo kInputs[kInputCount] = {
    {"A", "A"},
    {"B", "B"},
    {"X", "X"},
    {"Y", "Y"},
    {"Menu", "Menu"},
    {"LStickClick", "L Stick Click"},
    {"RStickClick", "R Stick Click"},
    {"LTrigger", "L Trigger"},
    {"RTrigger", "R Trigger"},
    {"LGrip", "L Grip"},
    {"RGrip", "R Grip"},
    {"LStickUp", "L Stick Up"},
    {"LStickDown", "L Stick Down"},
    {"LStickLeft", "L Stick Left"},
    {"LStickRight", "L Stick Right"},
    {"RStickUp", "R Stick Up"},
    {"RStickDown", "R Stick Down"},
    {"RStickLeft", "R Stick Left"},
    {"RStickRight", "R Stick Right"},
};

float Positive(float v)
{
  return v > kStickDeadzone ? std::min(1.f, v) : 0.f;
}

std::string Trim(const std::string& s)
{
  const size_t b = s.find_first_not_of(" \t\r");
  const size_t e = s.find_last_not_of(" \t\r");
  return b == std::string::npos ? std::string() : s.substr(b, e - b + 1);
}

Input ParseInput(const std::string& token)
{
  for (int i = 0; i < kInputCount; ++i)
    if (token == kInputs[i].name)
      return Input(i);
  return kNone;
}

}  // namespace

const char* InputName(Input input)
{
  return input < kInputCount ? kInputs[input].name : "None";
}

const char* InputLabel(Input input)
{
  return input < kInputCount ? kInputs[input].label : "-";
}

void Mapper::Init(const std::string& ini_path, const std::string& title, std::vector<ActionDef> actions,
                  std::vector<SettingDef> settings)
{
  m_ini_path = ini_path;
  m_title = title;
  m_settings = std::move(settings);
  m_setting_values.clear();
  for (const SettingDef& s : m_settings)
    m_setting_values.push_back(s.default_on);
  m_actions = std::move(actions);
  m_bindings.assign(m_actions.size(), Binding{});
  for (size_t i = 0; i < m_actions.size(); ++i)
    m_bindings[i].inputs[0] = m_actions[i].primary, m_bindings[i].inputs[1] = m_actions[i].secondary;
  m_pixels.assign(kMenuWidth * kMenuHeight, 0);
  m_defaults_tag = DefaultsTag();
  Load();
  Save();  // writes any actions the file was missing, so it always documents the full set
}

float Mapper::Raw(Input input) const
{
  const Touch& t = m_touch;
  switch (input)
  {
  case kA: return t.a;
  case kB: return t.b;
  case kX: return t.x;
  case kY: return t.y;
  case kMenu: return t.menu;
  case kLStickClick: return t.l_click;
  case kRStickClick: return t.r_click;
  case kLTrigger: return t.l_trigger;
  case kRTrigger: return t.r_trigger;
  case kLGrip: return t.l_grip;
  case kRGrip: return t.r_grip;
  case kLStickUp: return Positive(t.ly);
  case kLStickDown: return Positive(-t.ly);
  case kLStickLeft: return Positive(-t.lx);
  case kLStickRight: return Positive(t.lx);
  case kRStickUp: return Positive(t.ry);
  case kRStickDown: return Positive(-t.ry);
  case kRStickLeft: return Positive(-t.rx);
  case kRStickRight: return Positive(t.rx);
  default: return 0.f;
  }
}

float Mapper::Value(int action, bool clicks_only) const
{
  if (m_menu_open || action < 0 || action >= (int)m_bindings.size())
    return 0.f;
  float value = 0.f;
  for (Input input : m_bindings[action].inputs)
  {
    if (input == kNone || m_blocked[input])
      continue;
    const bool click = input == kLStickClick || input == kRStickClick;
    if (clicks_only && !click)
      continue;
    if (click && m_gameplay_clicks)
      value = std::max(value, float(input == kLStickClick ? m_game_left : m_game_right));
    else
      value = std::max(value, Raw(input));
  }
  return value;
}

std::string Mapper::DefaultsTag() const
{
  // FNV-1a over every action's id and default inputs: changes whenever a port changes its default layout.
  uint32_t h = 2166136261u;
  const auto mix = [&h](uint8_t byte) { h = (h ^ byte) * 16777619u; };
  for (const ActionDef& a : m_actions)
  {
    for (const char* c = a.id; *c; ++c)
      mix(uint8_t(*c));
    mix(a.primary);
    mix(a.secondary);
  }
  char text[16];
  std::snprintf(text, sizeof(text), "%08x", h);
  return text;
}

void Mapper::Update(const Touch& touch, double now)
{
  m_prev = m_touch;
  m_touch = touch;

  if (m_hint_until < 0)
  {
    m_hint_until = now + kHintSeconds;
    m_hint_visible = true;
    RenderHint();
    m_dirty = true;
  }
  else if (m_hint_visible && now >= m_hint_until)
  {
    m_hint_visible = false;
    m_dirty = true;
  }

  // Inputs still held from the menu (e.g. the Menu press that closed it) stay silent until released, so
  // closing the menu never pauses or fires in the game.
  for (int i = 0; i < kInputCount; ++i)
    if (m_blocked[i] && Raw(Input(i)) < kReleasedThreshold)
      m_blocked[i] = false;

  // adb: `touch <ini>.close` closes it again, saving like Menu (pause checks: the game must resume).
  if (m_menu_open && now >= m_next_open_poll)
  {
    m_next_open_poll = now + 1.0;
    const std::string request = m_ini_path + ".close";
    if (std::remove(request.c_str()) == 0)
    {
      Close("Closed over adb");
      return;
    }
  }
  // adb: `touch <ini>.open` opens the menu (headset checks and screenshots without anyone pressing the sticks).
  if (!m_menu_open && now >= m_next_open_poll)
  {
    m_next_open_poll = now + 1.0;
    const std::string request = m_ini_path + ".open";
    if (std::remove(request.c_str()) == 0)
    {
      m_menu_open = true;
      m_hint_visible = false;
      Log("menu opened (adb request)");
      m_capture = Capture::kNone;
      m_status = "Opened over adb";
      m_dirty = true;
      Render();
    }
  }

  // A stick click that lets up for a moment while both are held does not restart the 1.5 s (Eric
  // 2026-11-08: holds were lost and the menu never opened).
  const bool both = touch.l_click && touch.r_click;
  if (both)
    m_both_lost_at = -1;
  else if (m_both_sticks_since >= 0 && m_both_lost_at < 0)
    m_both_lost_at = now;
  // The grace only applies while the hold is building: once it opened or closed the menu, a release is final.
  if (!both && (m_both_sticks_since < 0 || m_gesture_latched || now - m_both_lost_at > kHoldGraceSeconds))
  {
    m_both_sticks_since = -1;
    m_gesture_latched = false;
  }
  else if (!both)
  {
    // Inside the grace: keep the hold running.
  }
  else if (m_both_sticks_since < 0)
  {
    m_both_sticks_since = now;
    Log(m_menu_open ? "both sticks held (closing in 1.5 s)" : "both sticks held (opening in 1.5 s)");
  }
  else if (!m_gesture_latched && now - m_both_sticks_since >= kMenuHoldSeconds)
  {
    m_gesture_latched = true;
    if (m_menu_open)
    {
      Close("Saved");
    }
    else
    {
      m_menu_open = true;
      m_hint_visible = false;
      m_capture = Capture::kNone;
      m_status = "Hold both sticks again, or press Menu, to save and close";
      Log("menu opened (both sticks)");
      m_dirty = true;
      // Draw it now: the port takes the dirty flag this frame, and an undrawn panel stayed blank until
      // another input (A) changed something (Eric 2026-11-08: "you then have to click A").
      Render();
    }
    return;
  }
  if (m_menu_open && !m_gesture_latched)
    HandleMenu(now);
  if (m_dirty && m_menu_open)
    Render();
}

void Mapper::Open(const char* why)
{
  if (m_menu_open)
    return;
  m_menu_open = true;
  m_hint_visible = false;
  m_capture = Capture::kNone;
  m_status = "Hold both sticks again, or press Menu, to save and close";
  Log(std::string("menu opened (") + why + ")");
  m_dirty = true;
  Render();
}

void Mapper::Close(const char* status)
{
  Log(std::string("menu closed: ") + status);
  Save();
  m_menu_open = false;
  m_capture = Capture::kNone;
  m_status = status;
  for (int i = 0; i < kInputCount; ++i)
    m_blocked[i] = Raw(Input(i)) >= kReleasedThreshold;
  m_dirty = true;
}

void Mapper::HandleMenu(double now)
{
  const auto edge = [](bool cur, bool before) { return cur && !before; };
  const int settings = SettingCount();
  const int action_rows = (int)m_actions.size();
  int act = m_row - settings;  // action index of the selected row (valid when 0 <= act < action_rows)

  if (m_capture != Capture::kNone)
  {
    if (now > m_capture_deadline)
    {
      Log("capture timed out for " + std::string(m_actions[act].label) + "; held at the end: " + DescribeHeld());
      m_capture = Capture::kNone;
      m_status = "No input pressed - unchanged";
      m_dirty = true;
      return;
    }
    if (!m_capture_armed)
    {
      bool any = false;
      for (int i = 0; i < kInputCount; ++i)
        any |= Raw(Input(i)) >= kReleasedThreshold;
      m_capture_armed = !any;
      if (m_capture_armed)
        Log("capture armed: press the new input");
      else if (now - m_last_capture_log > 1.0)
      {
        m_last_capture_log = now;
        Log("capture waiting for release of: " + DescribeHeld());
      }
      return;
    }
    for (int i = 0; i < kInputCount; ++i)
    {
      if (Raw(Input(i)) < kCaptureThreshold)
        continue;
      Binding& b = m_bindings[act];
      if (m_capture == Capture::kReplace)
      {
        b.inputs[0] = Input(i);
        if (b.inputs[1] == Input(i))
          b.inputs[1] = kNone;
      }
      else if (b.inputs[0] != Input(i))
      {
        b.inputs[1] = Input(i);
      }
      m_status = std::string(m_actions[act].label) + " = " + InputLabel(Input(i));
      Log("captured " + m_status);
      m_capture = Capture::kNone;
      m_next_nav = now + 0.4;  // the captured stick direction must not also scroll the list
      m_dirty = true;
      return;
    }
    return;
  }

  const float dy = std::abs(m_touch.ly) > std::abs(m_touch.ry) ? m_touch.ly : m_touch.ry;
  if (std::abs(dy) < kReleasedThreshold)
  {
    m_next_nav = 0;
  }
  else if (std::abs(dy) > kNavThreshold && now >= m_next_nav)
  {
    m_row = (m_row + (dy > 0 ? -1 : 1) + RowCount()) % RowCount();
    m_next_nav = now + kNavRepeatSeconds;
    m_dirty = true;
  }
  act = m_row - settings;

  const bool select = edge(m_touch.a, m_prev.a);
  const bool add = edge(m_touch.x, m_prev.x);
  if (select && m_row < settings)
  {
    m_setting_values[m_row] = !m_setting_values[m_row];
    m_status = std::string(m_settings[m_row].label) + (m_setting_values[m_row] ? ": on" : ": off");
    Log("setting " + m_status);
    m_dirty = true;
  }
  else if ((select || add) && act >= 0 && act < action_rows)
  {
    m_capture = select ? Capture::kReplace : Capture::kAdd;
    m_capture_armed = false;
    Log(std::string("capture started for ") + m_actions[act].label);
    m_capture_deadline = now + kCaptureSeconds;
    m_status = std::string("Press the new input for ") + m_actions[act].label;
    m_dirty = true;
  }
  else if (select && act == action_rows)
  {
    for (size_t i = 0; i < m_actions.size(); ++i)
      m_bindings[i].inputs[0] = m_actions[i].primary, m_bindings[i].inputs[1] = m_actions[i].secondary;
    m_status = "All actions back to defaults";
    m_dirty = true;
  }
  else if (select && act == action_rows + 1)
  {
    Close("Saved");
    return;
  }

  if (edge(m_touch.b, m_prev.b) && m_row < settings)
  {
    m_setting_values[m_row] = m_settings[m_row].default_on;
    m_status = std::string(m_settings[m_row].label) + " back to default";
    m_dirty = true;
  }
  else if (edge(m_touch.b, m_prev.b) && act >= 0 && act < action_rows)
  {
    m_bindings[act].inputs[0] = m_actions[act].primary;
    m_bindings[act].inputs[1] = m_actions[act].secondary;
    m_status = std::string(m_actions[act].label) + " back to default";
    m_dirty = true;
  }
  if (edge(m_touch.menu, m_prev.menu))
    Close("Saved");
}

std::string Mapper::DescribeHeld() const
{
  std::string held;
  char value[16];
  for (int i = 0; i < kInputCount; ++i)
  {
    const float v = Raw(Input(i));
    if (v < kReleasedThreshold)
      continue;
    std::snprintf(value, sizeof(value), "=%.2f", v);
    held += std::string(held.empty() ? "" : ", ") + kInputs[i].name + value;
  }
  return held.empty() ? "nothing" : held;
}

bool Mapper::TakeMenuDirty()
{
  const bool dirty = m_dirty;
  m_dirty = false;
  return dirty;
}

// Render and RenderHint: questpad_hivemind.cpp.

void Mapper::Load()
{
  std::ifstream in(m_ini_path);
  std::vector<std::string> lines;
  bool current = false;
  for (std::string line; std::getline(in, line);)
  {
    line = Trim(line);
    if (line.rfind(kDefaultsKey, 0) == 0)
      current = Trim(line.substr(std::strlen(kDefaultsKey))) == m_defaults_tag;
    lines.push_back(line);
  }
  // Settings are kept even when the default controls changed.
  for (const std::string& line : lines)
  {
    if (line.rfind(kSettingPrefix, 0) != 0)
      continue;
    const size_t eq = line.find('=');
    if (eq == std::string::npos)
      continue;
    const size_t prefix = std::strlen(kSettingPrefix);
    const std::string key = Trim(line.substr(prefix, eq - prefix));
    std::string value = Trim(line.substr(eq + 1));
    for (char& c : value)
      c = char(std::tolower((unsigned char)c));
    for (size_t i = 0; i < m_settings.size(); ++i)
      if (key == m_settings[i].id && (value == "on" || value == "off"))
        m_setting_values[i] = value == "on";
  }
  if (!lines.empty() && !current)
  {
    // Saved before this port's defaults changed (or before fingerprints existed): the new defaults win.
    m_status = "Default controls updated by this version";
    return;
  }
  for (std::string& line : lines)
  {
    if (line.empty() || line[0] == '#' || line[0] == ';')
      continue;
    const size_t eq = line.find('=');
    if (eq == std::string::npos)
      continue;
    const std::string key = Trim(line.substr(0, eq));
    const auto it = std::find_if(m_actions.begin(), m_actions.end(),
                                 [&](const ActionDef& a) { return key == a.id; });
    if (it == m_actions.end())
      continue;
    Binding b;
    std::stringstream values(line.substr(eq + 1));
    int slot = 0;
    for (std::string token; slot < 2 && std::getline(values, token, ',');)
      b.inputs[slot++] = ParseInput(Trim(token));
    m_bindings[it - m_actions.begin()] = b;
  }
}

void Mapper::Save() const
{
  std::ofstream out(m_ini_path, std::ios::trunc);
  if (!out)
    return;
  out << "# QuestPad controls for " << m_title << ". Edit in the headset: hold both thumbsticks in for 1.5 s.\n"
      << "# Action = Input[, Input]. Inputs: A B X Y Menu LStickClick RStickClick LTrigger RTrigger LGrip RGrip\n"
      << "#   LStickUp/Down/Left/Right RStickUp/Down/Left/Right None\n"
      << kDefaultsKey << m_defaults_tag << "\n";
  for (size_t i = 0; i < m_settings.size(); ++i)
    out << kSettingPrefix << m_settings[i].id << " = " << (m_setting_values[i] ? "On" : "Off") << "\n";
  for (size_t i = 0; i < m_actions.size(); ++i)
  {
    out << m_actions[i].id << " = " << InputName(m_bindings[i].inputs[0]);
    if (m_bindings[i].inputs[1] != kNone)
      out << ", " << InputName(m_bindings[i].inputs[1]);
    out << "\n";
  }
}
}  // namespace questpad

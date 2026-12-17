#include "forge_link.h"

#include <algorithm>
#include <fstream>
#include <sstream>

namespace forge
{
using questpad::Input;
using questpad::Touch;

namespace
{
// The same feel as QuestPad's own menu.
constexpr double kHoldSeconds = 1.5, kGraceSeconds = 0.25, kPickSeconds = 6.0;
constexpr float kPressed = 0.6f, kReleased = 0.3f;

float Raw(const Touch& t, int input)
{
  const float values[questpad::kInputCount] = {
      float(t.a), float(t.b), float(t.x), float(t.y), float(t.menu), float(t.l_click), float(t.r_click),
      t.l_trigger, t.r_trigger, t.l_grip, t.r_grip, t.ly, -t.ly, -t.lx, t.lx, t.ry, -t.ry, -t.rx, t.rx};
  return values[input];
}

bool AnyHeld(const Touch& t)
{
  for (int i = 0; i < questpad::kInputCount; ++i)
    if (Raw(t, i) >= kReleased)
      return true;
  return false;
}

std::string Trim(const std::string& s)
{
  const size_t a = s.find_first_not_of(" \t\r\n");
  return a == std::string::npos ? "" : s.substr(a, s.find_last_not_of(" \t\r\n") - a + 1);
}

std::string KeyOf(const std::string& line)
{
  const size_t eq = line.find('=');
  return eq == std::string::npos || line[0] == '#' ? "" : Trim(line.substr(0, eq));
}
}  // namespace

void Link::Init(std::string ini, std::vector<questpad::ActionDef> actions, std::function<void()> reload)
{
  ini_ = std::move(ini);
  actions_ = std::move(actions);
  reload_ = std::move(reload);
  Read();
}

void Link::Read()
{
  bound_.assign(actions_.size(), {});
  std::ifstream in(ini_);
  for (std::string line; std::getline(in, line);)
  {
    const std::string key = KeyOf(line);
    for (size_t a = 0; a < actions_.size(); ++a)
    {
      if (key != actions_[a].id)
        continue;
      std::stringstream values(line.substr(line.find('=') + 1));
      for (std::string token; std::getline(values, token, ',');)
        for (int i = 0; i < questpad::kInputCount; ++i)
          if (Trim(token) == questpad::InputName(Input(i)))
            bound_[a].push_back(Input(i));
    }
  }
}

void Link::Write(const std::string& key, const std::string& value)
{
  std::vector<std::string> lines;
  {
    std::ifstream in(ini_);
    for (std::string line; std::getline(in, line);)
      lines.push_back(KeyOf(line) == key ? key + " = " + value : line);
  }
  std::ofstream out(ini_, std::ios::trunc);
  for (const std::string& line : lines)
    out << line << "\n";
}

// The picked button replaces the first one; a second one (the other trigger, say) stays.
void Link::Bind(Input input)
{
  const auto& before = bound_[picking_];
  std::string value = questpad::InputName(input);
  if (before.size() > 1 && before[1] != input)
    value += std::string(", ") + questpad::InputName(before[1]);
  Write(actions_[picking_].id, value);
  reload_();
  Read();
}

void Link::Command(const std::string& text, double now)
{
  std::istringstream in(text);
  std::string verb, id, value;
  in >> verb >> id >> value;
  if (verb == "ready")
    ready_ = true;
  else if (verb == "open")
    open_ = true;
  else if (verb == "closed")
  {
    open_ = false;
    pick_ = Pick::kOff;
  }
  else if (verb == "set" && (value == "On" || value == "Off"))
  {
    Write("Setting." + id, value);
    reload_();
  }
  else if (verb == "reset")
  {
    for (const auto& a : actions_)
      Write(a.id, std::string(questpad::InputName(a.primary)) +
                      (a.secondary == questpad::kNone ? "" : std::string(", ") + questpad::InputName(a.secondary)));
    reload_();
    Read();
  }
  else if (verb == "bind")
  {
    const auto it = std::find_if(actions_.begin(), actions_.end(), [&](const auto& a) { return id == a.id; });
    if (it == actions_.end())
      return;
    picking_ = int(it - actions_.begin());
    pick_ = Pick::kWaitRelease;
    deadline_ = now + kPickSeconds;
  }
}

Touch Link::Filter(const Touch& t, double now)
{
  if (pick_ != Pick::kOff)
  {
    if (now > deadline_)
      pick_ = Pick::kOff;
    else if (pick_ == Pick::kWaitRelease)
      pick_ = AnyHeld(t) ? pick_ : Pick::kListen;
    else
      for (int i = 0; i < questpad::kInputCount; ++i)
        if (Raw(t, i) >= kPressed)
        {
          Bind(Input(i));
          pick_ = Pick::kOff;
          break;
        }
    swallow_ = true;
    return {};
  }
  if (swallow_)
  {
    swallow_ = AnyHeld(t);
    return {};
  }
  if (!ready_)
    return t;  // no Forge screen on this page: QuestPad's own menu opens as before
  const bool both = t.l_click && t.r_click;
  if (both)
  {
    lost_at_ = -1;
    if (held_since_ < 0)
      held_since_ = now;
    if (!held_done_ && now - held_since_ >= kHoldSeconds)
    {
      held_done_ = true;
      ++holds_;
    }
  }
  else if (held_since_ >= 0)
  {
    if (lost_at_ < 0)
      lost_at_ = now;
    if (held_done_ || now - lost_at_ > kGraceSeconds)
    {
      held_since_ = lost_at_ = -1;
      held_done_ = false;
    }
  }
  Touch out = t;
  if (both)
    out.l_click = out.r_click = false;
  return out;
}

std::string Link::Json() const
{
  std::string s = "\"panel\":" + std::to_string(holds_);
  if (!open_)
    return s;
  s += ",\"picking\":\"" + std::string(pick_ == Pick::kOff ? "" : actions_[picking_].id) + "\",\"buttons\":[";
  for (size_t a = 0; a < actions_.size(); ++a)
  {
    s += std::string(a ? "," : "") + "[\"" + actions_[a].id + "\",\"" + actions_[a].label + "\",\"";
    for (size_t i = 0; i < bound_[a].size(); ++i)
      s += std::string(i ? " / " : "") + questpad::InputLabel(bound_[a][i]);
    s += "\"]";
  }
  return s + "]";
}
}  // namespace forge

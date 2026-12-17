// The app's side of the Forge screen (the page draws it: test_tools.js). Holding both sticks asks the page to open or
// close it; the page asks back for a button change, the default buttons, or the passthrough switch.
// The bindings stay QuestPad's: changes go through its own ini (one "Action = Input, Input" line each), which the
// host then reloads, so the shared library is used as it is.
#pragma once

#include <functional>
#include <string>
#include <vector>

#include "questpad/questpad.h"

namespace forge
{
class Link
{
public:
  // reload: run Mapper::Init again, which reads the ini.
  void Init(std::string ini, std::vector<questpad::ActionDef> actions, std::function<void()> reload);

  // One word from the page: ready, open, closed, reset, "bind <action id>", "set <setting id> <On|Off>".
  void Command(const std::string& text, double now);

  // What QuestPad and the game get of this frame's input: nothing while a new button is being picked, and nothing
  // afterwards until it is let go. Both sticks at once never reach QuestPad once the page has a Forge screen.
  questpad::Touch Filter(const questpad::Touch& t, double now);

  bool IsOpen() const { return open_; }
  // JSON members for the page: how often the sticks were held, and while the screen is open the buttons.
  std::string Json() const;

private:
  enum class Pick { kOff, kWaitRelease, kListen };
  void Read();
  void Write(const std::string& key, const std::string& value);
  void Bind(questpad::Input input);

  std::string ini_;
  std::vector<questpad::ActionDef> actions_;
  std::vector<std::vector<questpad::Input>> bound_;  // per action, as in the ini
  std::function<void()> reload_;
  bool ready_ = false, open_ = false, swallow_ = false, held_done_ = false;
  double held_since_ = -1, lost_at_ = -1, deadline_ = 0;
  unsigned holds_ = 0;
  Pick pick_ = Pick::kOff;
  int picking_ = -1;
};
}  // namespace forge

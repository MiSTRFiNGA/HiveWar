// Tests for forge_link with the real QuestPad code. Desktop: python quest/tools/test_forge_link.py
#include "forge_link.h"

#include <cstdio>
#include <fstream>
#include <sstream>

using questpad::Touch;

namespace
{
int failures = 0;
void Check(bool ok, const char* what)
{
  std::printf("%s %s\n", ok ? "PASS" : "FAIL", what);
  failures += !ok;
}
bool Has(const std::string& text, const char* part) { return text.find(part) != std::string::npos; }
}  // namespace

int main(int, char** argv)
{
  const std::string ini = argv[1];
  {
    std::ofstream old(ini);  // a file saved by the app before this screen
    old << "# old\nSetting.CheatInvincible = On\nSetting.Passthrough = Off\n";
  }
  const std::vector<questpad::ActionDef> actions{{"Fire", "Tap", questpad::kRTrigger, questpad::kLTrigger},
                                                 {"Pause", "Pause", questpad::kY, questpad::kMenu}};
  questpad::Mapper pad;
  const auto load = [&] { pad.Init(ini, "Test", actions, {{"Passthrough", "Room", true}}); };
  load();
  forge::Link link;
  link.Init(ini, actions, load);
  double now = 1;
  const auto frames = [&](const Touch& t, double seconds) {
    for (double end = now + seconds; now < end; now += 1 / 72.)
      pad.Update(link.Filter(t, now), now);
  };
  Touch none, sticks, grip, y, trigger;
  sticks.l_click = sticks.r_click = true;
  grip.r_grip = 1;
  y.y = true;
  trigger.r_trigger = 1;

  Check(!pad.Setting(0), "an old file keeps its passthrough switch");
  frames(none, 0.1);
  frames(sticks, 1.7);
  Check(pad.MenuOpen() && Has(link.Json(), "\"panel\":0"), "without a Forge screen the old menu opens");
  frames(none, 0.1);
  frames(sticks, 1.7);
  frames(none, 0.5);
  Check(!pad.MenuOpen(), "and closes");

  link.Command("ready", now);
  frames(sticks, 1.0);
  frames(none, 0.1);  // a click that lets up for a moment
  frames(sticks, 0.6);
  Check(link.Json() == "\"panel\":1" && !pad.MenuOpen(), "a held pair of sticks asks for the Forge screen instead, once");
  frames(sticks, 3);
  Check(link.Json() == "\"panel\":1", "holding on does not ask again");
  frames(none, 0.5);
  frames(sticks, 0.5);
  frames(none, 0.5);
  Check(link.Json() == "\"panel\":1", "a quick click of both is not a hold");

  link.Command("open", now);
  Check(Has(link.Json(), "[\"Fire\",\"Tap\",\"R Trigger / L Trigger\"],[\"Pause\",\"Pause\",\"Y / Menu\"]"), "the buttons are listed");
  link.Command("bind Pause", now);
  frames(trigger, 0.3);
  Check(Has(link.Json(), "\"picking\":\"Pause\"") && Has(link.Json(), "\"Y / Menu\""), "the trigger that clicked is not taken as the answer");
  frames(none, 0.1);
  frames(grip, 0.2);
  Check(Has(link.Json(), "\"R Grip / Menu\"") && Has(link.Json(), "\"picking\":\"\""), "the next button pressed is");
  Check(!pad.Pressed(1), "and it does nothing until let go");
  frames(none, 0.1);
  frames(grip, 0.1);
  Check(pad.Pressed(1), "then it works");
  frames(none, 0.1);
  frames(y, 0.1);
  Check(!pad.Pressed(1), "and the old one no longer does");
  frames(none, 0.1);
  link.Command("bind Pause", now);
  frames(none, 6.5);
  frames(y, 0.2);
  Check(Has(link.Json(), "\"R Grip / Menu\""), "no answer in six seconds changes nothing");
  frames(none, 0.1);

  link.Command("set Passthrough On", now);
  Check(pad.Setting(0), "the passthrough switch");
  {
    questpad::Mapper again;
    again.Init(ini, "Test", actions, {{"Passthrough", "Room", true}});
    Touch t = grip;
    again.Update(t, now);
    Check(again.Setting(0) && again.Pressed(1), "both are there after a restart");
  }
  link.Command("reset", now);
  Check(Has(link.Json(), "\"Y / Menu\"") && pad.Setting(0), "all back to normal leaves the switch alone");
  link.Command("bind Nothing", now);
  link.Command("", now);
  Check(Has(link.Json(), "\"picking\":\"\""), "nonsense is ignored");
  return failures != 0;
}

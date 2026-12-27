---
type: game-documentation
title: HiVE WAR
description: Canonical source of truth for HiVE WAR — status, spawn mix, developer rules, and APK/Pages.
status: playable-in-development
version: 0.9.1
updated: 2026-12-27
tags: [game, hivemind, webgame, documentation]
---

# ⚔️ HiVE WAR — source of truth

**This file is the only live document for HiVE WAR.**
`HIVEWAR_STATUS_ROADMAP.md`, `RESUME.md`, boards, and empire memory are pointers or history.
If they disagree with this file, this file wins. Update this file in place when the game, APK, Pages, or open work changes.

| | |
|---|---|
| **Version** | `0.9.1` (the 3D city). The public website still has the old flat `0.3.10`. |
| **Master path** | `D:\Dev\HiveWar` — edit here only |
| **Game files** | `index.html` (rules, FORGE, run loop) and `city/` (the 3D picture and sound, built into `city3d.js` with `node city/build.mjs`) |
| **Launcher** | `Launch HiVE War.bat` (never `file://`) |
| **GitHub** | https://github.com/MiSTRFiNGA/HiveWar (public, Pages on `master`) |
| **Pages** | https://mistrfinga.github.io/HiveWar/ |
| **Phone app** | `HiVE-WAR-0.9.1.apk`, id `com.empiregames.hivewar.city`, in `Desktop\Apk` and `D:\Drive\Dev\My Games\Phone\HiVE War` |
| **Quest app** | `HiVE-WAR-Quest-0.9.1.apk`, id `com.eric.hivewar.vr.city`, on Eric's headset since 2026-12-27 and in Quest Ports' `_APKs` |
| **Not in git** | `assets/city` (city models and sounds), `art_src/city3d`, `assets/SFX/firework-*.mp3`. **A fresh clone does not run without them** |
| **Genre** | Lane / corridor shooter (refs: Real War, Z Route). |
| **Not** | HiVE SWARM (`D:\Dev\HiveSwarm`) is the 360° survivors-like. Borrow a *behaviour* from it; do not edit that repo from this lane. |

**Owner last human verdict (2026-08-05):** "getting fun."

**Do not** rebuild CrazyGames / Poki (`python build.py`) until the owner asks.

---

## 1. How to run and verify

```bat
Launch HiVE War.bat
```

```powershell
cd D:\Dev\HiveWar
python regen_extract.py
node _headless_harness.js          # crash detector — SIM ENDED clean is not a play bot
python qa/_verify_0_3_5_cast.py    # roster / sheet / SFX wiring
python -m unittest discover -s qa -v
```

Bump `GAME_VERSION` **and** `sw.js CACHE_VERSION` together.

---

### Asset review page

Double-click `Asset Review.bat` (or `pythonw tools/art_review.py`) for **http://127.0.0.1:3466**, laid out like
the Zelda II and Cul-de-Sac Siege pages: one row per game asset with the art the game uses now and Approve /
Disapprove (Disapprove asks why). Concepts and 3D models for the Quest build get the same buttons when they arrive.
Verdicts are saved in `art_review/catalog.json` and the history in `art_review/feedback.jsonl`, both in this repo.
`python tools/build_art_catalog.py` rescans the game for its images (keeps every verdict; new art is added,
removed art is marked missing). Shipped images the code never names are listed under "Unused".
Tests: `python -m pytest tools/test_art_review.py tools/test_build_art_catalog.py`.

Layout (Eric's rule for every game, 2026-12-16): section tabs, art first, an "Awaiting approval" tab that jumps there,
playtest marks last. Click any picture to open it large: animations play, drag turns through the drawn directions (the
undrawn ones are named), wheel or pinch zooms. The characters are drawings; a true all-round view needs a 3D model.
`tools/art_review.py`, `asset_viewer.js` and `test_art_review.py` are SHARED with Skull Crush and HiVE SWARM (taken from
SkullCrush 0b5995f): don't edit them here, ask that project. HiVE WAR's settings are in `art_review/page.json`.

### New art and how it gets in (2026-12-16)

Proposals go in `art_review/concepts` and the asset page. Once Eric approves one, `python tools/promote_art.py <key>` puts
it in the game and moves the art it replaces to `art_src/eric_personal` (kept for Eric, never in a build). In the game now:
the re-cut soldier, the redrawn Cyber Mutant, Mutant Enforcer and Zombie Colossus, and two Xenoids of our own design,
mantis and beetle (`ANIM[0]` and `ANIM[0].alt`: half the crowd each). Renders in `art_src/original_creatures`, cut by
`tools/cut_creatures.py`. Also ours now: the burrower and the winged one (`burrower`, `subterra_scan`, `winged`,
`xenoptera_fly`) and the level 10 boss, renamed **Brood Queen** (`assets/queen_widow.png`, 8 moving frames). Inside the code
and in saves she is still `boss.alienQueen` / `boss:queen`; `migrateForgeValues` renames old saved pages. The Maw guards
level 4 and the Reaper level 7 (Eric, 2026-12-16); the Praetorian has the rest. `BOSS_KINDS` in index.html holds each boss,
`BOSS_ATTACKS` each attack; they keep their level's `bossHp` and damage. The Maw spits where the squad stands (move away),
the Reaper cuts in from both walls. FORGE's boss list can move the two to other levels.
Eric's taste: queens huge, scary and dark, never cute; for level art keep his original pictures and only take the star off.
`tools/unstar.py` does that by subtracting the see-through star, so the painting under it comes back.
To see art in a level without a headset: `python quest/tools/preview.py --level 5 --times 4 --js "HiveTest.drop.enemy(0, 3)"`.
Level 10's background is ours too now (the hive's stone heart, 2026-12-24). Still a little like the film creature: the ribbed walls and
floors of levels 1, 2, 4, 7, 8, 10 and Wall_Hive01/Tile_Hive01.

### WAR FORGE: items, spawning, cheats and the button menu

`test_tools.js`, in the Zelda Forge format Eric set for every game on 2026-12-16 (`D:/Drive/AI/_shared/ZELDA_FORGE_STANDARD.md`).
Headset: hold both sticks 1.5 s. Computer/phone: **F4** or the **+** button above FORGE's. The game waits while it is open.
- **SPAWN** (opens first): all 17 enemies (1, 5 or 20 at a time), the Praetorian and the three queens, 14 weapons and 7 other
  items, each with its picture; under them, in the headset, the button menu (click one, press the new button).
- **ITEMS**: 14 weapons and 7 power-ups on/off. The squad carries one gun: the last one switched on is in hand; all off gives
  the old gun back. Magnet and Overclock show a plain sign: the game has no icon for them.
- **CHEATS**: can't die, squad, one-hit, credits, only what I spawn, the tabletop's room switch, and the HiVE FORGE editor.
No teleport: HiVE WAR has no map. Needs FORGE on the page. The headset app remembers cheats; items start off at each launch.
The app's half is `quest/cpp/forge_link.*`: it writes QuestPad's own ini, so the shared library is untouched; QuestPad's old
menu opens only if the page has no Forge screen. Tests: `python qa/quest_bridge_test.py`, `python quest/tools/test_forge_link.py`.

### Quest (native app)

`bash quest/build_quest.sh` builds **HiveWarVR.apk** (`com.eric.hivewar.vr`) into `D:/Dev/QuestPorts/_APKs/_Drop`
with a copy in `D:/Dev/QuestPorts/_APKs/HiVE WAR` (`INSTALL=1` also installs). Same shell as Cul-de-Sac Siege (the Quest reference): the game ships in the APK and
runs on the headset in a WebView; controls go through QuestPad (hold both sticks: WAR FORGE).
`quest.js` (input bridge) and `quest_scene.js` (3D scene feed) are the page side and do nothing outside the app
(on desktop, `index.html?quest` turns them on for tests: `QuestPlay.sim({...})`, `QuestScene.lastFrame`).
Controls: the right controller is your finger (point at the screen, trigger or A taps); not pointing, the trigger
taps the middle outside a run (start / continue); left stick steers; B back; Y pause; **right stick click cycles
the view: chase -> tabletop -> first person -> flat screen** (chase is the default; the choice is remembered).
**One game (Eric, 2026-12-26):** the 3D city is HiVE WAR. The plain address opens it; `?flat` shows the old flat picture and is kept for tests only. Builds: `VERSION=x.y.z bash quest/build_quest.sh` and `bash tools/build_city_apk.sh x.y.z`; both apps are called "HiVE WAR" and keep their `.city` ids. `assets/city` is not in git, so a clone or the website cannot run the city without them. Pushing `master` also republishes the public website; Eric said no to that on 2026-12-26.

**Sticks (0.7.1):** rounds start in VR; left stick left/right steers, right stick up/down zooms between the high view and the lead soldier's eyes.

**Snapshot markup** (Zelda 1 standard, `D:/Dev/QuestPorts/docs/SNAPSHOT_MARKUP_STANDARD.md`; `quest/cpp/snapshot_markup.*` + `snapshot_host.*` copied from Cul-de-Sac): quick click of both sticks = photo, game pauses; right ray + trigger draws, trigger on a swatch picks the colour, left stick zooms/pans, right stick = brush size, B = undo, SAVE / DELETE resume. Files: `files/logs/markup/<title> NNNN marked.png` + `raw.png`; `python D:/Dev/QuestPorts/tools/pull_quest_logs.py <package>` pulls them. Test over adb: `echo open|save|delete > files/markup_cmd`.

Views: menus, shop and debrief always show the flat screen. In a run:
- **Chase** (default): a high camera behind the squad, the lane rising ahead to the hive (feel reference: Eric's
  Short `MQWiMgd9eg0`; all art is ours).
- **Tabletop**: the corridor on a board with low walls, **in your own room** (passthrough). Cheats menu ->
  *Passthrough on the tabletop* switches the room off; without the extension the sky shows instead.
- **First person**: you stand in the squad's front row looking up the lane.

`quest_scene.js` sends the lane as straight and linear (`laneY = 960 - (960 - y) * 1.5`), so floor, gates, enemies and
bullets move together; `quest/cpp/scene3d.cpp` draws it: leaning cutouts with a coloured ring (cyan ours, red horde,
orange tough), layered tanks, font labels ("+N" pops, counts), boss bar. `scene_setup.h` holds the per-view framing.
Geometry is built once per frame (`Prepare`) and drawn per eye. WAR FORGE's cheats page opens **FORGE**.

**Preview without a headset:** `python quest/tools/preview.py --level 4 --times 24,60 [--boss] [--keep]` plays the
real game in a headless browser, feeds the real renderer on the desktop, and writes `<n>_flat/_chase/_table/_fp.png` to
`quest/build/preview/`. Passthrough shows as plain grey there.

**Horde** (`BAL.horde` in `index.html`, all platforms): packs of one-hit enemies from the first second; leftover damage
carries to the next body; each body costs one soldier, and every `recruitEvery x level` kills earns one back; the lane
is cleared when a boss lands. Test: `python regen_extract.py && node qa/_horde_test.js 8` (a simple bot, no cheats).

**Level art:** `assets/env/L*` was cut from concept sheets with margins, frame lines and captions still on it, which
tiled as a white grid. `tools/trim_env_art.py` crops them (crop only; running it twice is safe). Run it, with a new
entry, when a sheet cut is replaced.

Status 2026-12-16: checked on the headset, unworn, level 1 (`qa/evidence/quest_2026-12-16_headset_all_views.jpg`): chase, tabletop, first person and flat all draw correctly at 70-72 fps in play; tabletop passthrough shows the room and its cheat-menu switch swaps in the sky; holding both sticks opens the cheat menu and the FORGE row (first in the list) opens and closes the editor. The chase lane stands in a landscape: the level's floor carries on outside the walls and fades into haze, under an unmirrored skyline (`BuildLand`, `kSkyline` in `scene3d.cpp`; `qa/evidence/quest_2026-12-16_headset_landscape_forge_first.jpg`, still 71-72 fps). Horde test passes levels 1-8, bridge test `qa/quest_bridge_test.py` passes. Not checked on the headset: levels 2-10, boss fights in the 3D views, long sessions, comfort while worn. Level 9 may be too hard (the test bot died after 18 s); level 10 was not reached.

2026-12-25: installed with the eight new level pictures; levels 3, 4, 6, 8, 9 and 10 checked on the headset, unworn, chase view, 70-72 fps (`qa/evidence/quest_2026-12-25_new_level_pictures.jpg`). Still to do at the next build: Eric's alien loading logo (`D:/Drive/AI/_shared/NEW_GAME_CHECKLIST.md`, row A4b).

## 2. Roster (0.3.5)

`pickKind()` walks **every** `EDIT.kinds` row gated by `minLvl`. Through 0.3.4 it hard-looped `k < 6`, so kinds 6–13 (Swarm names, old 4-frame strips) **never spawned**.

| kind | Name | minLvl | Walk |
|---:|---|---:|---|
| 0 | Xenoid | 1 | Swarm biomorph SW/S/SE |
| 1 | Eldritch Sponge | 2 | War `eldritch_ooze` (unique) |
| 2 | Cyber-Mutant | 2 | Swarm cyber_mutant SW/S/SE |
| 3 | Xenoptera | 4 | War `xenoptera_fly` |
| 4 | Subterra | 6 | War `subterra_scan` |
| 5 | Psychoid | 3 | Swarm psychoid SW/S/SE |
| 6 | Shambler | 1 | Swarm shambler SW/S/SE |
| 7 | Runner | 2 | Swarm runner SW/S/SE |
| 8 | Crawler | 3 | Swarm crawler SW/S/SE |
| 9 | Brute | 5 | Swarm brute SW/S/SE |
| 10 | Armored Dead | 4 | Swarm armored_dead SW/S/SE |
| 11 | Necro Node | 6 | Swarm necro_node SW/S/SE (spd 22 so it actually walks the corridor) |
| 12 | Mutant Enforcer | 7 | Swarm mutant_enforcer SW/S/SE |
| 13 | Zombie Colossus | 8 | Swarm zombie_colossus SW/S/SE |
| 14 | Hive Slime | 3 | Swarm slime SW/S/SE (3-frame) |
| 15 | Node Spawn | 5 | Swarm node_spawn SW/S/SE |
| 16 | Rotter | 7 | Swarm rotter SW/S/SE |

Facing: `e.lane < -0.16` → SW, `> 0.16` → SE, else S. Sheets live in `assets/swarm/{stem}_walk_{s,se,sw}.png`.

War guns keep rifle/MG/lightning/grenade. Swarm ports (Pulse Carbine, Heat Seeker, Breach Laser, Storm Arc, Nova Shell, Toxin Injector) use Swarm `pulse/seeker/beam/chain/nova/poison` samples. Flamethrower uses `flame_loop`. FORGE v5 refreshes saved weapon sfx.

`assets/weapon_icons.png` is a **14-cell** 128px strip (1792×128, magenta keyed). Cells 0–4 are the original pixel guns; 5–13 are the missing ladder art (Flamethrower through Toxin). HUD `wpnIcon` sizes itself from `WEAPONS.length` (`1400%` strip, position `i * 100 / 13`). FORGE wrap is 14 frames. Gate draw already sliced by `width/height`.

Queen stays out of the fodder roster. Praetorian stays the guardian of every level but 4, 7 and 10 (`PRAET` idle/attack/death).

---

## 3. Developer / AI rules

- **One agent on `index.html` at a time.**
- Never `git checkout -- index.html`.
- `art_src/` is **build-time** for this game (Gemini source). Do not ship it in the APK. Runtime art is `assets/` (including `assets/swarm/`).
- One versioned APK on the desktop shelf. Archive the rest.
- `SIM ENDED clean` proves the sim did not throw. It is not a playtest.

| Agent | Lane |
|---|---|
| Grok | Art / SFX / APK / publish / this doc |
| Codex | Do not open unless assigned |
| Claude | Design review + verification |
| Eric | Play, store uploads, portal submit |

---

## 4. Change record

### 2026-12-27 — Claude · v0.9.1 · weapons, vehicles, side attacks, new screens

From Eric's playtest of 0.8.0. Code is in `city/`:
- **Barriers** (`index.html`, `bonus.js`): the reward and the show come as the squad crosses the line, not after it has passed.
- **14 weapons** (`arms.js`, `streaks.js`, `sound.js`): each has its own look, sound and effect. Examples: the nova pulls enemies in and
  bursts, the toxin leaves a cloud, the storm forks, the laser is one steady beam. In narrow-beam guns the squad also fires rifles.
- **Vehicles** (`cars.js`): stand in the road, take damage, blow up and flip off the side. They use `car_*.bin/.jpg` when present, else wrecks.
- **Enemies** also come from the sides and side streets (`swarm.js`, `street.js`). Bosses walk in from the top.
- **Orbs**: about 33 to 42 on level 3 in a 36 second bot round (3 to 6 before).
- **Screens** (`screens.js`): power pick, level clear, armory, end and pause.
- No Alien mod: it was built for 0.9.0 and taken out again in 0.9.1.

Checked: horde, knobs, packaging and Quest bridge tests pass. On the headset, unworn: alien, logo, menu with no black gap; 70-74 fps on
levels 1 and 3 with more than 300 enemies, with 0-11 late frames a second; left stick steers and right stick zooms (simulated sticks).
Not checked: a real phone, real controllers, sound by ear, bosses and levels 4 to 10 on the headset, a full campaign.
`_chain_test.js`, `_perk_test.js`, `_progress_test.js` and `_queen_test.js` cannot run: `_headless_harness_stub.js` is missing.

**3D guns and vehicles: stopped at Eric's word on 2026-12-27. Do not restart without a new go from Eric.**

| Piece | State |
|---|---|
| `gun_5` flamethrower, `gun_7` rocket launcher, `gun_11` storm arc | Model done in colour, about 2,200 triangles, in `assets/city` |
| `gun_0` blaster | Model done but its paint came out grey: make it again from its picture |
| Guns 1, 2, 3, 4, 6, 8, 9, 10, 12, 13 | Picture only, no model |
| `car_sedan`, `car_pickup`, `car_truck`, `car_bus` | Picture only, no model. The game shows wrecks until they exist |

None are in the game: no code puts a gun model in a soldier's hands, and Eric has not approved any of them. The vehicles would load by name.
Pictures, scripts and raw models: `art_src/city3d/guns_in_progress` in the worktree `.claude/worktrees/adoring-nash-938dfc` (not in git);
full models are beside it in `art_src/city3d/models`. The scripts still point at an old temporary folder: change that path before running them.
Steps: `to3d.py` (picture to 3D, waits its turn on the graphics card), `export.sh` (turn and shrink), `sat.py` (finds grey paint).

**Open for Eric:** approve the guns above. Whether `assets/city` may go in this public repo. Whether to keep the new tank.

### 2026-12-16 — Claude · Quest rework after Eric's playtest

Eric: "it looks horrible ... things are not lined up, I don't see hardly any enemies". Horde spawner on all platforms,
chase camera (default), tabletop passthrough, linear lane and reworked 3D renderer, sheet margins trimmed off the level
art, brighter enemies and calmer floor in the flat game, FORGE in the Quest cheats menu. Details in section 1.
The first horde balance made the level 1 boss unbeatable for the test bot (its invincibility during bosses hid that);
fixed with recruits and an empty lane when the boss lands, and the test no longer cheats.

### 2026-08-22 — Grok · v0.3.10 · crawler was two animals

Played locally: lane-edge Crawler used a skeletal quadruped while south was a skull hopper. SE/SW now copy the hopper walk. Colossus lanes already tank from 0.3.9.

### 2026-08-22 — Grok · v0.3.9 · live-play colossus identity

Played 0.3.8 locally. HUD guns match names. Lane-edge Colossus still used the skull-and-saw SE/SW sheets. Those walks now copy the front tank strip so every lane is the same giant.

### 2026-08-22 — Grok · v0.3.8 · 14 gun icons + leftover sprite frames

- Generated + keyed nine missing weapon icons and appended them to `assets/weapon_icons.png` (cells 5–13: Flame, Rail, Rocket, Pulse, Seeker, Breach, Storm, Nova, Toxin). HUD/FORGE now treat the strip as 14 cells.
- Runner `walk_s` frame 0 had a headless torso — replaced with a full-body opposite-contact pose.
- Colossus `walk_s` frame 1 was cropped at the waist — replaced with a full-body mid-step. SE/SW frame 3 were half-bodies — replaced.
- Recopied Swarm `runner` / `zombie_colossus` SW/S/SE walks into `assets/swarm/`.
- Honest leftovers: War colossus **S** is the tank giant; **SE/SW** are still the skull-and-saw body (same name, two silhouettes on the lane edges). New icons 5–13 are painted vs pixel 0–4. Necro Node frame 0 is a smaller pulse, not a crop.

### 2026-08-22 — Grok · v0.3.7 · Swarm weapon port

Added Pulse Carbine, Heat Seeker (homing), Breach Laser (pierce), Storm Arc (chain jumps), Nova Shell (blast), Toxin Injector (DoT) to the corridor ladder with Swarm SFX. Flamethrower uses flame_loop. Twin Plasma `rof:10` is **10 volleys per second** (2 pellets each), not a “10 rounds” card. No Giant Rounds.

### 2026-08-22 — Grok · v0.3.6 · crop blanks, revert gun SFX

- Draw crops each walk sheet to the opaque union so 256px cell padding (and leftover scrap on cyber_mutant) does not render as empty glass. Packed Swarm `walk/idle/attack` sources, recopied SW/S/SE into `assets/swarm/`.
- Weapon fire samples reverted to the pre-0.3.5 War pool (`gun` / `mg` / `lightning01|02` / `grenade`). `FORGE_ENTITY_VERSION = 4` clears saved pulse/nova/beam names. Enemy attack/die SFX stay Swarm.

### 2026-08-21 — Grok · v0.3.5 · Swarm cast + SFX on the corridor

Owner: add Swarm characters to War, SW/S/SE only, give War enemies their anims, bring weapon/enemy sounds, APK on the desktop shelf.

- Copied 42 walk sheets (`14 stems × s/se/sw`) into `assets/swarm/`.
- Copied Swarm weapon + enemy attack/die mp3s into `assets/SFX/`.
- `pickKind` / `pctShare` use `kindCount()` (all 17 kinds), not `k < 6`.
- New kinds 14–16: Hive Slime, Node Spawn, Rotter. Entity ids in `entityDefaults()`.
- `animFace` + `animSheet` pick SW/S/SE; Xenoid/Cyber/Psychoid use Swarm walks; Eldritch/Xenoptera/Subterra keep War loops.
- `FORGE_ENTITY_VERSION = 3` clears stale per-kind/weapon sfx on migrate.
- Tests: `python qa/_verify_0_3_5_cast.py` 7/7. `node scripts/check_index_syntax.mjs` OK. `node _headless_harness.js` → `SIM ENDED clean` (L1 death with 1-soldier opener is the crash detector, not a campaign clear).
- APK `HiveWar-0.3.5.apk` 33.65 MB. Unzip-read `GAME_VERSION = 0.3.5`. 42 swarm walks inside the package. 0.3.4 moved to `_APKs\Archive`.
- Git **`8d8f779`** `feat: Swarm cast SW/S/SE walks, SFX, and spawn mix (v0.3.5)` pushed `origin/master`.

### Older

See git `bbbfcf0` (0.3.0 full Swarm strips that never spawned) through `8462322` (0.3.4 forge tooltips) and `HIVEWAR_STATUS_ROADMAP.md` for 2026-07 history.

---

## 5. Alien franchise reference library on `E:\` (study only — added 2026-12-26)

Eric has **21 verified playable Alien / Aliens / AvP games** wired into LaunchBox under the top-level **Alien** section (`E:\emu\LaunchBox\Data\Playlists\Alien.xml`) for studying corridor shooter pacing, light-gun feedback, weapon feel, bio-mech lighting, and boss design (**study only — never rip or copy copyrighted art, audio, or code**). Full 45-title checklist + exact paths: `D:\Tests\LaunchBox_Audit\ZELDA_AND_ALIEN_SECTIONS.md` (also indexed in `.claude` project memory `alien-reference-games.md`).

- **Arcade / Light-Gun / Corridor Shooters (top HiVE WAR refs):** `Aliens Extermination` (`E:\emu\LaunchBox\Games\Tekno Parrot\Extracted\Aliens Extermination\Aliens Extermination\aliens\DATA\aliens dehasped.exe`), `Aliens Armageddon` (`...\Aliens Armageddon\game`, TP `Patreon=true`), `Alien³: The Gun` (`Games\Arcade\alien3.zip`), `Aliens` (`Games\Arcade\aliens.zip`), `Alien vs. Predator` (`Games\Arcade\avsp.zip`).
- **Action / FPS / Atmosphere / Console / Fangames:** `Alien Resurrection` PC Recomp (`E:\emu\QuiverLauncher\Apps\AlienResurrection-AlienResurrectionRecompiled\Alien_Resurrection_Recompiled.exe`), `Aliens: Infestation` NDS (`Games\Nintendo DS\Aliens - Infestation (USA) (En,Fr,De).nds`), `AvP` Jaguar (`Games\Atari Jaguar\Alien vs Predator (1994).jag`), `AvP: Requiem` PSP (`Games\Sony PSP\Aliens vs. Predator - Requiem (USA).cso`), `Alien: Isolation` + `Last Survivor` (Windows/Epic), `Alien³` (NES, SNES, Genesis ×2, Master System), `AvP` (SNES), `Aliens: Alien 2` (MSX `.rom`), `Alien` (Atari 2600), and OpenBOR `Aliens.vs.Predator.PAK` / `Aliens_Clash` (`E:\emu\-=OpenBOR=-\Paks\`). RetroArch: `E:\emu\LaunchBox\Emulators\RetroArch\retroarch.exe`.

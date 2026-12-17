"""Runs the page with a stand-in for the Quest app (window.QuestNative) and checks the bridge:
the hidden flat picture is not painted in a 3D view, holding both sticks opens the WAR FORGE screen, and its items, spawning, cheats and button menu work.

    python qa/quest_bridge_test.py [--shot folder/forge]
"""
import argparse
import functools
import http.server
import pathlib
import threading

from playwright.sync_api import Page, sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
FAKE_APP = """window.__pad = { focused: 1, view: 3, panel: 0, room: 1 }; window.__scenes = 0; window.__asked = [];
window.QuestNative = { pad: () => JSON.stringify(window.__pad), world() {}, forge(text) { window.__asked.push(text); }, scene(text) { window.__scenes++; window.__frame = text; } };"""
START = """() => { window.__draws = 0; const paint = cx.drawImage.bind(cx);
  cx.drawImage = (...a) => { window.__draws++; return paint(...a); };
  G.level = 3; levelStart(); G.state = 'play'; FORGE_DBG.invincible = true; }"""
FORGE = """() => { const f = document.getElementById('forge'), x = f.querySelector('#forgeHead .x').getBoundingClientRect();
  return { open: f.classList.contains('open'), fits: x.width > 0 && x.right <= innerWidth }; }"""


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args) -> None:
        pass


def step(page: Page, change: str) -> dict:
    """Changes the pad, lets the game settle, then counts what was painted and sent for a second."""
    page.evaluate(f"() => {{ Object.assign(__pad, {change}); }}")
    page.wait_for_timeout(700)
    page.evaluate("() => { __draws = 0; __scenes = 0; }")
    page.wait_for_timeout(1000)
    return page.evaluate("() => ({ draws: __draws, scenes: __scenes })") | page.evaluate(FORGE)


def test_tools(page: Page) -> dict[str, bool]:
    """The QuestPad "Give" switches and every drop of the spawn tool, in a quiet level."""
    page.evaluate("() => { G.weapon = 1; G.perks = {}; HiveTest.wear(4, true); HiveTest.perk('Shield Matrix', true); }")
    on = page.evaluate("() => ({ w: G.weapon, p: G.perks['Shield Matrix'] })")
    page.evaluate("() => { HiveTest.wear(11, true); HiveTest.perk('Shield Matrix', false); }")
    last = page.evaluate("() => ({ w: G.weapon, p: G.perks['Shield Matrix'] })")
    page.evaluate("() => { HiveTest.wear(4, false); HiveTest.wear(11, false); }")
    off = page.evaluate("() => G.weapon")
    drops = page.evaluate("""() => { const d = HiveTest.drop, out = {}; FORGE_DBG.pause = true; d.clear();
      WEAPONS.forEach((w, i) => d.weapon(i)); out.weapons = gates.length === WEAPONS.length; d.clear();
      out.enemies = CODEX.every((c, i) => { d.clear(); d.enemy(i, 5); let n = 0; enemies.each(e => { if (e.kind === i && Number.isFinite(e.x + e.y + e.hp + e.r)) n++; }); return n === 5; });
      d.clear(); d.orbs(1, 3); let orbs = 0; pickups.each(() => orbs++); d.roller(true); out.items = orbs >= 3 && rollers.length === 1;
      const level = G.level; d.boss('queen'); out.queen = !!G.boss && G.boss.queen && G.level === level;
      d.boss('praetorian'); out.guardian = !!G.boss && !G.boss.queen; d.clear(); FORGE_DBG.pause = false;
      d.weapon(4); const g = gates[gates.length - 1]; gatePass(g); out.gun = G.weapon === 4;
      const rank = G.meta.vehicleDrop; d.tank(); update(0.05); update(0.05); out.tank = G.vehicleT > 0 && G.meta.vehicleDrop === rank;
      G.meta.endless = false; d.boss('queen'); bossKill(); out['queen without unlocking endless'] = G.boss.dead && !G.meta.endless; d.clear();
      G.state = 'shop'; G.meta.dmg = 3; G.credits = 777; d.enemy(0, 5); d.boss('queen');
      out['nothing outside a level, upgrades kept'] = G.state === 'shop' && G.meta.dmg === 3 && G.credits === 777;
      G.state = 'play'; G.weapon = 9; G.perks = { Magnet: 2 }; HiveTest.wear(4, true); HiveTest.perk('Magnet', true); startRun('campaign'); HiveTest.wear(4, false); HiveTest.perk('Magnet', false);
      out['no leftovers in the next run'] = G.weapon === 0 && !G.perks.Magnet;
      const old = migrateForgeValues({ codexPages: [{ link: 'boss:queen', title: 'Alien Queen', body: 'x' }, { link: 'enemy:0', title: 'Mine' }],
        entities: [{ id: 'boss.alienQueen', label: 'Alien Queen', scale: 1.5 }] });
      const row = old.entities.find(e => e.id === 'boss.alienQueen');
      out['an old save shows the Brood Queen and keeps the rest'] = old.codexPages[2].title === 'Brood Queen' && old.codexPages[2].body === 'x'
        && old.codexPages[3].title === 'Mine' && row.label === 'Brood Queen' && row.scale === 1.5;
      d.boss('maw'); out['the Maw can be dropped'] = bossPicture(G.boss) === IMGS.queenMaw && G.boss.maxhp === EDIT.bossHp[G.level - 1]; d.clear();
      const added = old.codexPages.map(p => p.link);
      out['an old save gains the Maw and the Reaper, once'] = added.join() === 'boss:maw,boss:reaper,boss:queen,enemy:0' && migrateForgeValues(old).codexPages.length === 4
        && old.entities.find(e => e.id === 'boss.maw').bossLevel === 4 && old.entities.find(e => e.id === 'boss.reaper').bossLevel === 7;
      d.boss('queen'); out['the Brood Queen wears the Widow'] = bossPicture(G.boss) === IMGS.queen && IMGS.queen.src.includes('queen_widow'); d.clear();
      const still = IMGS.praet, strip = document.createElement('canvas'); strip.width = 400; strip.height = 100;
      out['a moving boss picture is four frames, a still is one'] = stripFrames(strip) === 4 && stripFrames(still) === 1;
      FORGE_DBG.pause = FORGE_DBG.invincible = false; HiveTest.open(true); const waits = FORGE_DBG.pause; HiveTest.open(false);
      out['the game waits while the screen is open'] = waits && !FORGE_DBG.pause;
      HiveTest.cheat('god', true); const safe = FORGE_DBG.invincible; HiveTest.cheat('god', false); out["can't die goes on and off"] = safe && !FORGE_DBG.invincible;
      FORGE_DBG.invincible = true; HiveTest.cheat('god', true); HiveTest.cheat('god', false); out["FORGE's own switch is left alone"] = FORGE_DBG.invincible;
      G.state = 'play'; G.squad = 3; HiveTest.cheat('lives', true); update(0.01); const ten = G.squad >= 10; HiveTest.cheat('lives', false);
      HiveTest.cheat('ammo', true); update(0.01); const sixty = G.squad >= 60; HiveTest.cheat('ammo', false);
      G.credits = 5; HiveTest.cheat('kit', true); update(0.01); const rich = G.credits >= 999999; HiveTest.cheat('kit', false);
      d.clear(); d.enemy(9, 1); HiveTest.cheat('onehit', true); update(0.01); let weak = false; enemies.each(e => { weak = e.hp <= 1; }); HiveTest.cheat('onehit', false);
      Object.assign(out, { 'squad cheats': ten && sixty, 'credits cheat': rich, 'one-hit cheat': weak }); d.clear(); G.squad = 50; return out; }""")
    return {
        "Give on: gun in hand and power-up at full rank": on == {"w": 4, "p": 3},
        "Give: the last gun switched on wins; a power-up switched off is gone": last == {"w": 11, "p": None},
        "Give off: the old gun comes back": off == 1,
    } | {f"spawn tool: {name}": bool(ok) for name, ok in drops.items()}


def level_bosses(page: Page) -> dict[str, bool]:
    """Every level's own boss, its health, its attack, and that beating it finishes the level."""
    seen = page.evaluate("""() => { const out = { who: [], hp: true, done: [], drawn: [], hits: [] };
      FORGE_DBG.invincible = false; FORGE_DBG.pause = true; G.mode = 'campaign';
      for (let level = 1; level <= CFG.levels; level++) {
        G.level = level; levelStart(); spawnBoss(); const B = G.boss; out.who.push(B.kind);
        if (level < CFG.levels) out.hp = out.hp && B.maxhp === EDIT.bossHp[level - 1];
        QuestScene.publish(3, false); out.drawn.push(__frame.includes(bossName(B)));
        if (level === 4 || level === 7) {
          const strike = px => { G.squad = 50; G.graceT = 0; G.px = 270; B.attack = null; B.attackWait = 0.001; let lines = 0;
            bossAttackUpdate(B, 0.01); G.px = px;
            for (let i = 0; i < 90; i++) { bossAttackUpdate(B, 1 / 60); if (B.attack) { QuestScene.publish(3, false); lines += __frame.includes('D ' + BOSS_ATTACKS[B.attack].col.slice(1)) ? 1 : 0; } }
            return [50 - G.squad, lines > 40]; };
          out.hits.push(strike(270), strike(60));
        }
        G.squad = 50; G.paused = false; FORGE_DBG.pause = false; B.hp = 0; bossKill();
        for (let i = 0; i < 400 && G.state === 'boss'; i++) update(0.05);
        out.done.push(G.state); FORGE_DBG.pause = true; G.boss = null; }
      FORGE_DBG.pause = false; G.level = 3; levelStart(); G.state = 'play'; FORGE_DBG.invincible = true; return out; }""")
    print("    bosses:", seen["who"], seen["done"], seen["hits"])
    maw_hit, maw_dodge, reaper_mid, reaper_side = seen["hits"]
    return {
        "each level spawns its own boss": seen["who"] == ["praetorian"] * 3 + ["maw"] + ["praetorian"] * 2 + ["reaper"] + ["praetorian"] * 2 + ["queen"],
        "bosses keep their level's health": seen["hp"],
        "beating any boss finishes the level": all(s in ("debrief", "win") for s in seen["done"]),
        "the boss's name stands over it in 3D": all(seen["drawn"]),
        "the Maw's spit hits a squad that stays and misses one that moves": maw_hit[0] > 0 and maw_dodge[0] == 0,
        "the Reaper's blades reach the middle and the sides": reaper_mid[0] > 0 and reaper_side[0] > 0,
        "both attacks are drawn in 3D": all(h[1] for h in seen["hits"]),
    }


def hit_flash(page: Page) -> dict[str, bool]:
    """A wounded enemy lights up only when a shot lands, and never strobes (no more than 3 flashes a second)."""
    seen = page.evaluate("""() => { const d = HiveTest.drop, clock = G.t; FORGE_DBG.pause = true; const out = {};
      const watch = loss => { d.clear(); d.enemy(1, 1); let e; enemies.each(x => { e = x; }); e.maxhp = e.hp = 1e6; e.y = 600;
        const on = [];
        for (let i = 0; i < 180; i++) { G.t += 1 / 60; if (i === 5 || (loss && i > 5)) e.hp -= 1; QuestScene.publish(3, false);
          const line = __frame.split('\\n').find(l => l.startsWith('A ') && !l.includes('soldier') && l.split(' ').length === 14);
          on.push(line ? +line.split(' ')[8] : -1); }
        return { drawn: !on.includes(-1), lit: on.filter(x => x === 1).length, starts: on.filter((x, i) => x === 1 && on[i - 1] !== 1).length }; };
      out.one = watch(false); out.steady = watch(true); d.clear(); G.t = clock; FORGE_DBG.pause = false; return out; }""")
    return {
        "one hit flashes once": seen["one"]["drawn"] and seen["one"]["starts"] == 1 and seen["one"]["lit"] <= 8,
        "steady fire never strobes": seen["steady"]["drawn"] and 2 <= seen["steady"]["starts"] <= 9 and seen["steady"]["lit"] < 45,
    }


def click(page: Page, text: str) -> None:
    """Points the controller at a button of the screen and pulls the trigger."""
    spot = page.evaluate("""text => { const b = [...document.querySelectorAll('#spawnTool button')].find(x => x.textContent.trim().startsWith(text));
      b.scrollIntoView({ block: 'nearest' }); const r = b.getBoundingClientRect();
      return { px: (r.x + r.width / 2) / innerWidth, py: (r.y + r.height / 2) / innerHeight }; }""", text)
    page.evaluate("p => Object.assign(__pad, p, { tap: 1 })", spot)
    page.wait_for_timeout(150)
    page.evaluate("() => { __pad.tap = 0; }")
    page.wait_for_timeout(150)


BUTTONS = [["MoveUp", "Move up (3D views)", "L Stick Up"], ["MoveDown", "Move down (3D views)", "L Stick Down"],
           ["MoveLeft", "Steer left", "L Stick Left"], ["MoveRight", "Steer right", "L Stick Right"],
           ["AimUp", "Aim up (3D views)", "R Stick Up"], ["AimDown", "Aim down (3D views)", "R Stick Down"],
           ["AimLeft", "Aim left (first person: turn)", "R Stick Left"], ["AimRight", "Aim right (first person: turn)", "R Stick Right"],
           ["Fire", "Tap where you point / start", "R Trigger / L Trigger"], ["Swap", "Tap (second button)", "A"],
           ["Item", "Back", "B / X"], ["Pause", "Pause", "Y / Menu"]]
PICTURES = """() => { const all = [...document.querySelectorAll('#spawnTool .card')];
  return { cards: all.length, blank: all.filter(b => { const c = b.querySelector('canvas'); return c && !c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(v => v); }).map(b => b.textContent),
    cut: document.querySelector('#spawnTool').scrollHeight > document.querySelector('#spawnTool').clientHeight + 1,
    wide: [...document.querySelectorAll('#spawnTool button')].filter(b => b.scrollWidth > b.clientWidth + 1).map(b => b.textContent) }; }"""


def forge_screen(page: Page, shot: str | None) -> dict[str, bool]:
    """Both sticks open the screen; every page has its pictures; clicks with the controller reach the game and the app."""
    flat = step(page, "{ view: 3, panel: 1 }") | {"shown": page.evaluate("() => HiveTest.isOpen()")}
    page.evaluate("b => { __pad.buttons = b; __pad.picking = ''; HiveTest.drop.clear(); }", BUTTONS)
    page.wait_for_timeout(200)
    looks = {}
    for name, path in {"items": ["ITEMS"], "cheats": ["CHEATS"], "spawn items": ["SPAWN", "ITEMS "], "bosses": ["SPAWN", "BOSSES"], "enemies": ["SPAWN", "ENEMIES"]}.items():
        for text in path:
            if text == "ITEMS ":
                page.evaluate("() => [...document.querySelectorAll('#spawnTool button')].filter(b => b.textContent === 'ITEMS')[1].click()")
            else:
                click(page, text)
        looks[name] = page.evaluate(PICTURES)
        if shot:
            page.screenshot(path=f"{shot}_{name.replace(' ', '_')}.png")
    print("    forge screen:", looks)
    page.evaluate("() => { __asked.length = 0; }")
    click(page, "5 AT A TIME")
    click(page, "Brute")
    brutes = page.evaluate("() => { let n = 0; enemies.each(e => { n += e.kind === 9; }); return n; }")
    pointer = page.evaluate("() => getComputedStyle(document.getElementById('questPointer')).display === 'block' && !!document.querySelector('#spawnTool .hot')")
    click(page, "Pause")
    page.evaluate("() => { __pad.picking = 'Pause'; }")
    page.wait_for_timeout(150)
    waiting = page.evaluate("() => document.querySelector('#spawnTool .map.strong').textContent.includes('Press it now')")
    page.evaluate("() => { __pad.picking = ''; __pad.buttons = __pad.buttons.map(b => b[0] === 'Pause' ? ['Pause', 'Pause', 'R Grip'] : b); }")
    page.wait_for_timeout(150)
    changed = page.evaluate("() => document.querySelector('#spawnTool').textContent.includes('R Grip')")
    click(page, "ALL BACK TO NORMAL")
    click(page, "CHEATS")
    click(page, "Tabletop: see your room")
    asked = page.evaluate("() => [...__asked]")
    click(page, "OPEN HiVE FORGE")
    page.evaluate("() => { __pad.px = __pad.py = -1; }")
    editor = step(page, "{}")
    again = step(page, "{ panel: 2 }") | {"shown": page.evaluate("() => HiveTest.isOpen()")}
    back = step(page, "{ panel: 3 }") | {"shown": page.evaluate("() => HiveTest.isOpen()")}
    return {
        "holding both sticks opens the Forge screen on the flat screen": flat["shown"] and flat["draws"] > 0,
        "every enemy, boss, weapon and item has its picture": all(not v["blank"] for v in looks.values()) and [v["cards"] for v in looks.values()] == [21, 0, 21, 4, 17],
        "every page fits on one screen, button menu included": not any(v["cut"] for v in looks.values()) and not any(v["wide"] for v in looks.values()),
        "a pulled trigger spawns what it points at": brutes == 5 and pointer,
        "the button menu asks the app and shows its answer": waiting and changed and asked == ["bind Pause", "reset", "set Passthrough Off"],
        "the game editor opens from the cheats, with its X in reach": editor["open"] and editor["fits"],
        "both sticks swap the editor for the Forge screen": again["shown"] and not again["open"],
        "both sticks again close it and 3D returns": not back["shown"] and back["draws"] == 0,
    }


def run(page: Page, shot: str | None) -> dict[str, bool]:
    chase, flat = step(page, "{ view: 3 }"), step(page, "{ view: 0 }")
    table = step(page, "{ view: 1 }")
    return {
        "chase view: scene sent, flat picture skipped": chase["scenes"] > 0 and chase["draws"] == 0,
        "flat view: flat picture painted": flat["draws"] > 0,
        "tabletop: scene sent, flat picture skipped": table["scenes"] > 0 and table["draws"] == 0,
    } | forge_screen(page, shot) | test_tools(page) | hit_flash(page) | level_bosses(page) | {
        "no rating prompt without a store address": page.evaluate("() => { G.meta.ratingAsked = G.meta.ratingDeclined = false; maybeQueueRating(); return !G.ratingPending; }"),
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--shot")
    shot = parser.parse_args().shot
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    errors: list[str] = []
    with sync_playwright() as p:
        page = p.chromium.launch().new_page(viewport={"width": 540, "height": 960})
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.add_init_script(FAKE_APP)
        page.goto(f"http://127.0.0.1:{server.server_port}/index.html")
        page.wait_for_timeout(4000)
        page.evaluate(START)
        checks = run(page, shot) | {"no page errors": not errors}
    server.shutdown()
    for name, ok in checks.items():
        print("PASS" if ok else "FAIL", name)
    print(*errors, sep="\n")
    return 0 if all(checks.values()) else 1


if __name__ == "__main__":
    raise SystemExit(main())

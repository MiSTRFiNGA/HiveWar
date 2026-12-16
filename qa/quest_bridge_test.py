"""Runs the page with a stand-in for the Quest app (window.QuestNative) and checks the bridge:
the hidden flat picture is not painted in a 3D view, and the FORGE cheat opens, fits and closes the editor.

    python qa/quest_bridge_test.py [--shot forge.png]
"""
import argparse
import functools
import http.server
import pathlib
import threading

from playwright.sync_api import Page, sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
FAKE_APP = """window.__pad = { focused: 1, view: 3, cheats: {} }; window.__scenes = 0;
window.QuestNative = { pad: () => JSON.stringify(window.__pad), world() {}, scene(text) { window.__scenes++; window.__frame = text; } };"""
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
    page.evaluate("() => { G.weapon = 1; G.perks = {}; __pad.give = { weapons: 1 << 4, perks: 1 << 6 }; }")
    page.wait_for_timeout(300)
    on = page.evaluate("() => ({ w: G.weapon, p: G.perks['Shield Matrix'] })")
    page.evaluate("() => { __pad.give = { weapons: (1 << 4) | (1 << 11), perks: 0 }; }")
    page.wait_for_timeout(300)
    last = page.evaluate("() => ({ w: G.weapon, p: G.perks['Shield Matrix'] })")
    page.evaluate("() => { __pad.give = { weapons: 0, perks: 0 }; }")
    page.wait_for_timeout(300)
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
      G.state = 'play'; G.weapon = 9; G.perks = { Magnet: 2 }; HiveTest.give(1 << 4, 1 << 4); startRun('campaign'); HiveTest.give(0, 0);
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
      HiveTest.open(true);
      const press = t => [...document.querySelectorAll('#spawnTool button')].find(b => b.textContent === t).click();
      FORGE_DBG.invincible = FORGE_DBG.pause = false; press('Can’t die'); press('Freeze'); const on = FORGE_DBG.invincible && FORGE_DBG.pause; startRun('campaign');
      out['can not die and freeze end with the run'] = on && !FORGE_DBG.invincible && !FORGE_DBG.pause;
      FORGE_DBG.invincible = true; startRun('campaign');
      out["FORGE's own switch is left alone"] = FORGE_DBG.invincible; FORGE_DBG.invincible = false; HiveTest.open(false); return out; }""")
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


def run(page: Page, shot: str | None) -> dict[str, bool]:
    chase, flat = step(page, "{ view: 3 }"), step(page, "{ view: 0 }")
    table, forge = step(page, "{ view: 1 }"), step(page, "{ cheats: { forge: 1 } }")
    if shot:
        page.screenshot(path=shot)
    closed = step(page, "{ cheats: {} }")
    spawn = step(page, "{ view: 3, cheats: { spawn: 1 } }") | {"shown": page.evaluate("() => HiveTest.isOpen()")}
    spot = page.evaluate("""() => { HiveTest.drop.clear(); const b = [...document.querySelectorAll('#spawnTool .item button')].find(x => x.textContent === '5'), r = b.getBoundingClientRect();
      return { px: (r.x + r.width / 2) / innerWidth, py: (r.y + r.height / 2) / innerHeight }; }""")
    tap = page.evaluate("() => enemies.count()")
    page.evaluate("p => Object.assign(__pad, p, { fire: 1 })", spot)
    page.wait_for_timeout(200)
    seen = page.evaluate("() => getComputedStyle(document.getElementById('questPointer')).display === 'block'")
    page.evaluate("() => { __pad.fire = 0; }")
    page.wait_for_timeout(200)
    tapped = page.evaluate("() => enemies.count()") - tap
    page.evaluate("() => { __pad.px = __pad.py = -1; }")
    step(page, "{ cheats: {} }")
    return {
        "chase view: scene sent, flat picture skipped": chase["scenes"] > 0 and chase["draws"] == 0,
        "flat view: flat picture painted": flat["draws"] > 0,
        "tabletop: scene sent, flat picture skipped": table["scenes"] > 0 and table["draws"] == 0,
        "FORGE cheat opens the editor on the flat screen": forge["open"] and forge["draws"] > 0,
        "FORGE's X is on the screen": forge["fits"],
        "FORGE cheat off closes it and 3D returns": not closed["open"] and closed["draws"] == 0,
        "SPAWN TOOL row opens it on the flat screen": spawn["shown"] and spawn["draws"] > 0,
        "the pointer shows over the tool and its tap drops enemies": seen and tapped >= 5,
    } | test_tools(page) | hit_flash(page) | level_bosses(page) | {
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

"""Plays index.html?city with the simple bot and saves pictures, to see the 3D street without playing by hand.

    python qa/city_shot.py OUT_DIR [--level 1] [--times 8,20] [--size 1600x900] [--squad 0] [--boss] [--film SECONDS]
"""
import argparse, functools, http.server, json, pathlib, re, sys, threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
STEP = """([seconds, squad]) => { const dt = 1/60; let i = 0;
  for (let t = 0; t < seconds; t += dt) {
    if (G.state === 'perk') { const p = perkChoices[0]; G.perks[p] = (G.perks[p] || 0) + 1; G.state = G.boss ? 'boss' : 'play'; }
    if (G.state !== 'play' && G.state !== 'boss') break;
    let tx = G.px, best = -1e9;
    enemies.each(e => { if (e.y > best && e.y < playerY()) { best = e.y; tx = e.x; } });
    for (const g of gates) if (g.live && !g.spent && (g.val > 0 || g.kind === 'wpn') && g.y > 250) { const r = gateRect(g); tx = r.x + r.w / 2; }
    G.px = Math.max(60, Math.min(CFG.W - 60, G.px + Math.max(-300*dt, Math.min(300*dt, tx - G.px))));
    if (squad && G.squad < squad) G.squad = squad;
    update(dt);
    if (i++ % 6 === 0) CITY3D.render();
  }
  draw();
  return {state: G.state, squad: G.squad, kills: G.kills, t: +G.levelT.toFixed(1), enemies: enemies.count(), ...CITY3D.info()}; }"""


def main():
    a = argparse.ArgumentParser()
    a.add_argument("out"); a.add_argument("--level", type=int, default=1); a.add_argument("--times", default="8,20")
    a.add_argument("--size", default="1600x900"); a.add_argument("--squad", type=int, default=0); a.add_argument("--boss", action="store_true")
    a.add_argument("--film", type=float, default=0)
    a = a.parse_args()
    out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
    w, h = map(int, a.size.split("x"))
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args): pass
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    bad = []
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--mute-audio", "--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"])
        page = b.new_page(viewport={"width": w, "height": h})
        page.on("console", lambda m: bad.append(m.text) if m.type == "error" and "Failed to load" not in m.text else None)
        page.on("response", lambda r: bad.append(f"{r.status} {r.url.split('/', 3)[3]}") if r.status >= 400 else None)
        page.on("pageerror", lambda e: bad.append(str(e)))
        page.goto(f"http://127.0.0.1:{srv.server_port}/index.html?city")
        try:
            page.wait_for_function("window.CITY3D && CITY3D.info()", timeout=30000)
        except Exception:
            print("not ready", bad[:6]); sys.exit(1)
        page.evaluate("(l) => { G.meta.music = G.meta.sfx = false; startRun(); G.level = l; levelStart(); G.state = 'play'; G.paused = false; window.requestAnimationFrame = () => 0; }", a.level)
        page.evaluate("() => { CITY3D.steady = true; }")
        if a.boss:
            page.evaluate("() => { G.squad = 60; spawnBoss(); }")
        was = 0
        for t in map(float, a.times.split(",")):
            info = page.evaluate(STEP, [t - was, a.squad]); was = t
            page.screenshot(path=str(out / f"L{a.level}{'_boss' if a.boss else ''}_{w}x{h}_{t:g}.jpg"), type="jpeg", quality=90)
            print(json.dumps(info))
        if a.film:
            page.evaluate("() => { CITY3D.sound.keep = true; }")
            for i in range(int(a.film * 30)):
                page.evaluate(STEP, [1 / 30, a.squad])
                page.screenshot(path=str(out / f"f{i:04d}.jpg"), type="jpeg", quality=88)
            (out / "heard.json").write_text(json.dumps(page.evaluate("CITY3D.sound.heard")))      # what was heard and when, for a sound track
        b.close()
    print("errors:", bad[:8])


main()

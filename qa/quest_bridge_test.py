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
window.QuestNative = { pad: () => JSON.stringify(window.__pad), world() {}, scene() { window.__scenes++; } };"""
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


def run(page: Page, shot: str | None) -> dict[str, bool]:
    chase, flat = step(page, "{ view: 3 }"), step(page, "{ view: 0 }")
    table, forge = step(page, "{ view: 1 }"), step(page, "{ cheats: { forge: 1 } }")
    if shot:
        page.screenshot(path=shot)
    closed = step(page, "{ cheats: {} }")
    return {
        "chase view: scene sent, flat picture skipped": chase["scenes"] > 0 and chase["draws"] == 0,
        "flat view: flat picture painted": flat["draws"] > 0,
        "tabletop: scene sent, flat picture skipped": table["scenes"] > 0 and table["draws"] == 0,
        "FORGE cheat opens the editor on the flat screen": forge["open"] and forge["draws"] > 0,
        "FORGE's X is on the screen": forge["fits"],
        "FORGE cheat off closes it and 3D returns": not closed["open"] and closed["draws"] == 0,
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

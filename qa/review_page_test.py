"""Check the offline asset review page the way Eric opens it: straight from the file, no server, no network.

    python tools/build_review_page.py && python qa/review_page_test.py [screenshot folder]
"""
import io
import json
import os
import shutil
import socket
import sys
import tempfile
import threading
from http.server import ThreadingHTTPServer
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
import art_review as ar  # noqa: E402
PAGE = ROOT / "HiVE WAR Asset Review.html"
with socket.socket() as _s:          # a port of its own, so a review server Eric has running is never touched
    _s.bind(("127.0.0.1", 0))
    PORT = _s.getsockname()[1]
SERVER = f"http://127.0.0.1:{PORT}"
SHOTS = Path(sys.argv[1]) if len(sys.argv) > 1 else None
results = []


def check(name, ok, detail=""):
    results.append(ok)
    print(("PASS " if ok else "FAIL ") + name + (f"  ({detail})" if detail else ""))


def painted(page, selector):
    """How many different colours a canvas shows on screen: 1 means nothing was drawn. (Pictures read from files
    lock the canvas against reading it back, so this looks at a screenshot of it.)"""
    shot = Image.open(io.BytesIO(page.locator(selector).first.screenshot())).convert("RGB")
    return len(set(shot.resize((96, 96)).getdata()))


def saving(page):
    """Start the review server on a copy of the catalog; the waiting click saves by itself, then each press saves."""
    work = Path(tempfile.mkdtemp(prefix="hivewar_review_"))
    try:
        for name in ("catalog.json", "feedback.jsonl"):
            if (ROOT / "art_review" / name).exists():
                shutil.copy(ROOT / "art_review" / name, work / name)
        ar.CATALOG, ar.FEEDBACK, ar.ANSWERS = work / "catalog.json", work / "feedback.jsonl", work / "page_answers.json"
        server = ThreadingHTTPServer(("127.0.0.1", PORT), ar.Handler)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            entry = lambda key: json.loads(ar.CATALOG.read_text(encoding="utf-8"))["entries"][key]  # noqa: E731
            page.wait_for_function("JSON.parse(localStorage.getItem(STORE))['cyber_mutant:Walk'].saved === true", timeout=15000)
            check("the waiting click saved by itself once the server ran",
                  ar.read_answers(ar.ANSWERS).get("cyber_mutant:Walk", {}).get("answer") == "approve"
                  and entry("assets/swarm/cyber_mutant_walk")["art_approved"] is True)
            check("the page says answers save as you click", "save as you click" in page.text_content("#link"))
            page.click("#c-praetorian .actrow .play:has-text('Attack')")
            page.fill("#vside textarea", "claws too short")
            page.click("#vside button.no")
            page.wait_for_function("document.querySelector('#vside .saved').textContent === 'saved'", timeout=8000)
            e = entry("assets/praet_attack")
            check("Disapprove saves at once, with the note", e["art_rejected"] is True and e["art_reject_reason"] == "claws too short",
                  e.get("art_reject_reason"))
            page.click("#vside button.yes")
            page.wait_for_function("document.querySelector('#vside .saved').textContent === 'saved'", timeout=8000)
            check("Approve saves at once", entry("assets/praet_attack")["art_approved"] is True)
            page.keyboard.press("Escape")
            row = page.locator("#c-brute .actrow").first
            row.locator("button.no").click()
            page.wait_for_function("document.querySelector('#c-brute .actrow .saved').textContent === 'saved'", timeout=8000)
            check("Disapprove right on a creature card saves, and stays lit",
                  entry("assets/swarm/brute_walk")["art_rejected"] is True and page.is_visible("#c-brute .quick button.no[aria-pressed=true]"))
            page.locator("#c-brute .actrow button.yes").click()
            page.wait_for_function("document.querySelector('#c-brute .actrow .saved').textContent === 'saved'", timeout=8000)
            check("changing your mind on the card saves too", entry("assets/swarm/brute_walk")["art_approved"] is True)
            card = page.locator(".card", has_text="L3 Side").first
            card.locator("button.no").click()
            page.wait_for_timeout(800)
            check("Disapprove on a level picture card saves", entry("assets/env/L3_side")["art_rejected"] is True
                  and "saved" in card.locator(".saved").text_content())
            count = lambda: int(page.text_content("#await").split("(")[1].rstrip(")"))  # noqa: E731
            n0 = count()
            check("Awaiting approval shows how many are left", n0 > 0 and page.is_visible("#await"), str(n0))
            page.click("#await")
            shown = page.evaluate("[...document.querySelectorAll('.card')].map(c => c.id)")
            check("Awaiting approval shows only the ones to approve",
                  bool(shown) and page.evaluate("ids => ids.every(id => !itemAnswered(allItems().find(i => 'c-' + i.id === id)))", shown))
            page.click("#awaitNext")
            first = page.text_content("#vtitle")
            page.click("#vside button.yes")
            check("the count drops the moment Approve is pressed", count() == n0 - 1, f"{n0} -> {count()}")
            page.click("#vnextwait")
            page.click("#vside button.no")
            check("Next in the viewer moves on, and Disapprove drops the count too", count() == n0 - 2,
                  f"{first} -> {page.text_content('#vtitle')}, {count()}")
            page.wait_for_function("Object.values(answers).every(a => a.saved)", timeout=8000)
            check("both saved to the server", len(ar.read_answers(ar.ANSWERS)) >= 4)
            page.keyboard.press("Escape")
            page.evaluate("localStorage.clear()")
            page.reload()
            page.wait_for_function("document.querySelector('#link').textContent.includes('save as you click')", timeout=8000)
            check("answers come back from the server after a reload",
                  page.evaluate("answers['assets/praet_attack'] === undefined && answers['praetorian:Attack'].answer === 'approve'"))
        finally:
            server.shutdown()
    finally:
        shutil.rmtree(work, ignore_errors=True)


def main():
    with sync_playwright() as p:
        brave = os.environ.get("BRAVE")  # BRAVE=path\\brave.exe runs the same checks in Brave
        browser = p.chromium.launch(executable_path=brave) if brave else p.chromium.launch()
        page = browser.new_page(viewport={"width": 1400, "height": 900}, accept_downloads=True)
        errors, outside = [], []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("request", lambda r: outside.append(r.url) if not r.url.startswith(("file:", "data:", "blob:", SERVER + "/")) else None)
        page.goto(PAGE.as_uri() + "?server=" + SERVER)
        page.wait_for_function("[...IMG.values()].every(i => i.complete)", timeout=20000)
        state = page.evaluate("({n: IMG.size, ok: [...IMG.values()].filter(ready).length, bad: [...IMG.entries()].filter(([k, i]) => !ready(i)).map(([k]) => k)})")
        check("every picture loads from the folder", state["ok"] == state["n"] and state["n"] > 50, f"{state['ok']}/{state['n']} {state['bad'][:3]}")
        check("nothing is fetched from the internet (only this computer's review server)", not outside, ", ".join(outside[:3]))
        page.wait_for_timeout(400)
        check("thumbnails are drawn", painted(page, "#c-cyber_mutant .pic canvas") > 3)
        check("approved headset screenshots are left out", page.evaluate("!JSON.stringify(DATA).includes('_in_level')"))
        check("every creature lists idle, walk, attack and die (or what stands in for them)", page.evaluate(
            "DATA.creatures.every(c => ['Idle','Attack','Die'].every(n => c.actions.some(a => a.name === n || (n === 'Attack' && a.name === 'Fire'))))"))
        if SHOTS:
            page.screenshot(path=str(SHOTS / "review_list.png"))
        cards = page.evaluate("""[...document.querySelectorAll('.card')].map(c => ({id: c.id, rows: c.querySelectorAll('.quick').length,
            yes: c.querySelectorAll('.quick button.yes').length, no: c.querySelectorAll('.quick button.no').length}))""")
        need = page.evaluate("Object.fromEntries(allItems().map(i => ['c-' + i.id, keysOf(i).length]))")
        bad = [c["id"] for c in cards if not (c["rows"] == c["yes"] == c["no"] == need[c["id"]] >= 1)]
        check("every card has Approve and Disapprove for each thing on it", len(cards) == len(need) and not bad,
              f"{len(cards)} cards, wrong: {bad[:4]}")
        check("a card approved earlier shows Approve lit", page.is_visible("#c-eldritch .quick button.yes[aria-pressed=true]"))

        page.click("#c-cyber_mutant .actrow .play:has-text('Walk')")
        page.wait_for_timeout(500)
        check("viewer opens on the walk", page.is_visible("#viewer.open"))
        check("headset view draws the ground and the creature", painted(page, "#cv") > 20)
        first = page.text_content("#frame")
        page.wait_for_timeout(450)
        check("the walk plays", page.text_content("#frame") != first, f"{first} -> {page.text_content('#frame')}")
        page.keyboard.press("ArrowRight"); page.keyboard.press("ArrowRight"); page.keyboard.press("ArrowRight"); page.keyboard.press("ArrowRight")
        page.wait_for_timeout(200)
        check("walking round to the back says that side is not drawn", page.is_visible("#miss") and "back" in page.text_content("#miss"))
        if SHOTS:
            page.screenshot(path=str(SHOTS / "review_back.png"))
        page.click("#vside button:has-text('Concept walk')")
        page.wait_for_timeout(300)
        check("the 8-side concept walk shows its back", not page.is_visible("#miss"))
        page.click("#vreset")
        page.click("#vside button:has-text('Die')")
        page.wait_for_timeout(200)
        check("an action not drawn says so", page.is_visible("#vside .miss[aria-pressed=true]") and page.text_content("#frame") == "")
        page.click("#vside button:has-text('Walk  ·')")
        page.click("#vside button.yes")
        page.wait_for_timeout(300)
        check("with the server off, a click waits and says so", "waiting to save" in page.text_content("#vside .saved"),
              page.text_content("#vside .saved"))
        page.keyboard.press("Escape")
        page.click("#c-praetorian .actrow .play:has-text('Attack')")
        page.wait_for_timeout(500)
        check("Praetorian attack plays in the headset view", painted(page, "#cv") > 20)
        if SHOTS:
            page.screenshot(path=str(SHOTS / "review_praetorian.png"))
        page.click("#vflat")
        page.wait_for_timeout(200)
        check("flat view draws", painted(page, "#cv") > 5)
        page.keyboard.press("Escape")
        check("there is no export button", page.locator("#save").count() == 0)
        saving(page)
        check("no page errors", not errors, "; ".join(errors[:3]))
        browser.close()
    print(f"{sum(results)} PASS, {len(results) - sum(results)} FAIL")
    sys.exit(0 if all(results) else 1)


if __name__ == "__main__":
    main()

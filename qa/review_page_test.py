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
import time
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


def soon(test, seconds=2.0) -> bool:
    """True once test() is true. The page redraws just after a press ends, so a check must not read it in between."""
    end = time.monotonic() + seconds
    while not test():
        if time.monotonic() > end:
            return False
        time.sleep(0.05)
    return True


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
            check("changing your mind on the card saves too", soon(lambda: entry("assets/swarm/brute_walk")["art_approved"] is True))
            card = page.locator(".card", has_text="L3 Side").first
            card.locator("button.no").first.click()
            page.wait_for_timeout(800)
            check("Disapprove on a level picture card saves", entry("assets/env/L3_side")["art_rejected"] is True
                  and "saved" in card.locator(".saved").first.text_content())
            pictures(page, entry)
            fast_clicks(page)
            outsiders(page)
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
            check("the count drops the moment Approve is pressed", soon(lambda: count() == n0 - 1), f"{n0} -> {count()}")
            page.click("#vnextwait")
            page.click("#vside button.no")
            check("Next in the viewer moves on, and Disapprove drops the count too", soon(lambda: count() == n0 - 2),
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


def all_saved(page):
    page.wait_for_function("Object.values(answers).every(a => a.saved)", timeout=8000)


def pictures(page, entry):
    """Each picture has its own verdict: a concept never answers for the drawing in the game."""
    both = page.evaluate("""DATA.stills.map(s => ({id: s.id, now: s.pictures.find(p => p.kind === 'current'), is: s.pictures.find(p => p.kind === 'concept')}))
        .find(s => s.now && s.is && s.is.catalog.length && s.id !== 'assets/env/L3_side')""")
    before = entry(both["id"]).get("art_approved"), entry(both["id"]).get("art_rejected")
    page.evaluate("id => openViewer(DATA.stills.find(s => s.id === id), {picture: DATA.stills.find(s => s.id === id).pictures[0]})", both["id"])
    page.click("#vside button:has-text('Concept')")
    page.click("#vside button.no")
    all_saved(page)
    e = entry(both["id"])
    check("Disapprove on a level's concept marks the concept, not the drawing in the game",
          e["rejected"] is True and (e.get("art_approved"), e.get("art_rejected")) == before, both["id"])
    page.click("#vside button:has-text('In the game now')")
    check("the drawing in the game keeps its own verdict in the viewer", not page.is_visible("#vside button.no[aria-pressed=true]"))
    page.keyboard.press("Escape")
    page.evaluate("openViewer(DATA.creatures.find(c => c.id === 'cyber_mutant'), {picture: DATA.creatures.find(c => c.id === 'cyber_mutant').pictures.find(p => p.src === 'assets/cyber_a.png')})")
    page.click("#vside button.no")
    all_saved(page)
    check("a creature's own picture can be disapproved by itself", entry("assets/cyber_a")["art_rejected"] is True
          and entry("assets/cyber_b").get("art_rejected") is not True)
    check("every picture in the viewer has Approve and Disapprove", page.evaluate("""allItems().every(it => it.pictures.every(p => {
        openViewer(it, {picture: p}); return document.querySelectorAll('#vside button.yes, #vside button.no').length === 2; }))"""))
    page.keyboard.press("Escape")


def fast_clicks(page):
    """Approve then Disapprove at once, with the server slow to reply: the last press is what is kept."""
    real = ar.apply_answer

    def slow(*args, **kwargs):
        time.sleep(0.4)
        return real(*args, **kwargs)

    ar.apply_answer = slow
    try:
        row = page.locator("#c-runner .actrow").first
        row.locator("button.yes").click()
        page.wait_for_timeout(100)
        row.locator("button.no").click()
        all_saved(page)
    finally:
        ar.apply_answer = real
    kept = ar.read_answers(ar.ANSWERS)["runner:Walk"]["answer"]
    check("Approve then Disapprove within a second keeps Disapprove",
          kept == "reject" and page.is_visible("#c-runner .quick button.no[aria-pressed=true]"), kept)
    page.click("#c-runner .actrow .play")
    page.fill("#vside textarea", "legs slide")
    page.locator("#vside button.yes").click(delay=250)       # a real press lasts a while, and leaving the note saves too
    all_saved(page)
    got = ar.read_answers(ar.ANSWERS)["runner:Walk"]
    check("pressing Approve straight after typing a note counts", got["answer"] == "approve" and got["note"] == "legs slide", str(got))
    page.keyboard.press("Escape")


def outsiders(page):
    """Another file on this computer, and a frame hidden in a web page, send the same Origin but have no key."""
    before = ar.ANSWERS.read_bytes()
    with tempfile.TemporaryDirectory(prefix="hivewar_other_") as folder:
        other = Path(folder) / "other.html"
        other.write_text("<iframe sandbox='allow-scripts' srcdoc='<p>frame</p>'></iframe>", encoding="utf-8")
        tab = page.context.browser.new_page()
        tab.goto(other.as_uri())
        send = """async server => { try { const r = await fetch(server + '/api/answer', {method: 'POST',
            headers: {'Content-Type': 'application/json', 'X-Review-Key': 'guess'},
            body: JSON.stringify({id: 'praetorian:Attack', answer: 'reject'})}); return r.status; } catch (e) { return 'blocked'; } }"""
        got = [tab.evaluate(send, SERVER), tab.frames[1].evaluate(send, SERVER)]
        tab.close()
    check("another file or a hidden web frame cannot change a verdict", all(g in (403, "blocked") for g in got)
          and ar.ANSWERS.read_bytes() == before, str(got))


def main():
    with sync_playwright() as p:
        brave = os.environ.get("BRAVE")  # BRAVE=path\\brave.exe runs the same checks in Brave
        browser = p.chromium.launch(executable_path=brave) if brave else p.chromium.launch()
        page = browser.new_page(viewport={"width": 1400, "height": 900}, accept_downloads=True)
        page.set_default_timeout(10000)
        errors, outside = [], []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("request", lambda r: outside.append(r.url) if not r.url.startswith(("file:", "data:", "blob:", SERVER + "/")) else None)
        page.goto(PAGE.as_uri() + "?server=" + SERVER)
        page.wait_for_function("[...IMG.values()].every(i => i.complete)", timeout=20000)
        state = page.evaluate("({n: IMG.size, ok: [...IMG.values()].filter(ready).length, bad: [...IMG.entries()].filter(([k, i]) => !ready(i)).map(([k]) => k)})")
        check("every picture loads from the folder", state["ok"] == state["n"] and state["n"] > 50, f"{state['ok']}/{state['n']} {state['bad'][:3]}")
        check("nothing is fetched from the internet (only this computer's review server)", not outside, ", ".join(outside[:3]))
        page.wait_for_function("online === false", timeout=20000)      # it has found no server and settled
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
        check("no two rows on a card have the same name", page.evaluate("""[...document.querySelectorAll('.card')].every(c => {
            const n = [...c.querySelectorAll('.actrow .play')].map(b => b.textContent); return new Set(n).size === n.length; })"""))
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

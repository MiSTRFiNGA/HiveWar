"""Check the offline asset review page the way Eric opens it: straight from the file, no server, no network.

    python tools/build_review_page.py && python qa/review_page_test.py [screenshot folder]
"""
import io
import sys
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PAGE = ROOT / "HiVE WAR Asset Review.html"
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


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1400, "height": 900}, accept_downloads=True)
        errors, outside = [], []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("request", lambda r: outside.append(r.url) if not r.url.startswith(("file:", "data:", "blob:")) else None)
        page.goto(PAGE.as_uri())
        page.wait_for_function("[...IMG.values()].every(i => i.complete)", timeout=20000)
        state = page.evaluate("({n: IMG.size, ok: [...IMG.values()].filter(ready).length, bad: [...IMG.entries()].filter(([k, i]) => !ready(i)).map(([k]) => k)})")
        check("every picture loads from the folder", state["ok"] == state["n"] and state["n"] > 50, f"{state['ok']}/{state['n']} {state['bad'][:3]}")
        check("nothing is fetched from the internet", not outside, ", ".join(outside[:3]))
        page.wait_for_timeout(400)
        check("thumbnails are drawn", painted(page, "#c-cyber_mutant .pic canvas") > 3)
        check("approved headset screenshots are left out", page.evaluate("!JSON.stringify(DATA).includes('_in_level')"))
        check("every creature lists idle, walk, attack and die (or what stands in for them)", page.evaluate(
            "DATA.creatures.every(c => ['Idle','Attack','Die'].every(n => c.actions.some(a => a.name === n || (n === 'Attack' && a.name === 'Fire'))))"))
        if SHOTS:
            page.screenshot(path=str(SHOTS / "review_list.png"))

        page.click("#c-cyber_mutant .acts button:has-text('Walk')")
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
        check("an answer is kept", page.evaluate("JSON.parse(localStorage.getItem(STORE))['cyber_mutant:Walk'].answer") == "correct")
        page.keyboard.press("Escape")
        page.click("#c-praetorian .acts button:has-text('Attack')")
        page.wait_for_timeout(500)
        check("Praetorian attack plays in the headset view", painted(page, "#cv") > 20)
        if SHOTS:
            page.screenshot(path=str(SHOTS / "review_praetorian.png"))
        page.click("#vflat")
        page.wait_for_timeout(200)
        check("flat view draws", painted(page, "#cv") > 5)
        page.keyboard.press("Escape")
        with page.expect_download() as dl:
            page.click("#save")
        check("Save my answers makes a file", dl.value.suggested_filename.startswith("HiVE WAR review answers"))
        check("no page errors", not errors, "; ".join(errors[:3]))
        browser.close()
    print(f"{sum(results)} PASS, {len(results) - sum(results)} FAIL")
    sys.exit(0 if all(results) else 1)


if __name__ == "__main__":
    main()

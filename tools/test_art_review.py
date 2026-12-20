"""Tests for tools/art_review.py: python -m pytest tools/test_art_review.py"""
import functools
import json
import os
import struct
import sys
import threading
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).parent))
import art_review as ar  # noqa: E402


@pytest.fixture(autouse=True)
def no_game_rules(monkeypatch):
    """The same tests run in every game, so that game's own page.json must not decide them."""
    for rule in ("stills", "turnarounds", "fps_from", "models"):
        monkeypatch.delitem(ar.CONFIG, rule, raising=False)


def make_catalog(tmp_path, **entry):
    concept = tmp_path / "c.png"
    concept.write_bytes(b"png")
    e = {"name": "Gnome", "category": "Monsters", "concept": str(concept), **entry}
    path = tmp_path / "catalog.json"
    path.write_text(json.dumps({"entries": {"gnome": e}}), encoding="utf-8")
    return path


def test_approve_writes_verdict_and_feedback(tmp_path):
    cat, fb = make_catalog(tmp_path), tmp_path / "fb.jsonl"
    ok, _ = ar.apply_review("gnome", "approve", path=cat, feedback=fb)
    e = json.loads(cat.read_text(encoding="utf-8"))["entries"]["gnome"]
    assert ok and e["approved"] is True and e["rejected"] is False
    assert json.loads(fb.read_text(encoding="utf-8"))["decision"] == "approve"


def test_reject_needs_a_reason(tmp_path):
    cat = make_catalog(tmp_path)
    ok, msg = ar.apply_review("gnome", "reject", "", path=cat, feedback=tmp_path / "fb.jsonl")
    assert not ok and "why" in msg


def test_reject_keeps_reason_and_stage_says_redo(tmp_path):
    cat = make_catalog(tmp_path)
    ar.apply_review("gnome", "reject", "too cute", path=cat, feedback=tmp_path / "fb.jsonl")
    e = json.loads(cat.read_text(encoding="utf-8"))["entries"]["gnome"]
    assert e["reject_reason"] == "too cute" and ar.stage(e) == "redo-concept"


def test_model_review_needs_a_model(tmp_path):
    cat = make_catalog(tmp_path)
    ok, msg = ar.apply_review("gnome", "approve", target="model", path=cat, feedback=tmp_path / "fb.jsonl")
    assert not ok and "no 3D model" in msg


def test_payload_marks_missing_concept_as_needed(tmp_path):
    path = tmp_path / "catalog.json"
    path.write_text(json.dumps({"entries": {"tree": {"name": "Tree", "category": "Props"}}}), encoding="utf-8")
    p = ar.build_payload(path)
    assert p["rows"][0]["stage"] == "needs-concept" and p["rows"][0]["review"] is None


def test_safe_file_refuses_outside_roots(tmp_path):
    assert ar.safe_file(str(tmp_path / "x"), roots=[ar.ROOT]) is None
    assert ar.safe_file(str(Path(ar.__file__)), roots=[ar.ROOT]) is not None


def make_plain(tmp_path, current=True):
    art = tmp_path / "now.png"
    art.write_bytes(b"png")
    e = {"name": "Gnome", "category": "Monsters", "current": str(art) if current else None}
    path = tmp_path / "catalog.json"
    path.write_text(json.dumps({"entries": {"gnome": e, "tube": dict(e, name="Tube")}}), encoding="utf-8")
    return path


def test_approve_game_art_means_build_3d_from_it(tmp_path):
    cat, fb = make_plain(tmp_path), tmp_path / "fb.jsonl"
    ok, _ = ar.apply_review("gnome", "approve", target="art", path=cat, feedback=fb)
    e = json.loads(cat.read_text(encoding="utf-8"))["entries"]["gnome"]
    assert ok and e["art_approved"] is True and ar.stage(e) == "art-approved"
    line = json.loads(fb.read_text(encoding="utf-8"))
    assert line["target"] == "art" and line["decision"] == "approve" and line["file"] == e["current"]


def test_disapprove_game_art_keeps_reason_for_the_redraw(tmp_path):
    cat = make_plain(tmp_path)
    assert not ar.apply_review("gnome", "reject", "", target="art", path=cat, feedback=tmp_path / "fb.jsonl")[0]
    ar.apply_review("gnome", "reject", "scarier", target="art", path=cat, feedback=tmp_path / "fb.jsonl")
    e = json.loads(cat.read_text(encoding="utf-8"))["entries"]["gnome"]
    assert e["art_reject_reason"] == "scarier" and ar.stage(e) == "redo-art"
    s = ar.build_payload(cat)["summary"]
    assert s["disapproved"] == 1 and s["awaiting"] == 1


def test_game_art_review_needs_game_art(tmp_path):
    cat = make_plain(tmp_path, current=False)
    ok, msg = ar.apply_review("gnome", "approve", target="art", path=cat, feedback=tmp_path / "fb.jsonl")
    assert not ok and "no game art" in msg
    assert ar.build_payload(cat)["rows"][0]["art_review"] is None


def test_every_asset_with_game_art_awaits_review(tmp_path):
    rows = ar.build_payload(make_plain(tmp_path))["rows"]
    assert [r["art_review"] for r in rows] == ["pending", "pending"]
    assert all(r["stage"] == "art-to-review" for r in rows)


def test_summary_counts_have_and_missing(tmp_path):
    cat = make_plain(tmp_path, current=False)
    s = ar.build_payload(cat)["summary"]
    assert s["total"] == 2 and s["missing_current"] == 2 and s["have_current"] == 0 and s["awaiting"] == 0


def png(path, w, h):
    path.write_bytes(b"\x89PNG\r\n\x1a\n" + struct.pack(">I4sII", 13, b"IHDR", w, h))
    return str(path)


def test_square_frames_side_by_side_are_an_animation(tmp_path):
    sheet, still, wall = png(tmp_path / "bug_walk_s.png", 1024, 256), png(tmp_path / "a.png", 200, 130), png(tmp_path / "icons.png", 512, 128)
    assert [ar.frame_count({"current": c}) for c in (sheet, still, wall, "gone.png")] == [4, 1, 1, 1]
    assert ar.frame_count({"current": sheet, "frames": 1}) == 1 and ar.frame_count({}) == 1
    shown = ar.row("bug", {"current": still, "concept": sheet, "kept": [{"path": sheet, "label": "First"}]})["versions"]
    assert [(v["label"], v["frames"]) for v in shown] == [("In the game", 1), ("New version", 4), ("First", 4)]


def test_directions_come_from_the_file_names(tmp_path):
    f = {d: png(tmp_path / f"bug_walk{d}.png", 512, 128) for d in ("_s", "_se", "")}
    found = ar.directions([f["_s"], f["_se"], f[""], str(tmp_path / "bug_walk_n.png")])
    assert set(found) == {"s", "se", ""}


def test_page_order_is_the_zelda_one():
    at = [ar.PAGE.index(x) for x in ("<h1>", 'id="fresh"', 'id="nav"', 'id="rows"', 'id="todo"', 'id="sum"', '<section id="playtest-marks"')]
    assert at == sorted(at)
    tabs = ar.PAGE[ar.PAGE.index("getElementById('nav').innerHTML"):]
    assert tabs.index("#s-todo") < tabs.index("#c-") < tabs.index("#playtest-marks")


@pytest.fixture
def open_page(tmp_path, monkeypatch):
    """Show the page for a catalog in a silent browser: open_page(entries) -> page."""
    sync = pytest.importorskip("playwright.sync_api")
    monkeypatch.setattr(ar, "build_payload", functools.partial(ar.build_payload, tmp_path / "cat.json"))
    server = ar.ThreadingHTTPServer(("127.0.0.1", 0), ar.Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    with sync.sync_playwright() as p:
        browser = p.chromium.launch(args=["--mute-audio"])
        page = browser.new_page(viewport={"width": 1440, "height": 900})

        def show(entries):
            (tmp_path / "cat.json").write_text(json.dumps({"entries": entries}), encoding="utf-8")
            page.goto(f"http://127.0.0.1:{server.server_port}/")
            page.wait_for_selector("#rows .row")
            return page
        yield show
        browser.close()
    server.shutdown()
    server.server_close()


def test_a_2d_game_without_concepts_shows_no_empty_boxes_or_3d(tmp_path, open_page):
    art = png(tmp_path / "a.png", 20, 30)
    page = open_page({"a": {"name": "A", "category": "X", "current": art, "art_approved": True}})
    assert page.locator(".none").count() == 0 and "3D" not in page.inner_text("body") and "0" not in page.inner_text("#sum")
    assert page.inner_text("#nav a:first-child") == "Nothing waiting for approval"
    assert page.eval_on_selector(".row", "r=>r.lastElementChild.offsetTop-r.firstElementChild.offsetTop<130&&r.lastElementChild.offsetLeft>100")


def test_a_new_version_waits_beside_the_old_one_with_the_reason(tmp_path, open_page):
    art, new = png(tmp_path / "a.png", 20, 30), png(tmp_path / "b.png", 20, 30)
    page = open_page({"a": {"name": "A", "category": "X", "current": art, "concept": new, "art_rejected": True, "art_reject_reason": "cut off"},
                      "b": {"name": "B", "category": "X", "current": art, "art_approved": True}})
    assert page.inner_text("#nav a:first-child") == "Waiting for your approval (1)"
    card = page.inner_text("#todo .card")
    assert "In the game" in card and "New version" in card and "cut off" in card


def picture(path, size, colour):
    image = pytest.importorskip("PIL.Image")
    image.new("RGB", size, colour).save(path)
    return str(path)


def test_an_open_tab_shows_a_replaced_picture(tmp_path, open_page, monkeypatch):
    monkeypatch.setattr(ar, "SERVE_ROOTS", [tmp_path.resolve()])
    art = picture(tmp_path / "a.png", (20, 30), "red")
    old = ar.url_for(art)
    page = open_page({"a": {"name": "A", "category": "X", "current": art, "art_approved": True}})
    picture(tmp_path / "a.png", (40, 30), "blue")
    os.utime(art, ns=(1, 10**18))
    assert ar.url_for(art) != old
    page.wait_for_function("document.querySelector('#rows img').naturalWidth===40", timeout=9000)


def test_the_viewer_opens_every_kind_of_picture(tmp_path, open_page, monkeypatch):
    monkeypatch.setattr(ar, "SERVE_ROOTS", [tmp_path.resolve()])
    monkeypatch.setitem(ar.CONFIG, "turnarounds", {"files": "turn", "cells": ["e", "s", "w", "n"]})
    art = {n: picture(tmp_path / f"{n}.png", size, "red")
           for n, size in {"still": (20, 30), "new": (20, 30), "walk_s": (80, 20), "walk_e": (80, 20), "turn": (80, 20)}.items()}
    page = open_page({"a": {"name": "A", "category": "X", "current": art["still"], "concept": art["new"]},
                      "b": {"name": "B", "category": "X", "current": art["walk_s"], "others": [art["walk_e"]]},
                      "c": {"name": "C", "category": "X", "current": art["turn"]}})
    drawn = """[...document.querySelectorAll('.av canvas')].some(c=>c.width&&
               c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===0&&v>200))"""
    for key in "abc":
        page.click(f'#rows [data-art="{key}"][data-slot="current"]')
        page.wait_for_function(drawn)
        if key == "a":
            page.click('.av-bar button:has-text("New version")')
            page.wait_for_function(drawn)
        page.keyboard.press("Escape")
        page.wait_for_selector(".av", state="detached")


def test_a_3d_game_still_shows_its_models(tmp_path, open_page):
    art = png(tmp_path / "a.png", 20, 30)
    page = open_page({"a": {"name": "A", "category": "X", "current": art, "art_approved": True},
                      "b": {"name": "B", "category": "X", "current": art, "preview": art}})
    assert "no 3D model" in page.inner_text("#rows") and "3D next" in page.inner_text("#rows")


def test_a_3d_game_says_so_before_its_first_model(tmp_path, open_page, monkeypatch):
    monkeypatch.setattr(ar, "page_html", functools.partial(ar.page_html, {"title": "T", "models": True}))
    page = open_page({"a": {"name": "A", "category": "X", "current": png(tmp_path / "a.png", 20, 30), "art_approved": True}})
    assert "no 3D model" in page.inner_text("#rows") and "3D next" in page.inner_text("#rows")


def test_a_card_keeps_the_game_art_beside_the_newest_picture(tmp_path, open_page):
    art = png(tmp_path / "a.png", 20, 30)
    page = open_page({"a": {"name": "A", "category": "X", "current": art, "concept": art, "approved": True, "preview": art}})
    assert page.locator("#todo .tag").all_inner_texts() == ["In the game", "3D"]


def test_page_takes_its_name_and_tabs_from_the_settings():
    text = ar.page_html({"title": "A & B", "links": [["</script>", "/x"]]})
    assert "<h1>A &amp; B assets</h1>" in text and '[["\\u003c/script>"' in text and "__" not in text.split("<style>")[0]


def test_game_route_is_off_unless_the_game_asks_for_it():
    assert ar.game_file("index.html", config={}) is None


def test_a_sheet_of_drawn_sides_turns_instead_of_playing(tmp_path):
    e = {"current": png(tmp_path / "hive_bug_walk.png", 512, 128)}
    v, = ar.versions("bug", e, {"turnarounds": {"files": r"/hive_\w+_walk\.png$", "cells": ["e", "s", "w", "n"]}})
    assert v["cells"] == ["e", "s", "w", "n"] and v["frames"] == 1
    v, = ar.versions("bug", e, {})
    assert v["cells"] is None and v["frames"] == 4
    assert ar.versions("bug", e, {"stills": "hive_"})[0]["frames"] == 1


def test_an_odd_catalog_entry_does_not_break_the_page(tmp_path):
    sheet = png(tmp_path / "w.png", 512, 128)
    odd = {"current": sheet, "others": [5, None, {"path": "x"}, "a\0b"], "kept": ["old.png", None], "fps": "<b>"}
    v, = ar.row("bug", odd)["versions"]
    assert v["fps"] == 8 and v["frames"] == 4


def test_frame_rate_comes_from_the_game_unless_the_entry_says(tmp_path):
    (tmp_path / "game.js").write_text("load3('bug',4,11)", encoding="utf-8")
    config = {"fps_from": {"file": str(tmp_path / "game.js"), "rules": [[r"load3\('(\w+)',\d+,(\d+)\)", "a/{}_walk"]]}}
    sheet = png(tmp_path / "w.png", 512, 128)
    fps = lambda key, **e: ar.versions(key, {"current": sheet, **e}, config)[0]["fps"]  # noqa: E731
    assert [fps("a/bug_walk"), fps("a/other"), fps("a/bug_walk", fps=3)] == [11, 8, 3]


def test_a_browser_that_leaves_early_is_not_an_error(monkeypatch):
    sent = []

    class Gone(ar.Handler):
        def __init__(self):  # no socket: only the answer matters here
            self.path = "/"

        def send(self, code, body, ctype):
            sent.append(code)
            raise ConnectionAbortedError

    monkeypatch.setattr(ar.BaseHTTPRequestHandler, "handle", lambda self: self.do_GET())
    Gone().handle()
    assert sent == [200]  # and no second answer on the closed connection


# ---- the offline review page's answers (HiVE WAR Asset Review.html) ----
def test_page_answer_saves_to_catalog_and_answers(tmp_path):
    cat, fb, ans = make_catalog(tmp_path), tmp_path / "fb.jsonl", tmp_path / "answers.json"
    ok, _ = ar.apply_answer({"id": "gnome:Walk", "answer": "approve", "catalog": [{"key": "gnome", "target": "concept"}]},
                            cat, fb, ans)
    assert ok
    assert json.loads(cat.read_text())["entries"]["gnome"]["approved"] is True
    assert ar.read_answers(ans)["gnome:Walk"]["answer"] == "approve"


def test_page_disapprove_without_a_note_still_saves(tmp_path):
    cat, ans = make_catalog(tmp_path), tmp_path / "answers.json"
    ok, _ = ar.apply_answer({"id": "gnome", "answer": "reject", "catalog": [{"key": "gnome", "target": "concept"}]},
                            cat, tmp_path / "fb.jsonl", ans)
    e = json.loads(cat.read_text())["entries"]["gnome"]
    assert ok and e["rejected"] is True and e["reject_reason"] == ar.NO_NOTE


def test_page_answer_with_no_catalog_entry_goes_to_the_log(tmp_path):
    cat, fb, ans = make_catalog(tmp_path), tmp_path / "fb.jsonl", tmp_path / "answers.json"
    ok, _ = ar.apply_answer({"id": "gnome:Concept walk", "answer": "reject", "note": "too dark", "catalog": []}, cat, fb, ans)
    assert ok and json.loads(fb.read_text().splitlines()[-1])["reason"] == "too dark"


@pytest.mark.parametrize("body", [{"id": "", "answer": "approve"}, {"id": "x", "answer": "maybe"},
                                  {"id": "x", "answer": "approve", "catalog": [{"key": "nobody"}]}])
def test_page_answer_refuses_bad_input(tmp_path, body):
    assert not ar.apply_answer(body, make_catalog(tmp_path), tmp_path / "fb.jsonl", tmp_path / "a.json")[0]


def test_file_page_may_only_send_answers(tmp_path, monkeypatch):
    import urllib.error
    import urllib.request
    from http.server import ThreadingHTTPServer
    monkeypatch.setattr(ar, "CATALOG", make_catalog(tmp_path))
    monkeypatch.setattr(ar, "FEEDBACK", tmp_path / "fb.jsonl")
    monkeypatch.setattr(ar, "ANSWERS", tmp_path / "answers.json")
    server = ThreadingHTTPServer(("127.0.0.1", 0), ar.Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{server.server_address[1]}"

    def ask(path, method="GET", body=None):
        req = urllib.request.Request(base + path, method=method, data=json.dumps(body).encode() if body else None,
                                     headers={"Origin": "null", "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req) as r:
                return r.status, r.headers
        except urllib.error.HTTPError as err:
            return err.code, err.headers
    try:
        code, headers = ask("/api/answer", "OPTIONS")
        assert code == 204 and headers["Access-Control-Allow-Origin"] == "null"
        code, headers = ask("/api/answer", "POST", {"id": "gnome", "answer": "approve", "catalog": [{"key": "gnome", "target": "concept"}]})
        assert code == 200 and headers["Access-Control-Allow-Origin"] == "null"
        assert ask("/api/review", "POST", {"key": "gnome", "decision": "approve"})[0] == 403
        assert ask("/api/data")[0] == 403
        assert ask("/api/answers")[0] == 200
    finally:
        server.shutdown()

"""Tests for tools/art_review.py: python -m pytest tools/test_art_review.py"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import art_review as ar  # noqa: E402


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


def test_versions_list_game_art_then_proposal_then_kept_originals(tmp_path):
    pic = str(tmp_path / "c.png")
    Path(pic).write_bytes(b"png")
    e = {"current": pic, "concept": pic, "kept": [{"label": "Personal copy", "path": pic}, {"path": "gone.png"}]}
    assert [v["label"] for v in ar.versions("gnome", e)] == ["In the game", "New version", "Personal copy"]


def test_viewer_speeds_come_from_the_game():
    assert ar.art_views.speeds()["assets/swarm/runner_walk"] == 10
    assert ar.art_views.speeds()["assets/xenoptera_fly"] == 9


def test_direction_strips_become_angles_and_turnarounds_are_not_animation():
    spec = ar.art_views.spec("k", ["a/x_s.png", "a/x_se.png", "a/x_sw.png"], lambda p: p)
    assert [v["angle"] for v in spec["views"]] == [0, 45, -45]
    assert ar.art_views.kind("assets/hive_brute_walk.png") == "turn"
    assert ar.art_views.kind("assets/weapon_icons.png") == "set"

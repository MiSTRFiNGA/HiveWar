"""Tests for tools/build_review_page.py: python -m pytest tools/test_build_review_page.py"""
import json
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).parent))
import build_review_page as b  # noqa: E402


def pic(src, kind, **dirs):
    return {"label": kind, "kind": kind, "src": src, "frames": 1, "dirs": dirs or {"s": src}}


@pytest.fixture
def linked(tmp_path, monkeypatch):
    """One creature and one level, each with a picture in the game and a concept, linked to a small catalog."""
    monkeypatch.setattr(b, "ROOT", tmp_path)
    for f in ("walk.png", "still.png", "side.png", "new_side.png"):
        (tmp_path / f).write_bytes(b"png")
    entries = {"walk": {"current": "walk.png"}, "still": {"current": "still.png", "art_approved": True},
               "side": {"current": "side.png", "art_approved": True, "concept": "new_side.png"}}
    data = {"creatures": [{"id": "bug", "actions": [{"name": "Walk", "drawn": True, "dirs": {"s": "walk.png"}},
                                                    {"name": "Die", "drawn": False}],
                           "pictures": [pic("old.png", "original"), pic("walk.png", "current"), pic("still.png", "current")]}],
            "stills": [{"id": "side", "pictures": [pic("side.png", "current"), pic("new_side.png", "concept")]}]}
    return b.link_answers(data, entries)


def test_a_concept_answers_for_the_concept_and_not_for_the_game_art(linked):
    now, concept = linked["stills"][0]["pictures"]
    assert now["key"] == "side" and concept["key"] != "side"
    assert now["catalog"] == [{"key": "side", "target": "art", "verdict": "approve"}]
    assert concept["catalog"] == [{"key": "side", "target": "concept", "verdict": None}]
    assert now["review"] and concept["review"]


def test_every_creature_picture_has_its_own_answer(linked):
    old, walk, still = linked["creatures"][0]["pictures"]
    assert walk["key"] == "bug:Walk"  # the same drawing as the animation: one answer for both
    assert len({old["key"], walk["key"], still["key"]}) == 3
    assert still["catalog"] == [{"key": "still", "target": "art", "verdict": "approve"}]
    assert still["review"] and not old["review"]  # an old original is there to compare, not waiting for approval


def test_the_index_holds_every_answer_on_the_page(linked, tmp_path):
    path = tmp_path / "page_index.json"
    key = b.write_index(linked, path)
    got = json.loads(path.read_text(encoding="utf-8"))
    assert got["key"] == key and len(key) >= 32
    assert got["answers"]["bug:Walk"] == [{"key": "walk", "target": "art"}]
    assert got["answers"]["side"] == [{"key": "side", "target": "art"}]
    assert {p["key"] for it in linked["creatures"] + linked["stills"] for p in it["pictures"]} <= set(got["answers"])
    assert b.write_index(linked, path) == key  # a page already open keeps working after a rebuild


def test_the_real_game_has_one_catalog_target_per_answer():
    entries = json.loads(b.CATALOG.read_text(encoding="utf-8"))["entries"]
    data = b.build(b.GAME.read_text(encoding="utf-8"), entries)
    for it in data["creatures"] + data["stills"]:
        keys = [p["key"] for p in it["pictures"]]
        assert len(keys) == len(set(keys)) or it.get("actions"), it["id"]
    for targets in b.answers_on(data).values():
        assert len({t["key"] for t in targets}) == len(targets)


def test_a_picture_without_a_concept_keeps_its_own_label():
    entries = {"a": {"current": "a.png", "art_approved": True}, "b": {"current": "b.png", "art_rejected": True}}
    assert b.verdicts(entries, ["a.png", None]) == "approved"
    assert b.verdicts(entries, ["b.png", None]) == "redo"

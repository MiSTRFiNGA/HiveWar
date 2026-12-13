"""Tests for tools/build_art_catalog.py: python -m pytest tools/test_build_art_catalog.py"""
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import build_art_catalog as bc  # noqa: E402


def setup_game(tmp_path, monkeypatch, code):
    (tmp_path / "assets" / "swarm").mkdir(parents=True)
    for n in ["runner_walk_s", "runner_walk_se", "runner_walk_e", "drone_e", "queen_hero", "old_thing"]:
        (tmp_path / "assets" / "swarm" / f"{n}.png").write_bytes(b"png")
    (tmp_path / "index.html").write_text(code, encoding="utf-8")
    monkeypatch.setattr(bc, "ROOT", tmp_path)
    monkeypatch.setattr(bc, "GAME", tmp_path / "index.html")
    monkeypatch.setattr(bc, "CATALOG", tmp_path / "art_review" / "catalog.json")


def entries(tmp_path):
    return json.loads((tmp_path / "art_review" / "catalog.json").read_text(encoding="utf-8"))["entries"]


def test_direction_set_is_one_entry_but_lone_suffix_is_not(tmp_path, monkeypatch):
    setup_game(tmp_path, monkeypatch, "'assets/swarm/runner_walk_s.png' 'assets/swarm/drone_e.png'")
    bc.build()
    e = entries(tmp_path)
    assert "assets/swarm/runner_walk" in e and len(e["assets/swarm/runner_walk"]["others"]) == 2
    assert "assets/swarm/drone_e" in e


def test_unreferenced_file_is_listed_as_unused(tmp_path, monkeypatch):
    setup_game(tmp_path, monkeypatch, "'assets/swarm/queen_hero.png'")
    bc.build()
    e = entries(tmp_path)
    assert e["assets/swarm/queen_hero"]["category"] == "Bosses"
    assert e["assets/swarm/old_thing"]["category"] == bc.UNUSED


def test_rebuild_keeps_verdicts_and_marks_missing(tmp_path, monkeypatch):
    setup_game(tmp_path, monkeypatch, "'assets/swarm/queen_hero.png'")
    bc.build()
    cat = tmp_path / "art_review" / "catalog.json"
    data = json.loads(cat.read_text(encoding="utf-8"))
    data["entries"]["assets/swarm/queen_hero"]["art_approved"] = True
    cat.write_text(json.dumps(data), encoding="utf-8")
    (tmp_path / "assets" / "swarm" / "old_thing.png").unlink()
    bc.build()
    e = entries(tmp_path)
    assert e["assets/swarm/queen_hero"]["art_approved"] is True
    assert e["assets/swarm/old_thing"]["missing"] is True

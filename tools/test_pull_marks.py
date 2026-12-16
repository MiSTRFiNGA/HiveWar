"""Tests for pull_marks.py:  python -m pytest tools/test_pull_marks.py"""
import os
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import pull_marks  # noqa: E402


def shot(folder, stem, when, raw=True):
    folder.mkdir(parents=True, exist_ok=True)
    names = [stem + pull_marks.MARKED] + ([stem + pull_marks.RAW] if raw else [])
    for n in names:
        p = folder / n
        p.write_bytes(b"png")
        os.utime(p, (when, when))


def test_copies_new_pairs_into_the_dated_eric_marks_folder(tmp_path):
    when = time.mktime((2026, 12, 13, 15, 0, 0, 0, 0, -1))
    shot(tmp_path / "src", "HiVE WAR 0001", when)
    out = pull_marks.copy_new(tmp_path / "src", tmp_path / "team")
    dest = tmp_path / "team" / "hw_2026-12-13" / "eric_marks"
    assert out == [dest / "HiVE WAR 0001 marked.png"]
    assert (dest / "HiVE WAR 0001 raw.png").is_file()


def test_skips_shots_already_pulled_and_shots_without_a_raw(tmp_path):
    when = time.mktime((2026, 12, 13, 15, 0, 0, 0, 0, -1))
    shot(tmp_path / "team" / "hw_2026-12-12" / "eric_marks", "HiVE WAR 0001", when)
    shot(tmp_path / "src", "HiVE WAR 0001", when)
    shot(tmp_path / "src", "HiVE WAR 0002", when, raw=False)
    assert pull_marks.copy_new(tmp_path / "src", tmp_path / "team") == []


def test_main_reports_from_a_folder(tmp_path, capsys):
    shot(tmp_path / "src", "HiVE WAR 0003", time.time())
    assert pull_marks.main(["--from", str(tmp_path / "src"), "--team", str(tmp_path / "team")]) == 0
    assert "1 new shot(s)" in capsys.readouterr().out

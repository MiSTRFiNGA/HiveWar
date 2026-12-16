import json

import marks as mk


def make_board(tmp_path, shots=("Game 0001", "Game 0002"), folder="hw_2026-12-13"):
    d = tmp_path / "team" / folder / "eric_marks"
    d.mkdir(parents=True)
    for s in shots:
        (d / f"{s} marked.png").write_bytes(b"m")
        (d / f"{s} raw.png").write_bytes(b"r")
    (d / "zoom_1.jpg").write_bytes(b"x")                      # agent scratch is ignored
    return mk.Board(tmp_path / "team", "hw_*", tmp_path / "marks.json", tmp_path / "marks_log.jsonl"), d


def write_readings(d, *lines):
    (d / "readings.jsonl").write_text("\n".join(json.dumps(x) for x in lines) + "\n", encoding="utf-8")


def test_lists_pairs_newest_first_and_ignores_scratch(tmp_path):
    board, _ = make_board(tmp_path)
    shots = board.shots()
    assert [s["stem"] for s in shots] == ["Game 0002", "Game 0001"]
    assert all(s["status"] == "new" and s["has_raw"] for s in shots)


def test_later_dated_folders_come_first(tmp_path):
    board, _ = make_board(tmp_path)
    d2 = tmp_path / "team" / "hw_2026-12-14" / "eric_marks"
    d2.mkdir(parents=True)
    (d2 / "Game 0001 marked.png").write_bytes(b"m")
    assert board.shots()[0]["id"] == "hw_2026-12-14/Game 0001"


def test_reading_last_line_wins_and_bad_lines_are_skipped(tmp_path):
    board, d = make_board(tmp_path)
    (d / "readings.jsonl").write_text(
        json.dumps({"shot": "Game 0001", "reading": "old", "at": "2026-12-13 03:00 PM"}) + "\n{broken\n"
        + json.dumps({"shot": "Game 0001", "reading": "tree too tall", "at": "2026-12-13 03:10 PM"}) + "\n",
        encoding="utf-8")
    s = {x["stem"]: x for x in board.shots()}["Game 0001"]
    assert s["reading"] == "tree too tall"


def test_confirm_and_correct_save_and_log(tmp_path):
    board, _ = make_board(tmp_path)
    assert board.answer("hw_2026-12-13/Game 0001", "confirm")[0]
    assert board.answer("hw_2026-12-13/Game 0002", "correct", "the shadow, not the tree")[0]
    s = {x["stem"]: x for x in board.shots()}
    assert s["Game 0001"]["status"] == "confirmed"
    assert s["Game 0002"]["status"] == "corrected" and s["Game 0002"]["text"] == "the shadow, not the tree"
    assert len((tmp_path / "marks_log.jsonl").read_text().splitlines()) == 2


def test_correct_needs_text_and_bad_input_is_refused(tmp_path):
    board, _ = make_board(tmp_path)
    assert not board.answer("hw_2026-12-13/Game 0001", "correct", " ")[0]
    assert not board.answer("hw_2026-12-13/Game 0001", "approve")[0]
    assert not board.answer("hw_2026-12-13/Nope", "confirm")[0]
    assert not board.answer("../x/Game 0001", "confirm")[0]
    assert not (tmp_path / "marks.json").exists()


def test_fixed_then_reopened_by_a_later_correction(tmp_path):
    board, d = make_board(tmp_path)
    sid = "hw_2026-12-13/Game 0001"
    board.answer(sid, "correct", "the bush", now=1765656000)            # earlier than the fix below
    write_readings(d, {"shot": "Game 0001", "reading": "bush", "at": "2026-12-13 03:00 PM"},
                   {"shot": "Game 0001", "fixed": "bush scaled 0.6, abc123", "at": "2099-01-01 01:00 PM"})
    assert board.shots()[-1]["status"] == "fixed"
    write_readings(d, {"shot": "Game 0001", "fixed": "bush scaled", "at": "2000-01-01 01:00 PM"})
    assert board.shots()[-1]["status"] == "corrected"


def test_image_only_serves_board_files(tmp_path):
    board, d = make_board(tmp_path)
    assert board.image("hw_2026-12-13/Game 0001", "raw") == d / "Game 0001 raw.png"
    assert board.image("hw_2026-12-13/Game 0001", "zoom") is None
    assert board.image("hw_2026-12-13/../../x", "raw") is None
    other = tmp_path / "team" / "z1_2026-12-13" / "eric_marks"
    other.mkdir(parents=True)
    (other / "Game 0001 raw.png").write_bytes(b"r")
    assert board.image("z1_2026-12-13/Game 0001", "raw") is None        # another game's folder


def test_real_hw_board_reads():
    assert isinstance(mk.BOARD.shots(), list)

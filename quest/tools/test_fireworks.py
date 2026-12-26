"""Builds quest/cpp/fireworks_test.cpp on the desktop and runs it.

    python quest/tools/test_fireworks.py      (needs Visual Studio 2022 Build Tools)
"""
import pathlib
import subprocess
import tempfile

from preview import VCVARS

CPP = pathlib.Path(__file__).resolve().parents[1] / "cpp"
SOURCES = ["fireworks_test.cpp", "fireworks.cpp"]


def main() -> int:
    with tempfile.TemporaryDirectory() as work:
        script = pathlib.Path(work) / "build.bat"
        files = " ".join(f'"{CPP / name}"' for name in SOURCES)
        script.write_text(f'@call "{VCVARS}" >nul 2>nul\n@cl /nologo /std:c++17 /EHsc /O1 /D_CRT_SECURE_NO_WARNINGS /I"{CPP}" {files} /Fe:test.exe\n')
        built = subprocess.run(["cmd", "/c", str(script)], cwd=work, capture_output=True, text=True, check=False)
        if built.returncode:
            print(built.stdout, built.stderr)
            return 1
        return subprocess.run([f"{work}/test.exe"], cwd=work, check=False).returncode


if __name__ == "__main__":
    raise SystemExit(main())

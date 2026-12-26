"""Desktop preview of the Quest 3D views, no headset needed.

Plays index.html headless with a simple bot, captures what quest_scene.js would send the headset, and draws it with
the app's own C++ renderer (preview.cpp, through ANGLE).

    python quest/tools/preview.py [--level 3] [--times 6,20] [--boss] [--js "page code run just before each picture, to stage a scene"]

Pictures land in quest/build/preview/ (gitignored): <n>_flat.png, <n>_chase.png (+ _wide, _side, _back), <n>_table.png, <n>_fp.png.
Needs: Visual Studio 2022 Build Tools, the Android NDK, Playwright with its Chromium.
"""
import argparse
import functools
import http.server
import os
import pathlib
import re
import shutil
import subprocess
import threading

from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]
WORK = ROOT / "quest" / "build" / "preview"
VCVARS = r"C:\Program Files (x86)\Microsoft Visual Studio\2022\BuildTools\VC\Auxiliary\Build\vcvars64.bat"
NDK_INC = pathlib.Path("C:/Android/Sdk/ndk/28.2.13676358/toolchains/llvm/prebuilt/windows-x86_64/sysroot/usr/include")
OPENXR = "D:/Dev/QuestPorts/gcn/rebelstrike-recomp/build-android/_deps/openxr_aar-src/prefab/modules/headers/include"
STB = pathlib.Path("D:/Dev/QuestPorts/botw-bettervr/include/stb_image.h")

# Keeps the squad under the nearest threat or good gate, and alive.
BOT = """(seconds) => {
  G.paused = true;                                  // the page's own loop stands still while we step the game
  const dt = 1 / 60;
  for (let t = 0; t < seconds; t += dt) {
    G.paused = false;
    let tx = G.px, best = -1e9;
    enemies.each(e => { if (e.y > best && e.y < playerY()) { best = e.y; tx = e.x; } });
    for (const g of gates) if (g.live && g.val > 0 && g.y > 300) { const r = gateRect(g); tx = r.x + r.w / 2; }
    G.px += Math.max(-300 * dt, Math.min(300 * dt, tx - G.px));
    if (G.squad < 12) G.squad = 12;
    update(dt);
  }
  QuestScene.publish(3, false);
  const out = { world: QuestScene.lastWorld, frame: QuestScene.lastFrame, squad: G.squad, level: G.level, state: G.state };
  G.paused = false;                                 // for the flat picture; the next call steps on from there
  return out;
}"""


def angle_dir():
    """A folder with a full ANGLE build (newer Chromium ships only a small stub DLL without the GL exports)."""
    local = pathlib.Path(os.environ["LOCALAPPDATA"])
    hits = [*local.glob("ms-playwright/chromium*/*/libGLESv2.dll"), *local.glob("Programs/Microsoft VS Code/*/libGLESv2.dll")]
    for dll in hits:
        if dll.stat().st_size > 2_000_000 and (dll.parent / "libEGL.dll").exists():
            return dll.parent
    raise SystemExit("no full ANGLE build found (Playwright Chromium or VS Code)")


def build():
    exe, cpp = WORK / "preview.exe", ROOT / "quest" / "cpp"
    sources = [ROOT / "quest/tools/preview.cpp", cpp / "scene3d.cpp", cpp / "views.cpp", cpp / "effects.cpp", cpp / "fireworks.cpp", cpp / "fireworks_draw.cpp"]
    newest = max(p.stat().st_mtime for p in [*sources, *cpp.glob("*.h")])
    if exe.exists() and exe.stat().st_mtime > newest:
        return exe
    inc, angle = WORK / "include", angle_dir()
    for d in ("GLES3", "EGL", "KHR"):
        shutil.copytree(NDK_INC / d, inc / d, dirs_exist_ok=True)
    (inc / "android").mkdir(parents=True, exist_ok=True)
    (inc / "android" / "log.h").write_text(
        "#pragma once\n#include <cstdio>\n#define ANDROID_LOG_INFO 4\n#define ANDROID_LOG_ERROR 6\n"
        "#define __android_log_print(level, tag, ...) (std::fprintf(stderr, __VA_ARGS__), std::fputc('\\n', stderr))\n")
    shutil.copy(STB, inc / "stb_image.h")
    script = ["@echo off", f'call "{VCVARS}" >nul']
    for dll in ("libGLESv2", "libEGL"):
        shutil.copy(angle / f"{dll}.dll", WORK)
        script.append(f'dumpbin /exports "{WORK / dll}.dll" > "{WORK / dll}.txt"')
    run_bat(script)
    for dll in ("libGLESv2", "libEGL"):
        names = re.findall(r"^\s+\d+\s+[0-9A-F]+\s+[0-9A-F]+\s+((?:gl|egl)[A-Z]\w+)", (WORK / f"{dll}.txt").read_text(), re.M)
        (WORK / f"{dll}.def").write_text(f"LIBRARY {dll}.dll\nEXPORTS\n" + "\n".join(names))
    libs = [f'lib /nologo /machine:x64 /def:"{WORK / d}.def" /out:"{WORK / d}.lib" >nul' for d in ("libGLESv2", "libEGL")]
    defines = "/DEGLAPI= /DKHRONOS_STATIC /D_USE_MATH_DEFINES /DNOMINMAX /D_CRT_SECURE_NO_WARNINGS /DWIN32_LEAN_AND_MEAN"
    cl = (f'cl /nologo /std:c++17 /O2 /EHsc /utf-8 {defines} /I"{inc}" /I"{cpp}" /I"{OPENXR}" '
          + " ".join(f'"{s}"' for s in sources) + f' /Fo"{WORK}\\\\" /Fe"{exe}" "{WORK}\\libGLESv2.lib" "{WORK}\\libEGL.lib"')
    run_bat([*script[:2], *libs, cl])
    return exe


def run_bat(lines):
    bat = WORK / "_step.bat"
    bat.write_text("\r\n".join(lines) + "\r\nexit /b %errorlevel%\r\n")
    done = subprocess.run(["cmd", "/c", str(bat)], capture_output=True, text=True)
    if done.returncode:
        raise SystemExit(done.stdout + done.stderr)


def font_sheet():
    """Stands in for SceneImages.java font(): same cells, Arial Black instead of Android's sans-serif-black."""
    sheet = Image.new("RGBA", (16 * 64, 6 * 80))
    face = ImageFont.truetype("C:/Windows/Fonts/ariblk.ttf", 54)
    for i in range(95):
        cell = Image.new("RGBA", (128, 80))
        ImageDraw.Draw(cell).text((64, 61), chr(32 + i), font=face, anchor="ms", fill="white", stroke_width=5, stroke_fill=(16, 8, 26))
        box = cell.getbbox()
        if box and box[2] - box[0] > 62:
            cell = cell.crop((box[0], 0, box[2], 80)).resize((62, 80))
        else:
            cell = cell.crop((32, 0, 96, 80))
        sheet.paste(cell, (i % 16 * 64 + (64 - cell.width) // 2, i // 16 * 80))
    sheet.save(WORK / "font.png")


def capture(level, times, boss, stage):
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    handler = functools.partial(Quiet, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        page = p.chromium.launch().new_page(viewport={"width": 540, "height": 960})
        page.on("pageerror", lambda e: print("page error:", e))
        page.goto(f"http://127.0.0.1:{server.server_port}/index.html?quest")
        page.wait_for_timeout(4000)
        page.evaluate("(level) => { G.level = level; levelStart(); G.state = 'play'; }", level)
        page.wait_for_timeout(1500)
        if boss:
            page.evaluate("() => { G.levelT = 1e6; }")
        was = 0
        for n, t in enumerate(times):
            got = page.evaluate(BOT, t - was)
            if stage:
                page.evaluate(stage)
                got = page.evaluate(BOT, 0)
            was = t
            (WORK / "world.txt").write_text(got["world"])
            (WORK / f"frame_{n}.txt").write_text(got["frame"])
            page.screenshot(path=str(WORK / f"{n}_flat.png"))
            print(f"frame {n}: t={t}s level {got['level']} {got['state']} squad {got['squad']}")
    server.shutdown()


def main():
    a = argparse.ArgumentParser()
    a.add_argument("--level", type=int, default=1)
    a.add_argument("--times", default="6,20")
    a.add_argument("--boss", action="store_true")
    a.add_argument("--js", default="", help="page code run just before each picture")
    a.add_argument("--keep", action="store_true", help="draw the last capture again (after a C++ change)")
    o = a.parse_args()
    WORK.mkdir(parents=True, exist_ok=True)
    times = [float(t) for t in o.times.split(",")]
    font_sheet()
    if not o.keep:
        capture(o.level, times, o.boss, o.js)
    exe = build()
    for n in range(len(times)):
        subprocess.run([str(exe), str(ROOT / "assets"), str(WORK), str(n), str(WORK)], check=True, cwd=WORK)
        for ppm in WORK.glob(f"{n}_*.ppm"):
            Image.open(ppm).resize((1000, 1000), Image.LANCZOS).save(ppm.with_suffix(".png"))
            ppm.unlink()


if __name__ == "__main__":
    main()

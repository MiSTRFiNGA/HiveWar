"""Cuts the swarm's sounds out of the library Eric licensed (D:/Drive/AI/_shared/assets/SOUNDS.md).

    python tools/cut_swarm_sounds.py [library]      writes assets/city/snd/*.mp3 (needs ffmpeg)

Uses Maple Lane's cutter: one take, no silence before it, even loudness. The roar of the whole swarm is mixed here from dozens of the
same voices plus running feet, and its end is faded into its start so it can loop. The source files stay where they are.
"""
from __future__ import annotations

import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

OUT = Path(__file__).resolve().parents[1] / "assets" / "city" / "snd"
sys.path.insert(0, "D:/Dev/MapleLane-Merge/Unreal/Tools")
sys.argv = sys.argv[:2]
from cut_sounds import SR, cut, even, find, load  # noqa: E402

MAN, HIT, SHELL, BOOM = "CREATURES/HUMANOID/CREAHmn_", "BULLETS/IMPACT/BLLTImpt_", "BULLETS/SHELL/BLLTShel_", "EXPLOSIONS/DESIGNED/EXPLDsgn_"
WHOLE = -1  # instead of a take: the loudest stretch
# name: (longest seconds, file start, which take)
CUTS = {
    "hit1": (0.28, HIT + "Gory Bullet Impact Body Small", WHOLE), "hit2": (0.34, HIT + "Gory Bullet Impact Body Medium", WHOLE),
    "hit3": (0.42, HIT + "Gory Bullet Impact Body Large", WHOLE), "hit4": (0.4, HIT + "Small Impact Body Flesh 01", 0),
    "hit5": (0.4, HIT + "Small Impact Body Flesh 02", 0), "hit6": (0.4, HIT + "Small Impact Body 01", 0),
    "fall1": (0.5, HIT + "Large Impact Body 01", 0), "fall2": (0.5, HIT + "Large Impact Body 02", 0),
    "fall3": (0.6, "FOLEY/FEET/FOLYFeet_Jumping Barefoot On Sports Mat", 0),
    "die1": (1.5, MAN + "Choking Zombie Dying 02", 0), "die2": (1.4, MAN + "Die 03", 0), "die3": (1.4, MAN + "Die Gurgling High 01", 0),
    "die4": (1.5, MAN + "Orc Male Death 03", 0), "die5": (1.2, MAN + "Male Throaty Pain Short 01", 0), "die6": (1.2, MAN + "Male Throaty Pain Short 01", 1),
    "die7": (1.3, MAN + "Painful Cry High 02", 0), "die8": (1.4, MAN + "Die High 03", 0),
    "hurt1": (0.7, MAN + "Orc Male Pain Small 03", 0), "hurt2": (0.7, MAN + "Orc Male Pain Medium 03", 0), "hurt3": (0.7, MAN + "Choking Zombie Short 01", 0),
    "snarl1": (1.1, MAN + "Growl Attack 03", 0), "snarl2": (1.1, MAN + "Growl Attack High 03", 0), "snarl3": (1.1, MAN + "Growl Attack Throaty 01", 0),
    "snarl4": (1.1, MAN + "Aggressive Snarl Growl Short Male 01", 0), "snarl5": (1.2, MAN + "Growl Aggressive Short 01", 0),
    "scream1": (2.2, MAN + "Scream High 03", 0), "scream2": (2.2, MAN + "Deep Throaty Inhale Scream Growl Medium Male 03", 0), "scream3": (2.2, MAN + "Grunt Scream Growl Male 03", 0),
    "shell1": (0.7, SHELL + "Bullet Shell Drop Concrete .308 Winchester Mic 01", 0), "shell2": (0.7, SHELL + "Bullet Shell Drop Concrete .308 Winchester Mic 01", 1),
    "blast1": (1.8, BOOM + "Explosion Small Short Close Debris 01", 0), "blast2": (2.6, BOOM + "Explosion Medium Close Fire 02", 0),
}
ROAR_VOICES = [n for n in CUTS if n[:-1] in ("snarl", "hurt", "scream", "die")]
ROAR_SECONDS, ROAR_BLEND = 12, 2


def loudest(start: str, seconds: float) -> np.ndarray:
    x, size = load(find(start)), int(seconds * SR)
    total = np.concatenate([[0], np.cumsum(np.square(x))])
    first = max(0, int(np.argmax(total[size:] - total[:-size])) - SR // 100)
    piece = x[first:first + size].copy()
    piece[:SR // 200] *= np.linspace(0, 1, SR // 200)
    piece[-size // 2:] *= np.linspace(1, 0, len(piece[-size // 2:]))
    return piece / (np.abs(piece).max() + 1e-9)


def at_speed(x: np.ndarray, speed: float) -> np.ndarray:
    return np.interp(np.arange(0, len(x) - 1, speed), np.arange(len(x)), x)


def roar(voices: list[np.ndarray]) -> np.ndarray:
    """Many throats at once, most of them far off, over the drumming of feet."""
    rng, size = np.random.default_rng(7), (ROAR_SECONDS + ROAR_BLEND) * SR
    out = np.zeros(size + 4 * SR)
    for _ in range(230):
        v = at_speed(voices[rng.integers(len(voices))], rng.uniform(0.68, 1.1))
        far = rng.uniform(0.12, 0.6)
        v = np.convolve(v, np.ones(int(3 + (0.6 - far) * 30)) / int(3 + (0.6 - far) * 30), "same")      # far voices lose their edge
        i = rng.integers(0, size)
        out[i:i + len(v)] += v * far
    feet = load(find("FOLEY/FEET/FOLYFeet_Running Barefoot On Sports Mat"))
    feet = feet / (np.abs(feet).max() + 1e-9)
    for _ in range(26):
        s = rng.integers(0, max(1, len(feet) - size)) if len(feet) > size else 0
        f = at_speed(feet[s:], rng.uniform(0.8, 1.2))[:size]
        i = rng.integers(0, SR)
        out[i:i + len(f)] += f * rng.uniform(0.15, 0.4)
    out, blend = out[:size], ROAR_BLEND * SR
    up = np.sqrt(np.linspace(0, 1, blend))
    out[:blend] = out[:blend] * up + out[-blend:] * up[::-1]
    return out[:-blend]


def band(x: np.ndarray, low: float, high: float) -> np.ndarray:
    f = np.fft.rfft(x)
    hz = np.fft.rfftfreq(len(x), 1 / SR)
    f *= 1 / (1 + (low / np.maximum(hz, 1)) ** 4) / (1 + (hz / high) ** 4)
    return np.fft.irfft(f, len(x))


def rifle(take: int, blast: np.ndarray, metal: np.ndarray) -> np.ndarray:
    """One rifle shot. The library has no gunfire, so it is built up: the crack, the punch in the chest, the bolt, the street's echo."""
    rng, n = np.random.default_rng(40 + take), int(0.42 * SR)
    t, bend = np.arange(n) / SR, rng.uniform(0.92, 1.08)
    noise = rng.standard_normal(n)
    crack = band(noise, 1400, 7500) * np.exp(-t / 0.01) * 2.2
    body = band(noise, 220, 1900 * bend) * np.exp(-t / 0.034) * 3.2
    punch = np.sin(2 * np.pi * (70 * t + 2.6 * bend * (1 - np.exp(-t / 0.022)))) * np.exp(-t / 0.04) * 0.34
    boom = np.zeros(n)
    piece = at_speed(blast, 1.5 * bend)[:n]
    boom[:len(piece)] = band(piece, 160, 2600) * np.exp(-t[:len(piece)] / 0.11) * 1.1
    click = np.zeros(n)
    at, piece = int(rng.uniform(0.05, 0.065) * SR), at_speed(metal, 1.3 * bend)[:int(0.05 * SR)]
    click[at:at + len(piece)] = piece * np.exp(-np.arange(len(piece)) / SR / 0.012) * 0.16
    echo = np.zeros(n)
    for wait, loud in ((0.061, 0.16), (0.097, 0.11), (0.143, 0.07)):
        i = int(wait * bend * SR)
        echo[i:] += band(body + boom, 200, 1300)[:n - i] * loud
    out = np.tanh((crack * 0.8 + body + punch + boom) * 1.3) + click + echo
    return out * np.minimum(1, (n - np.arange(n)) / (0.08 * SR))


def save(name: str, sound: np.ndarray, peak: float, folder: str) -> None:
    wav = Path(folder) / f"{name}.wav"
    sf.write(wav, sound / (np.abs(sound).max() + 1e-9) * peak, SR, subtype="PCM_16")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-ac", "1", "-b:a", "80k", str(OUT / f"{name}.mp3")], check=True)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as folder:
        done = {}
        for name, (longest, start, which) in CUTS.items():
            done[name] = even(loudest(start, longest) if which == WHOLE else cut(start, which, longest))
            save(name, done[name], 0.9, folder)
            print(name, round(len(done[name]) / SR, 2), "s")
        metal = cut(HIT + "Metal Airsoft Gun Impact Double", 0, 0.2)
        for take in range(5):
            save(f"gun{take + 1}", rifle(take, done["blast1"], metal), 0.9, folder)
        save("roar", np.tanh(roar([done[n] for n in ROAR_VOICES]) * 0.5), 0.85, folder)


if __name__ == "__main__":
    main()

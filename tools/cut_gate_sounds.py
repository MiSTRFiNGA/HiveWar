"""Makes the three sounds of running through a barrier (assets/city/snd/gate_*.mp3): glass and arcs from Eric's licensed library
under a tone that climbs for a win, rings for a weapon and falls for a loss.

    python tools/cut_gate_sounds.py            needs ffmpeg and the library in D:/-=SFX=- (see D:/Drive/AI/_shared/assets/SOUNDS.md)
"""
import subprocess
from pathlib import Path

import numpy as np

RATE, LENGTH = 48000, 1.9
LIBRARY = Path("D:/-=SFX=-")
OUT = Path(__file__).resolve().parents[1] / "assets/city/snd"
GLASS = "BULLETS/IMPACT/BLLTImpt_Bullet Impact Glass Window Large Mono_B00M_ONE.wav"
ARC = "ELECTRICITY/ARC/ELECArc_Arc Discharge Swell Large 01_B00M_ONE.wav"


def take(name, seconds):
    """The loudest hit of a file as mono, starting just before it."""
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(LIBRARY / name), "-ac", "1", "-ar", str(RATE), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32)
    at = max(0, int(np.argmax(np.abs(x))) - int(0.01 * RATE))
    x = x[at:at + int(seconds * RATE)].copy()
    x *= np.minimum(1, (len(x) - np.arange(len(x))) / (0.25 * RATE))
    return x / np.abs(x).max()


def note(freq, start, seconds, bend=1.0):
    t = np.arange(int(seconds * RATE)) / RATE
    phase = 2 * np.pi * np.cumsum(freq * bend ** (t / seconds)) / RATE
    body = sum(np.sin(phase * k + k) / k ** 1.7 for k in (1, 2, 3, 5))
    return start, body * np.minimum(1, t / 0.006) * np.exp(-t * 4.2 / seconds)


def rush(up):
    """Air pulled in (or pushed out) as the barrier goes."""
    n = int(0.7 * RATE)
    f = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    noise, out, low = np.random.default_rng(7).normal(size=n), np.zeros(n), 0.0
    for i in range(n):
        low += (noise[i] - low) * (0.01 + 0.25 * f[i] ** 2)
        out[i] = low
    return out * np.sin(np.linspace(0, np.pi, n)) / np.abs(out).max()


def mix(parts):
    x = np.zeros(int(LENGTH * RATE))
    for start, clip, gain in parts:
        a = int(start * RATE)
        n = min(len(clip), len(x) - a)
        x[a:a + n] += clip[:n] * gain
    echo = np.zeros_like(x)
    for delay, gain in ((0.083, 0.28), (0.171, 0.17), (0.29, 0.1)):
        d = int(delay * RATE)
        echo[d:] += x[:-d] * gain
    x = np.tanh((x + echo) * 1.15)
    x *= np.minimum(1, (len(x) - np.arange(len(x))) / (0.3 * RATE))
    return 0.89 * x / np.abs(x).max()


def main():
    glass, arc = take(GLASS, 1.5), take(ARC, 1.0)
    thump = np.sin(2 * np.pi * np.cumsum(np.linspace(120, 38, int(0.4 * RATE))) / RATE) * np.exp(-np.linspace(0, 6, int(0.4 * RATE)))
    climb = [note(f, 0.06 + i * 0.075, 0.95) for i, f in enumerate((293.7, 440.0, 587.3, 880.0, 1174.7))]
    ring = [note(f, 0.05 + i * 0.12, 1.4) for i, f in enumerate((220.0, 329.6, 440.0, 659.3))]
    fall = [note(f, 0.04 + i * 0.13, 1.0, 0.72) for i, f in enumerate((233.1, 196.0, 146.8))]
    sounds = {
        "gate_more": [(0, glass, 0.6), (0, thump, 0.8), (0, rush(True), 0.4)] + [(s, n, 0.26) for s, n in climb],
        "gate_weapon": [(0, glass, 0.45), (0, arc, 0.5), (0, thump, 1.0), (0, rush(True), 0.4)] + [(s, n, 0.3) for s, n in ring],
        "gate_less": [(0, glass, 0.7), (0.02, arc, 0.35), (0, thump, 1.1), (0, rush(False), 0.5)] + [(s, n, 0.3) for s, n in fall],
    }
    for name, parts in sounds.items():
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(RATE), "-ac", "1", "-i", "-", "-b:a", "128k", str(OUT / f"{name}.mp3")],
                       input=mix(parts).astype(np.float32).tobytes(), check=True)
        print(name, (OUT / f"{name}.mp3").stat().st_size)


if __name__ == "__main__":
    main()

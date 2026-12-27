"""Builds the sounds of the 14 guns, the vehicles, the boss's feet, the orbs and the two fanfares (assets/city/snd/*.mp3).

    python tools/cut_weapon_sounds.py [name ...]      all, or just the ones that start like this; needs ffmpeg

Each sound is a few recordings from Eric's licensed library (D:/Drive/AI/_shared/assets/SOUNDS.md) laid over each other, cut tight,
and brought to the same loudness. w<gun>_<1..3> follow the order of WEAPONS in index.html. The source files stay where they are.
"""
from __future__ import annotations

import subprocess
import sys
from functools import lru_cache
from math import gcd
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy.signal import resample_poly

SR = 48000
LIBRARY = Path("D:/-=SFX=-")
OCULAR = "Ocular Sounds - The Ultimate Sound FX Bundle (All in One) - 4000+/The Ultimate Sound FX Bundle/"
OUT = Path(__file__).resolve().parents[1] / "assets/city/snd"
LOUD, PEAK, SHARE = 0.27, 0.92, 0.42      # loudest tenth of a second, the ceiling, and how much of a sound lies above 500 Hz
SCI, AUTO, SHOT, ART = "GUNS/SCIFI/*Sci Fi ", "GUNS/AUTOMATIC/*", "GUNS/SHOTGUN/*", "GUNS/ARTILLERY/*"
BOOM, REAL, HIT, CRASH = "EXPLOSIONS/DESIGNED/*", "EXPLOSIONS/REAL/*", "BULLETS/IMPACT/*", "DESTRUCTION/CRASH & DEBRIS/*"
ARC, ELEC, SPARK, CHEM = "ELECTRICITY/ARC/*", "ELECTRICITY/MISC/*", "ELECTRICITY/SPARKS/*", "CHEMICALS/REACTION/*"
FIRE, STEP = OCULAR + "The Cinematic Elements Collection/Cinematic Fire/*", OCULAR + "The Complete Sci-Fi Collection/Footsteps of Robots/*"
HITS, BRAAM = OCULAR + "The Complete Impacts Collection/Epic Hits Vol. *", OCULAR + "The Complete Impacts Collection/Powerful Braaams/*"

# gun: (seconds, [(recording, gain, speed, delay)]); a list of recordings gives each of the three variations its own
GUNS = {
    0: (0.42, [([AUTO + "AK47 Exterior Fire Single Close 01", AUTO + "AK47 Exterior Fire Single Close 02", AUTO + "AK47 Exterior Fire Single Huge"], 1, 1, 0),
               (AUTO + "M4 Fire Single Bass", 0.7, 0.9, 0), (HIT + "Metal Airsoft Gun Impact Double", 0.12, 1.3, 0.06)]),
    1: (0.3, [([SCI + "Plasma Blaster 01", SCI + "Plasma Blaster 02", SCI + "Plasma Blaster 03"], 1, 1.25, 0),
              (SCI + "Plasma Gun Fire 01", 0.5, 1.5, 0.035), (AUTO + "M4 Fire Single 01", 0.3, 1.2, 0)]),
    2: (0.5, [([SHOT + "Winchester 1300 Fire Single 01", SHOT + "Maverick 88 FM Fire Single 01", SHOT + "Ithaca M37 Fire Single 01"], 1, 0.95, 0),
              (SCI + "Shot Metal Shotgun", 0.6, 1, 0), (SCI + "Shot Laser Zap Metal", 0.35, 1.2, 0.01)]),
    3: (0.7, [([SCI + "Shot Heavy Gun", SCI + "Big Futuristic Gun 01", SCI + "Big Futuristic Gun 02"], 1, 0.85, 0),
              (BOOM + "Explosion Small Short Close 01", 0.6, 0.8, 0), (SCI + "Plasma Emitter Fire", 0.4, 0.8, 0)]),
    4: (2.4, [([SCI + "Phaser Cannon", SCI + "Giant Phaser Gun 01", SCI + "Giant Phaser Gun 02"], 1, 0.85, 0),
              (BOOM + "Sci Fi Massive Blast Strike", 0.8, 1, 0), (ELEC + "Strong Discharge Reverberant", 0.6, 1, 0.03)]),
    5: (0.8, [([FIRE + "Flamethrower Whoosh*", FIRE + "Heavy Gas Burst Ignition, Delay*", FIRE + "Gas Burst, Exhaust 1*"], 1, 1, 0),
              ("CHEMICALS/MISC/*Bunsen Burner Inflame", 0.5, 0.8, 0)]),
    6: (1.3, [([SCI + "Rail Gun Metal Big", SCI + "Sniper Rifle Shot 01", SCI + "Sniper Rifle Shot 02"], 1, 1, 0),
              ("GUNS/RIFLE/*Mosin Nagant Fire Single Big", 0.7, 1, 0), (ARC + "Toepler Glass Plate Discharge Sizzle Short", 0.4, 1, 0.1)]),
    7: (1.6, [([ART + "RPG Rocket Propelled Grenade Shot Close", ART + "Missile Small Fire Stationary Close", ART + "Missile Medium Fire Stationary Close"], 1, 1.05, 0),
              (SCI + "Shot Grenade Launcher", 0.6, 0.9, 0)]),
    8: (0.36, [([SCI + "Small Futuristic Gun 01", SCI + "Small Futuristic Gun 02", SCI + "Small Futuristic Gun 03"], 1, 1.1, 0),
               (AUTO + "M4 Fire Single 02", 0.6, 1.15, 0)]),
    9: (0.85, [([ART + "Missile Small Fire Stationary Close", ART + "Missile Truck Fire", ART + "RPG Rocket Propelled Grenade Shot Close"], 1, 1.6, 0),
               (SCI + "Underwater Torpedo Fire 01", 0.4, 1.5, 0)]),
    10: (0.6, [([SPARK + "Sparks Phaser Rise 01", SPARK + "Sparks Phaser Rise 02", SCI + "Shot Laser Zap Metal"], 1, 1.1, 0),
               (SCI + "Plasma Gun Fire Sweep", 0.5, 1.2, 0)]),
    11: (1.0, [([SCI + "Whipping Lightning Rifle 01", SCI + "Whipping Lightning Rifle Bass", SPARK + "Futuristic Electric Spark"], 1, 1, 0),
               (ARC + "Arc Discharge Wire Aggressive", 0.7, 1, 0), (BOOM + "Thunder", 0.4, 1.4, 0)]),
    12: (0.9, [([SCI + "Grenade Launcher Fire", SCI + "Shot Grenade Launcher", SCI + "Shot Power Shot"], 1, 0.9, 0),
               (SCI + "Low Seismic Blast", 0.7, 1.1, 0)]),
    13: (0.5, [([SCI + "Shot Slime Shotgun 01", SCI + "Shot Slime Shotgun 02", SCI + "Shot Bubble Burst"], 1, 1.1, 0),
               ("GUNS/SUPPRESSOR/*", 0.5, 1, 0), (CHEM + "Chemical Reactions Acid Steam Puff Short", 0.35, 1.2, 0.05)]),
}
# name: (seconds, how loud beside the guns, layers)
OTHERS = {
    "nova_blast": (2.4, 1.15, [(BOOM + "Sci Fi Large Explosion", 1, 1, 0), (BOOM + "Sci Fi Explosion Impact", 0.7, 0.9, 0)]),
    "toxin_cloud": (2.0, 0.7, [(CHEM + "Chemical Reactions Acid Steam Puff Long", 1, 1, 0), (CHEM + "Baking Soda And Vinegar Fizz Long", 0.6, 1, 0)]),
    **{f"car_hit{i + 1}": (0.4, 0.8, [(HIT + f"Bullet Impact Car Door Cal {c}", 1, 1, 0)]) for i, c in enumerate((".22 XY", ".223 XY", ".223 MS", "7.62mm XY"))},
    "car_blast1": (2.8, 1.2, [(REAL + "Explosion Large Close Crisp", 1, 1, 0), (CRASH + "Car Crash 01", 0.6, 1, 0.12), (CRASH + "Trash Scrap Dump Complex", 0.35, 1, 0.5)]),
    "car_blast2": (2.8, 1.2, [(BOOM + "Explosion Medium Close Debris", 1, 0.9, 0), (CRASH + "Car Crash 02", 0.6, 1, 0.1), (CRASH + "Trash Scrap Drop From Truck Bed", 0.4, 1, 0.45)]),
    "car_blast3": (2.8, 1.2, [(BOOM + "Explosion Medium Close Fire 01", 1, 0.9, 0), (CRASH + "Car Crash Medium 01", 0.6, 1, 0.1), (CRASH + "Car Piece Thrown At Scrap Pile 01", 0.5, 1, 0.6)]),
    "car_land1": (1.5, 1.05, [(CRASH + "Car Crash Medium 02", 1, 0.9, 0), (CRASH + "Heavy Concrete Block Drop On Car", 0.8, 0.9, 0), (CRASH + "Impact Metal Rattle Hard 01", 0.4, 1, 0.1)]),
    "car_land2": (1.5, 1.05, [(CRASH + "Car Crash Medium 03", 1, 0.85, 0), (CRASH + "Heavy Concrete Block Drop On Car", 0.8, 0.8, 0), (CRASH + "Impact Metal Rattle Hard 02", 0.4, 1, 0.1)]),
    **{f"boss_step{i + 1}": (0.95, 1.05, [(STEP + f"{s}*", 0.8, 0.7, 0), (BOOM + "Sci Fi Low Impact Explosion", 0.9, v, 0), (CRASH + "Crash Detailed Hard", 0.3, 0.8, 0.02)])
       for i, (s, v) in enumerate((("Large Alien Robot Footsteps,Metal Resonance Hit", 1.3), ("Large Autonomous Robot Footsteps, Walking", 1.15), ("_ War Robot Footsteps, Bass Noise", 1.4)))},
}


@lru_cache(None)
def read(pattern: str) -> np.ndarray:
    """A recording as mono from its loudest hit on, starting right where the hit begins."""
    files = sorted(p for p in LIBRARY.glob(pattern if pattern.endswith("*") else pattern + "*") if p.suffix == ".wav")
    if not files:
        raise FileNotFoundError(pattern)
    x, rate = sf.read(files[0], always_2d=True, frames=60 * sf.info(files[0]).samplerate)
    one = x.mean(axis=1)
    if np.sqrt(np.mean(one ** 2)) < 0.5 * np.sqrt(np.mean(x[:, 0] ** 2)):
        one = x[:, 0]                      # the two sides cancel each other out
    g = gcd(rate, SR)
    one = resample_poly(one, SR // g, rate // g)
    top = int(np.argmax(np.abs(one)))
    before = np.abs(one[max(0, top - SR // 4):top + 1])
    quiet = np.flatnonzero(before < 0.08 * before[-1])
    runs = np.flatnonzero(np.convolve(before < 0.12 * before[-1], np.ones(240), "valid") == 240)    # 5 ms of near silence
    first = top - len(before) + 1 + (int(runs[-1]) + 230 if len(runs) else int(quiet[0]) if len(quiet) else 0)
    return one[max(0, first):] / np.abs(one).max()


def at_speed(x: np.ndarray, speed: float) -> np.ndarray:
    return np.interp(np.arange(0, len(x) - 1, speed), np.arange(len(x)), x)


def layer(seconds: float, parts: list, vary: int = 0) -> np.ndarray:
    out, bend = np.zeros(int(seconds * SR)), (1.0, 0.95, 1.05)[vary]
    for name, gain, speed, delay in parts:
        x = at_speed(read(name[vary] if isinstance(name, list) else name)[:int((seconds + 1) * SR * 2)], speed * bend)
        a = int(delay * SR)
        n = min(len(x), len(out) - a)
        out[a:a + n] += x[:n] * gain * np.minimum(1, (n - np.arange(n)) / (0.03 * SR))
    return out


def tilt(x: np.ndarray, low: float) -> np.ndarray:
    """Turns everything under about 400 Hz down to `low` of itself."""
    hz = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(np.fft.rfft(x) * (low + (1 - low) / (1 + (400 / np.maximum(hz, 1)) ** 3)), len(x))


def crisp(x: np.ndarray, share: float) -> np.ndarray:
    """Thins the bass until `share` of the sound is above 500 Hz: a phone cannot play the rest."""
    hz = np.fft.rfftfreq(len(x), 1 / SR)
    for low in np.geomspace(1, 0.06, 24):
        y = tilt(x, low)
        power = np.abs(np.fft.rfft(y)) ** 2
        if power[hz > 500].sum() >= share * power.sum():
            break
    return y


def loudness(x: np.ndarray) -> float:
    x = 1.35 * tilt(x, 0.35)                                               # the ear counts bass for less
    size = min(len(x), SR // 10)
    total = np.concatenate([[0], np.cumsum(np.square(x))])
    return float(np.sqrt((total[size:] - total[:-size]).max() / size))


def finish(x: np.ndarray, loud: float = 1.0, loop: bool = False) -> np.ndarray:
    """Same loudness for all, a soft ceiling, no click at either end."""
    f = np.fft.rfft(x)
    hz = np.fft.rfftfreq(len(x), 1 / SR)
    x = np.fft.irfft(f / (1 + (35 / np.maximum(hz, 1)) ** 4), len(x))      # rumble no phone can play only eats loudness
    x = crisp(x, SHARE)
    if not loop:
        on = np.flatnonzero(np.abs(x) > 0.05 * np.abs(x).max())[0]
        x = x[max(0, on - 48):].copy()
        x[:48] *= np.linspace(0, 1, 48)
        fade = int(len(x) * 0.45)
        x[-fade:] *= np.linspace(1, 0, fade) ** 1.6
    x = x / np.abs(x).max()
    low, high = 0.05, 6.0                                                  # one push into the ceiling, so the crack stays a crack
    for _ in range(18):
        gain = (low + high) / 2
        low, high = (gain, high) if loudness(PEAK * np.tanh(x * gain / PEAK)) < LOUD * loud else (low, gain)
    return PEAK * np.tanh(x * low / PEAK)


def loop(x: np.ndarray, seconds: float, blend: float = 0.5) -> np.ndarray:
    n, b = int(seconds * SR), int(blend * SR)
    x = np.resize(x, n + b) if len(x) < n + b else x[:n + b].copy()
    size = SR // 10
    level = np.sqrt(np.convolve(np.pad(x ** 2, size // 2, "edge"), np.ones(size) / size, "same")[size // 2:size // 2 + len(x)])
    x = x / np.maximum(level, 0.2 * level.max())                          # an even roar, no wave in it
    up = np.sqrt(np.linspace(0, 1, b))
    x[:b] = x[:b] * up + x[-b:] * up[::-1]
    return x[:-b]


def note(freq: float, seconds: float, start: float, size: int, brass: float = 0) -> np.ndarray:
    """A bell, or with `brass` a section of slightly detuned horns that opens up as it swells."""
    out, t = np.zeros(size), np.arange(int(seconds * SR)) / SR
    if brass:
        swell = np.minimum(1, t / 0.05) * np.minimum(1, (seconds - t) / 0.35)
        y = sum(np.sin(2 * np.pi * freq * d * k * t + k * d * 9) * np.exp(-(k - 1) / (2 + 5 * brass * np.minimum(1, t / 0.25)))
                for k in range(1, 13) if freq * k < 9000 for d in (0.996, 1, 1.0045)) / 3
    else:
        swell = np.minimum(1, t / 0.003) * np.exp(-t * 6 / seconds)
        y = sum(np.sin(2 * np.pi * freq * k * t) / g for k, g in ((1, 1), (2, 2.2), (3.01, 4), (5.03, 8)))
    a = int(start * SR)
    n = min(len(t), size - a)
    out[a:a + n] = (y * swell)[:n]
    return out


def hall(x: np.ndarray) -> np.ndarray:
    tail = np.random.default_rng(5).normal(size=int(1.1 * SR)) * np.exp(-np.arange(int(1.1 * SR)) / SR / 0.28)
    n = len(x) + len(tail)
    wet = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(tail, n), n)[:len(x)]
    return x + 0.3 * wet / np.abs(wet).max() * np.abs(x).max()


def fanfare(chords: list, impact: list, sparkle: tuple) -> np.ndarray:
    """A heavy hit, then horns that climb to a held bright chord, with bells over it."""
    size = int(2.1 * SR)
    horns = sum(note(f, long, start, size, 0.9) for start, long, tones in chords for f in tones)
    bells = sum(note(f, 0.9, 0.42 + i * 0.07, size) for i, f in enumerate(sparkle))
    return hall(horns / np.abs(horns).max() * 0.8 + bells / np.abs(bells).max() * 0.35) + np.pad(layer(1.5, impact), (0, int(0.6 * SR))) * 0.8


def sounds():
    for gun, (seconds, parts) in GUNS.items():
        for v in range(3):
            if gun == 8:                                                   # three quick shots
                x, one = np.zeros(int(0.42 * SR)), layer(0.2, parts, v)
                for k in range(3):
                    a = int(k * 0.062 * SR)
                    x[a:a + len(one)] += one[:len(x) - a] * (1, 0.9, 1)[k]
                yield f"w{gun}_{v + 1}", lambda x=x: finish(x)
            else:
                yield f"w{gun}_{v + 1}", lambda s=seconds, p=parts, v=v: finish(layer(s, p, v))
    rise = np.linspace(0, 1, int(1.5 * SR))
    hum = np.sin(2 * np.pi * np.cumsum(70 * 9 ** rise) / SR) + 0.5 * np.sin(2 * np.pi * np.cumsum(141 * 9 ** rise) / SR)
    yield "w4_charge", lambda: finish_rise((hum * 0.5 + layer(1.5, [(ELEC + "Charge", 1, 1, 0), (ARC + "Tesla Coil Large Tonal High", 0.4, 1, 0)])) * rise ** 1.3)
    yield "w5_loop", lambda: finish(loop(read(FIRE + "White Noise Exhaust, Crackling*")[:4 * SR] + 0.8 * at_speed(read(FIRE + "Outside Fireplace, Big Fire, Heavy*")[:8 * SR], 0.8)[:4 * SR], 2.6), 0.75, True)
    beam = np.arange(3 * SR) / SR
    tone = sum(np.sin(2 * np.pi * f * beam) / k for k, f in enumerate((110, 220.5, 331, 881, 1764), 1)) * (1 + 0.3 * np.sin(2 * np.pi * 30 * beam))
    yield "w10_loop", lambda: finish(loop(tone / np.abs(tone).max() + 0.6 * read(ARC + "Toepler Glass Plate Discharge Sizzle Steady")[:3 * SR], 2.0), 0.65, True)
    pull = layer(1.0, [(BOOM + "Sci Fi Massive Bursting Strike Impact", 1, 1, 0), (ELEC + "Heavy Energy Discharge", 0.6, 1, 0)])[::-1]
    yield "nova_pull", lambda: finish_rise(pull)
    for name, (seconds, loud, parts) in OTHERS.items():
        yield name, lambda s=seconds, p=parts, k=loud: finish(layer(s, p), k)
    for i, base in enumerate((880, 987.8, 1174.7)):
        size = int(0.45 * SR)
        yield f"orb{i + 1}", lambda b=base, n=size: finish(note(b, 0.4, 0, n) + 0.8 * note(b * 1.5, 0.38, 0.05, n) + 0.5 * note(b * 2, 0.34, 0.1, n) + 0.5 * note(b / 4, 0.2, 0, n), 0.6)
    d, f, a = 146.8, 185.0, 220.0
    more = [(0.0, 0.2, (d, a, 2 * d)), (0.18, 0.2, (d, f * 2, 2 * a)), (0.36, 1.6, (d / 2, d, a, 2 * d, 2 * f, 2 * a, 4 * d))]
    gun = [(0.0, 0.32, (110, 164.8, 220)), (0.3, 0.3, (130.8, 196, 261.6)), (0.58, 1.45, (73.4, 146.8, 220, 293.7, 370, 440))]
    boom = [(HITS + "1/*Reversed Fast Dive, Big Impact*", 0.6, 1, 0), (BOOM + "Sci Fi Low Impact Explosion", 0.9, 1, 0)]
    clang = [(SCI + "Shot Big Metal Clang", 0.6, 1, 0), (BOOM + "Sci Fi Explosion Impact", 0.9, 1, 0), (ARC + "Arc Discharge Swell Large", 0.3, 1, 0.3)]
    yield "fanfare_more", lambda: finish(fanfare(more, boom, (1174.7, 1480, 1760, 2349.3)), 1.2)
    yield "fanfare_weapon", lambda: finish(fanfare(gun, clang, (880, 1174.7, 1480, 1760)), 1.2)


def finish_rise(x: np.ndarray) -> np.ndarray:
    x = finish(x, 1, True)
    x[:480] *= np.linspace(0, 1, 480)
    x[-480:] *= np.linspace(1, 0, 480)
    return x


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, make in sounds():
        if sys.argv[1:] and not name.startswith(tuple(sys.argv[1:])):
            continue
        x, file = make(), OUT / f"{name}.mp3"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-b:a", "96k", str(file)],
                       input=x.astype(np.float32).tobytes(), check=True)
        start = int(np.argmax(np.abs(x) > 0.1 * np.abs(x).max())) / SR * 1000
        print(f"{name:15s} {len(x) / SR:5.2f} s  peak {np.abs(x).max():.2f}  loud {loudness(x):.3f}  starts {start:4.0f} ms  {file.stat().st_size // 1024} KB", flush=True)


if __name__ == "__main__":
    main()

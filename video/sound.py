"""The film's music and sound effects, generated from scratch: no samples, no stock music.

A wind-up music box in F over a soft bass, a clockwork tick and light percussion, at about 96 bpm. The parts come and
go with the scenes, and the effects sit on the same beats the picture moves by (out/timeline.json).

Usage: python sound.py <timeline.json> <music.wav> <effects.wav>
"""
import json
import sys
import wave

import numpy as np

SR = 48000
timeline = json.load(open(sys.argv[1], encoding="utf8"))
beats, dur = timeline["beats"], timeline["length"]
starts = {scene["id"]: scene["start"] for scene in timeline["scenes"]}
n = int(SR * dur)
rng = np.random.default_rng(7)


def hz(p):
    return 440 * 2 ** ((p - 69) / 12)


def clock(length):
    return np.arange(int(length * SR)) / SR


def noise(length, decay, low, high=11000):
    """A burst of noise between two frequencies that dies away."""
    t = clock(length)
    x = np.fft.rfft(rng.standard_normal(len(t)))
    f = np.maximum(np.fft.rfftfreq(len(t), 1 / SR), 1)
    x *= 1 / (1 + (low / f) ** 4) / (1 + (f / high) ** 4)
    y = np.fft.irfft(x, len(t)) * np.exp(-t * decay) * np.clip(t / 0.003, 0, 1)
    return y / np.abs(y).max()


def music_box(p, length=1.6, bright=1.0):
    """A plucked steel tooth: a clear tone with a few short, slightly out-of-tune overtones."""
    t = clock(length)
    f = hz(p)
    v = np.sin(2 * np.pi * f * t) * np.exp(-t * 3.2)
    for ratio, level, decay in ((2.01, 0.28, 5), (4.1, 0.2 * bright, 11), (6.6, 0.1 * bright, 20)):
        if f * ratio < 12000:
            v += level * np.sin(2 * np.pi * f * ratio * t) * np.exp(-t * decay)
    return v * np.clip(t / 0.002, 0, 1) * np.clip((length - t) / 0.05, 0, 1)


def pad(p, length):
    t = clock(length)
    v = sum(np.sin(2 * np.pi * hz(p) * 2 ** (c / 1200) * h * t + rng.uniform(0, 6)) / h**2.2 for c in (-6, 6) for h in (1, 2, 3))
    return v * np.clip(t / 0.7, 0, 1) * np.clip((length - t) / 0.8, 0, 1)


def bass(p, length=0.6):
    t = clock(length)
    f = hz(p)
    v = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t)
    return v * np.exp(-t * 4) * np.clip(t / 0.008, 0, 1) * np.clip((length - t) / 0.05, 0, 1)


def thud(low=52, sweep=60, decay=15, length=0.3):
    t = clock(length)
    return np.sin(2 * np.pi * (low * t + sweep / 32 * (1 - np.exp(-32 * t)))) * np.exp(-t * decay) * np.clip(t / 0.002, 0, 1)


def add(bus, at, v, level=1.0, pan=0.0):
    a = int(at * SR)
    if a < 0 or a >= n:
        return
    v = v[: n - a] * level
    bus[0, a : a + len(v)] += v * (1 - pan)
    bus[1, a : a + len(v)] += v * (1 + pan)


def save(path, mix):
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(mix, -1, 1).T * 32767).astype("<i2").tobytes())


# ---------- music ----------

TAIL = 3.4  # the last chord rings this long
bars = round((dur - TAIL) / 2.5)
BAR = (dur - TAIL) / bars  # 96 bpm, give or take a percent, so that the last chord follows the last word
BEAT = BAR / 4
# Two bars each: F, D minor, B flat, C. A second set is for the evening scenes: D minor, B flat, G minor, C.
DAY = [(41, [65, 69, 72, 77]), (38, [65, 69, 74, 77]), (46, [65, 70, 74, 77]), (36, [64, 67, 72, 76])]
DUSK = [(38, [62, 65, 69, 74]), (46, [62, 65, 70, 74]), (43, [62, 67, 70, 74]), (36, [64, 67, 72, 76])]
TUNES = [
    [(0, 84), (1, 81), (1.5, 82), (2, 84), (3, 77), (4, 79), (5, 81), (6, 77)],
    [(0, 81), (1, 77), (1.5, 79), (2, 81), (3, 74), (4, 76), (5, 77), (6, 74)],
    [(0, 82), (1, 77), (1.5, 79), (2, 82), (3, 86), (4, 84), (5, 82), (6, 81)],
    [(0, 79), (1, 76), (1.5, 77), (2, 79), (3, 84), (4, 82), (5, 79), (6, 76)],
]
ARP = [0, 2, 1, 3, 2, 3, 1, 2]
buses = {name: np.zeros((2, n)) for name in ("pad", "box", "tune", "bass", "drum", "tick")}


def scene_at(second):
    return max((s for s in starts if starts[s] <= second + 0.02), key=lambda s: starts[s])


# Which parts play in which scene. The tune rests where there is most to follow.
PARTS = {
    "nell": "box pad",
    "shed": "box pad bass drum tune",
    "scout": "box pad bass tick",
    "critic": "box pad bass tick",
    "door1": "pad tick",
    "test": "box pad bass drum tune",
    "build": "box pad bass drum tick",
    "launch": "box pad bass",
    "run": "box pad tick",
    "end": "box pad bass drum tune",
}
for b in range(bars):
    s = b * BAR
    parts = PARTS[scene_at(s + BAR / 2)].split()
    chords = DUSK if scene_at(s + BAR / 2) in ("scout", "critic", "door1", "run") else DAY
    root, tones = chords[(b // 2) % 4]
    for k, p in enumerate(tones):
        add(buses["pad"], s, pad(p - 12, BAR + 0.6), 1, 0.3 * (k % 2 * 2 - 1))
    if "box" in parts:
        for e, k in enumerate(ARP):
            if e in (3, 6) and b % 2 == 0:
                continue
            level = (1 if e % 4 == 0 else 0.7) * rng.uniform(0.88, 1)
            add(buses["box"], s + e * BEAT / 2, music_box(tones[k], 1.2), level, 0.25 * (e % 2 * 2 - 1))
    if "tune" in parts and b % 2 == 0:
        for at, p in TUNES[(b // 2) % 4]:
            if s + at * BEAT < bars * BAR:
                add(buses["tune"], s + at * BEAT, music_box(p, 1.8, 1.3), 1, 0.12)
                add(buses["tune"], s + at * BEAT + BEAT * 0.75, music_box(p, 1.4, 0.4), 0.22, -0.3)
    if "bass" in parts:
        for at, p in ((0, root), (1.5, root), (2.5, root + 7), (3, root)):
            add(buses["bass"], s + at * BEAT, bass(p))
    if "tick" in parts:
        for e in range(8):
            add(buses["tick"], s + e * BEAT / 2, noise(0.03, 160, 2600 if e % 2 else 1900, 6000), 0.8 if e % 2 else 1, 0.2)
    if "drum" in parts:
        for at in (0, 2, 2.5):
            add(buses["drum"], s + at * BEAT, thud(), 0.9)
        for at in (1, 3):
            add(buses["drum"], s + at * BEAT, noise(0.12, 38, 1500), 0.5, 0.05)
        for e in range(8):
            add(buses["drum"], s + e * BEAT / 2, noise(0.06, 70, 5500), 0.22 if e % 2 else 0.12, 0.2)

end = bars * BAR
for k, p in enumerate([53, 65, 69, 72, 77, 81, 84]):
    add(buses["box"], end + 0.06 * k, music_box(p, TAIL - 0.45), 1.2, 0.2 * (k % 2 * 2 - 1))
for p in (41, 53, 57, 60):
    add(buses["pad"], end, pad(p, TAIL), 1.2)

LEVEL = {"pad": 0.4, "box": 0.8, "tune": 0.75, "bass": 0.55, "drum": 0.32, "tick": 0.14}


def loud(x):
    return np.sqrt((x[:, np.abs(x).max(0) > 1e-4] ** 2).mean())


music = sum(buses[k] / loud(buses[k]) * g for k, g in LEVEL.items())
# A little room on everything but the bass and the percussion.
m = int(SR * 1.4)
size = 1 << int(np.ceil(np.log2(n + m)))
send = sum(buses[k] / loud(buses[k]) * LEVEL[k] for k in ("pad", "box", "tune"))
for ch in range(2):
    room = np.convolve(rng.standard_normal(m) * np.exp(-np.arange(m) / SR * 5), np.ones(10) / 10, "same")
    room /= np.sqrt((room**2).sum())
    music[ch] += 0.2 * np.fft.irfft(np.fft.rfft(send[ch], size) * np.fft.rfft(room, size), size)[:n]
t = clock(dur)[:n]
music *= np.clip(0.25 + t / 4, 0, 1) * np.clip(t / 0.4, 0, 1) * np.clip((dur - t) / 1.2, 0, 1)
music = np.tanh(music / np.percentile(np.abs(music), 99.7) * 0.7)
save(sys.argv[2], music * 0.5 / np.abs(music).max())

# ---------- sound effects ----------

fx = np.zeros((2, n))


def swish(length=0.35, low=700, high=5000):
    v = noise(length, 0.1, low, high)
    return v * np.sin(np.pi * clock(length)[: len(v)] / length) ** 2


def knock(pitch=170):
    return 0.7 * thud(pitch, 120, 34, 0.18) + 0.3 * noise(0.18, 60, 500, 3500)


def click(low=1800):
    return noise(0.04, 130, low, 8000)


def ding(p, length=1.0):
    return music_box(p, length, 1.4)


def bell(length=2.2):
    t = clock(length)
    tones = ((1, 1, 2), (2.0, 0.6, 2.6), (2.4, 0.5, 3), (3.0, 0.35, 4), (4.5, 0.25, 6), (5.3, 0.2, 8))
    return sum(g * np.sin(2 * np.pi * 720 * r * t) * np.exp(-t * d) for r, g, d in tones) * np.clip(t / 0.002, 0, 1) / 2.2


def unlock(at):
    """The key goes in, turns, and the bolt slides back."""
    add(fx, at - 0.32, click(2400), 0.5)
    for i in range(3):
        add(fx, at - 0.06 + i * 0.07, click(1500), 0.5)
    add(fx, at + 0.2, knock(120), 0.95)
    add(fx, at + 0.2, ding(72, 1.2), 0.3)
    add(fx, at + 0.26, ding(79, 1.4), 0.3)
    add(fx, at + 0.4, swish(0.6, 200, 1400), 0.22)


def fall(at):
    """A card tips off its wagon, drops through the hatch and is stamped."""
    add(fx, at, knock(140), 0.6)
    add(fx, at + 0.2, swish(0.55, 400, 3000), 0.35)
    add(fx, at + 0.94, knock(95), 0.6)
    add(fx, at + 1.14, knock(150), 0.8)


add(fx, beats["hop"] + 0.1, swish(0.4), 0.25)
add(fx, beats["lid"], knock(210), 0.5)
add(fx, beats["lid"] + 0.08, swish(0.7, 1200, 7000), 0.4)
add(fx, beats["slam"], thud(38, 90, 8, 0.7), 1.2)
add(fx, beats["slam"], noise(0.4, 14, 120, 1800), 0.5)
add(fx, beats["caught"], swish(0.2, 1500, 8000), 0.35)
for at in beats["roll"]:
    add(fx, at, swish(0.9, 250, 1500), 0.22)
for i, at in enumerate(beats["doors"]):
    add(fx, at, ding((65, 69, 72)[i], 1.1), 0.4)
add(fx, beats["pick"], knock(260), 0.5)
for i in range(9):
    add(fx, beats["wind"] - 0.2 + i * 0.075, click(1200 + 90 * i), 0.55)
for at in beats["sheets"]:
    add(fx, at, swish(0.25, 1500, 8000), 0.25)
for i, at in enumerate(beats["strips"]):
    add(fx, at, ding((77, 81, 84)[i], 0.7), 0.25)
for i, at in enumerate(beats["score"]):
    add(fx, at, ding((72, 76, 79, 74)[i], 0.9), 0.35)
fall(beats["drop"])
for at in beats["bump"]:
    add(fx, at, knock(110), 0.6)
unlock(beats["key1"])
for name, p in (("page", 77), ("early", 81)):
    add(fx, beats[name], knock(230), 0.45)
    add(fx, beats[name] + 0.03, ding(p, 0.8), 0.25)
add(fx, beats["notes"], swish(0.4, 1500, 8000), 0.3)
for at in beats["mark"]:
    add(fx, at, knock(300), 0.5)
    add(fx, at, ding(89, 0.7), 0.22)
for at in beats["stamps"]:
    add(fx, at, knock(130), 0.9)
for i in range(5):
    add(fx, beats["replies"] + 0.72 + i * 0.11, ding(82 + (i % 3) * 2, 0.4), 0.13)
fall(beats["stop"])
unlock(beats["key2"])
for at in beats["parts"]:
    add(fx, at, knock(190), 0.6)
for i, at in enumerate(beats["arches"]):
    add(fx, at, ding((72, 74, 76, 79)[i], 0.9), 0.38)
for at in beats["taps"]:
    add(fx, at, click(1600), 0.7)
tt = clock(0.42)
add(fx, beats["red"], (np.sign(np.sin(2 * np.pi * 146 * tt)) + np.sign(np.sin(2 * np.pi * 155 * tt))) * 0.18 * np.clip((0.42 - tt) / 0.05, 0, 1) * np.clip(tt / 0.01, 0, 1), 0.55)
add(fx, beats["red"] + 0.1, knock(100), 0.7)
for at in beats["knocks"]:
    add(fx, at, knock(240), 0.5)
add(fx, beats["mended"], ding(77, 0.9), 0.3)
add(fx, beats["again"], ding(79, 0.9), 0.35)
add(fx, beats["hatch"], knock(220), 0.55)
add(fx, beats["hatch"] + 0.1, ding(81, 1), 0.28)
for i, at in enumerate(beats["lamps"]):
    add(fx, at, ding((74, 77, 81)[i], 0.8), 0.32)
for i in range(3):
    add(fx, beats["bell"] + i * 0.42, bell(), 0.42 - 0.1 * i, -0.2)
add(fx, beats["steps"], knock(200), 0.35)
add(fx, beats["title"], ding(84, 1.6), 0.3)
save(sys.argv[3], fx / np.abs(fx).max() * 0.7)

"""The film's music and sound effects, generated from scratch: no samples, no stock music.

A wind-up music box plays a tune in F over a soft synth, a bass, a clockwork tick and light percussion, at about 96
bpm. The parts come and go with the story, the key turns minor while Nell's app is broken, and the effects sit on the
same beats the picture moves by (out/timeline.json).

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


def synth(p, length=0.42):
    """A soft sawtooth chord note whose bright overtones close quickly."""
    t = clock(length)
    v = sum(np.sin(2 * np.pi * hz(p) * 2 ** (c / 1200) * h * t) * np.exp(-t * 2.2 * h) / h for c in (-7, 7) for h in range(1, 8))
    return v * np.clip(t / 0.012, 0, 1) * np.clip((length - t) / 0.12, 0, 1)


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
MORE = [
    [(0, 77), (0.5, 79), (1, 81), (2, 84), (3.5, 82), (4, 81), (5, 79), (6, 77)],
    [(0, 74), (0.5, 77), (1, 81), (2, 86), (3.5, 84), (4, 81), (5, 77), (6, 81)],
    [(0, 82), (0.5, 81), (1, 79), (2, 77), (3.5, 79), (4, 82), (5, 86), (6, 84)],
    [(0, 84), (0.5, 82), (1, 79), (2, 76), (3.5, 77), (4, 79), (5, 82), (6, 79)],
]
SLOW = [
    [(0, 81), (1.5, 77), (3, 74), (4, 77)],
    [(0, 82), (1.5, 77), (3, 74), (4, 77)],
    [(0, 79), (1.5, 82), (3, 86), (4, 82)],
    [(0, 79), (1.5, 76), (3, 84), (4, 79)],
]
ARP = [0, 2, 1, 3, 2, 3, 1, 2]
buses = {name: np.zeros((2, n)) for name in ("pad", "box", "tune", "synth", "bass", "drum", "tick")}

# (from, chords, tune, parts): what plays from each moment on. The tune rests where there is most to follow.
STORY = [
    (0, DAY, TUNES, "box pad tune"),
    (starts["shed"], DAY, TUNES, "box pad synth bass drum tune"),
    (starts["scout"], DUSK, SLOW, "box pad bass tick tune"),
    (starts["critic"], DUSK, SLOW, "box pad bass tick"),
    (starts["test"], DAY, MORE, "box pad bass drum tune"),
    (starts["build"], DAY, TUNES, "box pad synth bass drum tick"),
    (beats["again"], DAY, MORE, "box pad synth bass drum tune"),
    (starts["launch"], DAY, MORE, "box pad synth bass drum"),
    (starts["ops"], DAY, TUNES, "box pad synth bass tick"),
    (beats["stuck"], DUSK, SLOW, "pad tick"),
    (beats["take"]["lantern"], DUSK, SLOW, "box pad bass tick tune"),
    (beats["take"]["wrench"], DAY, MORE, "box pad synth bass drum tick"),
    (beats["fitted"], DAY, TUNES, "box pad synth bass drum tune"),
    (starts["hand"], DUSK, SLOW, "box pad bass tick tune"),
    (starts["end"], DAY, TUNES, "box pad synth bass drum tune"),
]
for b in range(bars):
    s = b * BAR
    _, chords, tunes, parts = [part for part in STORY if part[0] <= s + BAR / 2][-1]
    parts = parts.split()
    root, tones = chords[(b // 2) % 4]
    for k, p in enumerate(tones):
        add(buses["pad"], s, pad(p - 12, BAR + 0.6), 1, 0.3 * (k % 2 * 2 - 1))
    if "box" in parts:
        for e, k in enumerate(ARP):
            if e in (3, 6) and b % 2 == 0:
                continue
            level = (1 if e % 4 == 0 else 0.7) * rng.uniform(0.88, 1)
            add(buses["box"], s + e * BEAT / 2, music_box(tones[k], 1.2), level, 0.25 * (e % 2 * 2 - 1))
    if "tune" in parts:
        for at, p in tunes[(b // 2) % 4]:
            if b % 2 * 4 <= at < b % 2 * 4 + 4:
                now = s + (at - b % 2 * 4) * BEAT
                add(buses["tune"], now, music_box(p, 1.8, 1.3), 1, 0.12)
                add(buses["tune"], now + BEAT * 0.75, music_box(p, 1.4, 0.4), 0.22, -0.3)
    if "synth" in parts:
        for at in (0.5, 1.5, 2.5, 3.25, 3.75):
            for k, p in enumerate(tones[:3]):
                add(buses["synth"], s + at * BEAT, synth(p), 0.7 if at > 3 else 1, 0.35 * (k - 1))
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

LEVEL = {"pad": 0.4, "box": 0.8, "tune": 0.75, "synth": 0.3, "bass": 0.55, "drum": 0.32, "tick": 0.14}


def loud(x):
    return np.sqrt((x[:, np.abs(x).max(0) > 1e-4] ** 2).mean())


music = sum(buses[k] / loud(buses[k]) * g for k, g in LEVEL.items())
# A little room on everything but the bass and the percussion.
m = int(SR * 1.4)
size = 1 << int(np.ceil(np.log2(n + m)))
send = sum(buses[k] / loud(buses[k]) * LEVEL[k] for k in ("pad", "box", "tune", "synth"))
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


def buzz(length=0.42):
    t = clock(length)
    v = np.sign(np.sin(2 * np.pi * 146 * t)) + np.sign(np.sin(2 * np.pi * 155 * t))
    return v * 0.18 * np.clip((length - t) / 0.05, 0, 1) * np.clip(t / 0.01, 0, 1)


# Nell's street, and the slip that blows to the shed.
add(fx, beats["tear"], swish(0.4, 1500, 8000), 0.4)
add(fx, beats["slam"], thud(38, 90, 8, 0.7), 1.2)
add(fx, beats["slam"], noise(0.4, 14, 120, 1800), 0.5)
add(fx, beats["pinned"], knock(260), 0.5)
# The shed: its doors, and each tool coming off its hook.
for opens, shuts in beats["shed"]:
    add(fx, opens, click(1300), 0.6)
    add(fx, opens + 0.05, swish(0.5, 250, 1600), 0.3)
    add(fx, shuts - 0.03, knock(115), 0.6)
for i, at in enumerate(beats["take"].values()):
    add(fx, at, knock(320), 0.45)
    add(fx, at + 0.02, ding(76 + 2 * (i % 3), 0.9), 0.35)
add(fx, beats["raise"], ding(84, 1.2), 0.3)
# The scout and the critic.
add(fx, beats["trade"], knock(260), 0.5)
for i in range(2):
    add(fx, beats["clock"] + 0.16 * i, ding(88 - 4 * i, 0.9), 0.32)
for at in beats["same"]:
    add(fx, at, ding(81, 0.5), 0.25)
for i, at in enumerate(beats["strips"]):
    add(fx, at, swish(0.25, 1500, 8000), 0.25)
    add(fx, at, ding((77, 81, 84)[i], 0.7), 0.25)
for i, at in enumerate(beats["score"]):
    add(fx, at, ding((72, 76, 79, 74)[i], 0.9), 0.35)
add(fx, beats["fail"], buzz(0.25), 0.35)
add(fx, beats["drop"] + 0.2, swish(0.5, 400, 3000), 0.35)
add(fx, beats["drop"] + 0.8, knock(95), 0.8)
add(fx, beats["yes"], knock(230), 0.4)
unlock(beats["key1"])
# The test.
for at in beats["notes"]:
    add(fx, at, swish(0.25, 1500, 8000), 0.2)
add(fx, beats["mark"], knock(300), 0.5)
add(fx, beats["mark"], ding(89, 0.7), 0.22)
add(fx, beats["limits"], knock(130), 0.9)
for at in beats["sends"]:
    add(fx, at, swish(0.4, 700, 5000), 0.32)
for i, at in enumerate(beats["few"] + beats["more"]):
    add(fx, at, ding(77 + i, 0.4), 0.16)
unlock(beats["key2"])
# The build, and the five checks: two green, one red, a repair, then all five.
add(fx, beats["placed"], knock(150), 0.6)
for at in beats["panels"]:
    add(fx, at, knock(190), 0.6)
CHECKS = (72, 74, 76, 79, 81)
for i, at in enumerate(beats["first"]):
    add(fx, at, ding(CHECKS[i], 0.9), 0.38)
add(fx, beats["red"], buzz(), 0.55)
add(fx, beats["red"] + 0.1, knock(100), 0.7)
for at in beats["taps"]:
    add(fx, at, knock(240), 0.5)
for run in (beats["second"], beats["third"]):
    for i, at in enumerate(run):
        add(fx, at, ding(CHECKS[i], 0.9), 0.36)
add(fx, beats["live"], ding(88, 1.2), 0.35)
unlock(beats["key3"])
# Looking after it.
for i, at in enumerate(beats["lamps"]):
    add(fx, at, ding((74, 77, 81, 84)[i], 0.8), 0.32)
for i in range(3):
    add(fx, beats["stuck"] + 0.09 * i, ding(70 - 4 * i, 0.5), 0.35)
add(fx, beats["alarm"], buzz(0.35), 0.45)
for i in range(3):
    add(fx, beats["bell"] + i * 0.42, bell(), 0.42 - 0.1 * i, -0.2)
add(fx, beats["slip"], swish(0.3, 1500, 8000), 0.35)
add(fx, beats["fitted"], knock(220), 0.55)
add(fx, beats["fitted"] + 0.1, ding(81, 1), 0.3)
for i, at in enumerate(beats["greens"]):
    add(fx, at, ding((74, 77, 81, 86)[i], 0.9), 0.36)
# The report, and the post.
add(fx, beats["report"], swish(0.25, 1500, 8000), 0.3)
for at in beats["letters"]:
    add(fx, at - 0.5, swish(0.4, 900, 6000), 0.3)
add(fx, beats["answered"], knock(230), 0.4)
add(fx, beats["answered"], ding(81, 0.8), 0.28)
add(fx, beats["refund"], swish(0.25, 1500, 8000), 0.3)
add(fx, beats["title"], ding(84, 1.6), 0.3)
save(sys.argv[3], fx / np.abs(fx).max() * 0.7)

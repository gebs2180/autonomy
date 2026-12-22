"""The film's music and sound effects, generated from scratch: no samples, no stock music.

A bouncing mallet tune in D over a round synth bass, a soft square-wave pulse, a shaker and finger snaps, at about 108
beats a minute. The parts come and go with the scenes: the day scenes are in D, the agents' desk work and the night in B
minor, and the whole band plays when the app is well again. The effects sit on the same beats the picture moves by.

Usage: python sound.py <timeline.json> <music.wav> <effects.wav>
"""
import json
import sys
import wave

import numpy as np

SR = 48000
with open(sys.argv[1], encoding="utf8") as file:
    timeline = json.load(file)
beats, dur = timeline["beats"], timeline["length"]
starts = {scene["id"]: scene["start"] for scene in timeline["scenes"]}
n = int(SR * dur)
rng = np.random.default_rng(21)


def hz(p):
    return 440 * 2 ** ((p - 69) / 12)


def clock(length):
    return np.arange(int(length * SR)) / SR


def edges(t, length, attack, release):
    return np.clip(t / attack, 0, 1) * np.clip((length - t) / release, 0, 1)


def noise(length, decay, low, high=11000):
    """A burst of noise between two frequencies that dies away."""
    t = clock(length)
    x = np.fft.rfft(rng.standard_normal(len(t)))
    f = np.maximum(np.fft.rfftfreq(len(t), 1 / SR), 1)
    x *= 1 / (1 + (low / f) ** 4) / (1 + (f / high) ** 4)
    y = np.fft.irfft(x, len(t)) * np.exp(-t * decay) * np.clip(t / 0.003, 0, 1)
    return y / np.abs(y).max()


def mallet(p, length=0.9, hard=1.0):
    """A wooden bar over a tube: a round tone, a knock of wood and one short high partial."""
    t = clock(length)
    f = hz(p)
    v = np.sin(2 * np.pi * f * t) * np.exp(-t * 5.2)
    v += 0.32 * hard * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 19)
    v += 0.1 * hard * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 48) * (f * 9.2 < 15000)
    return v * edges(t, length, 0.002, 0.05)


def pulse(p, length=0.22):
    """The synth: a square wave whose bright harmonics close quickly."""
    t = clock(length)
    f = hz(p)
    v = sum(np.sin(2 * np.pi * f * h * t) / h * np.exp(-t * h * 3.4) for h in (1, 3, 5, 7, 9))
    return v * np.exp(-t * 7) * edges(t, length, 0.004, 0.04)


def lead(p, length):
    """A soft held synth voice with a little vibrato, for the answer to the tune."""
    t = clock(length)
    f = hz(p)
    phase = 2 * np.pi * f * t + 0.06 * np.sin(2 * np.pi * 5.2 * t) * np.clip(t / 0.3, 0, 1)
    v = np.sin(phase) + 0.3 * np.sin(2 * phase) + 0.16 * np.sin(3 * phase)
    return v * edges(t, length, 0.03, 0.16)


def pad(p, length):
    t = clock(length)
    v = sum(np.sin(2 * np.pi * hz(p) * 2 ** (c / 1200) * h * t + rng.uniform(0, 6)) / h**2 for c in (-7, 0, 7) for h in (1, 2, 3))
    return v * edges(t, length, 0.5, 0.6)


def bass(p, length=0.5):
    t = clock(length)
    f = hz(p)
    v = np.sin(2 * np.pi * f * t) + 0.45 * np.sin(4 * np.pi * f * t) * np.exp(-t * 5) + 0.2 * np.sin(6 * np.pi * f * t) * np.exp(-t * 9)
    return v * np.exp(-t * 3) * edges(t, length, 0.006, 0.08)


def thud(low=52, sweep=60, decay=15, length=0.3):
    t = clock(length)
    return np.sin(2 * np.pi * (low * t + sweep / 32 * (1 - np.exp(-32 * t)))) * np.exp(-t * decay) * np.clip(t / 0.002, 0, 1)


def snap():
    """Fingers: two tiny clicks and a short bright slap."""
    v = noise(0.16, 42, 1500, 5200)
    v[: int(0.012 * SR)] *= 0.3
    return v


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
bars = round((dur - TAIL) / (4 * 60 / 108))
BAR = (dur - TAIL) / bars  # 108 beats a minute, give or take a percent, so the last chord follows the last word
BEAT = BAR / 4
# One bar each, as (bass, four notes). Day: D, A over C sharp, B minor, G. Dusk: B minor, G, E minor, A.
DAY = [(38, [66, 69, 74, 78]), (37, [64, 69, 73, 76]), (35, [66, 71, 74, 78]), (43, [67, 71, 74, 79])]
DUSK = [(35, [62, 66, 71, 74]), (43, [62, 67, 71, 74]), (40, [64, 67, 71, 76]), (33, [64, 69, 73, 76])]
# Two four-bar halves of the tune: (beat, note). The second one climbs and comes home.
TUNE = [
    [(0, 78), (0.75, 81), (1.5, 83), (2, 81), (3, 78), (4, 76), (4.75, 78), (5.5, 81), (6, 76),
     (8, 74), (8.75, 78), (9.5, 81), (10, 83), (11, 81), (12, 83), (12.75, 81), (13.5, 78), (14, 79), (15, 78)],
    [(0, 86), (0.75, 83), (1.5, 81), (2, 78), (3, 81), (4, 85), (4.75, 81), (5.5, 76), (6, 81),
     (8, 83), (8.75, 81), (9.5, 78), (10, 74), (11, 78), (12, 79), (12.75, 78), (13.5, 76), (14, 74)],
]
ANSWER = [(6.75, 1.1, 69), (14.75, 1.1, 74)]  # the synth fills the gaps in the tune: (beat, beats long, note)
PICK = [0, 2, 3, 1, 2, 0, 3, 2]  # which chord note on each half beat
buses = {name: np.zeros((2, n)) for name in ("pad", "box", "tune", "lead", "pulse", "bass", "drum", "shaker")}


def parts_at(s):
    """Which parts play, and in which key, at a moment. The tune rests where there is most to follow."""
    scene = max((k for k in starts if starts[k] <= s + 0.02), key=lambda k: starts[k])
    if scene == "ops":
        if s < beats["dark"]:
            return "box pad shaker", DUSK
        if s < beats["fetch"]:
            return "pad low", DUSK
        if s < beats["pass"][0]:
            return "pad pulse bass shaker", DUSK
        if s < beats["fitted"]:
            return "pad pulse bass drum shaker", DUSK
        return "pad box bass drum shaker tune lead", DAY
    return {
        "ruth": ("box pad", DAY),
        "shed": ("box pad bass drum shaker tune lead", DAY),
        "scout": ("pad pulse bass shaker", DUSK),
        "critic": ("box pad bass", DUSK),
        "hole1": ("pad low", DAY),
        "test": ("box pad bass drum shaker tune", DAY),
        "build": ("pad pulse bass drum shaker box", DAY),
        "open": ("pad box bass", DAY),
        "end": ("box pad bass drum shaker tune lead", DAY),
    }[scene]


for b in range(bars):
    s = b * BAR
    parts, chords = parts_at(s + BAR * 0.4)
    parts = parts.split()
    root, tones = chords[b % 4]
    for k, p in enumerate(tones):
        add(buses["pad"], s, pad(p - 12, BAR + 0.5), 1, 0.35 * (k % 2 * 2 - 1))
    if "box" in parts:
        for e, k in enumerate(PICK):
            if e in (1, 4) or (e == 6 and b % 2 == 0):
                continue
            add(buses["box"], s + e * BEAT / 2, mallet(tones[k], 0.8, 0.7), rng.uniform(0.75, 1), 0.3 * (e % 2 * 2 - 1))
    if "pulse" in parts:
        for e in range(16):
            level = (1, 0.35, 0.55, 0.45)[e % 4] * (0.6 + 0.4 * np.sin(np.pi * (b % 4 + e / 16) / 4))
            add(buses["pulse"], s + e * BEAT / 4, pulse(tones[(e * 3) % 4] - (12 if e % 8 < 4 else 0)), level, 0.4 * np.sin(e * 1.3))
    if "bass" in parts:
        for at, p, long in ((0, root, 0.62), (1.5, root, 0.3), (2, root + 12, 0.25), (2.75, root + 7, 0.3), (3.5, root, 0.25)):
            add(buses["bass"], s + at * BEAT, bass(p, long))
    if "low" in parts:
        add(buses["bass"], s, bass(root, 1.6), 0.9)
    if "drum" in parts:
        for at in (0, 1.75, 2.5):
            add(buses["drum"], s + at * BEAT, thud(), 0.9 if at == 0 else 0.6)
        for at in (1, 3):
            add(buses["drum"], s + at * BEAT, snap(), 0.75, 0.15)
    if "shaker" in parts:
        for e in range(16):
            add(buses["shaker"], s + e * BEAT / 4, noise(0.05, 75, 4800), (0.8, 0.3, 1, 0.35)[e % 4], 0.3)

# The tune in halves of four bars, each note only where the tune is meant to play.
for b in range(0, bars, 4):
    for at, p in TUNE[(b // 4) % 2]:
        s = b * BAR + at * BEAT
        if s < bars * BAR - 0.05 and "tune" in parts_at((np.floor(s / BAR) + 0.4) * BAR)[0]:
            add(buses["tune"], s, mallet(p, 1.1, 1.2), 1, 0.1)
            add(buses["tune"], s + BEAT * 0.75, mallet(p, 0.8, 0.3), 0.2, -0.4)
    for at, long, p in ANSWER:
        s = b * BAR + at * BEAT
        if s < bars * BAR - 1 and "lead" in parts_at((np.floor(s / BAR) + 0.4) * BAR)[0]:
            add(buses["lead"], s, lead(p, long * BEAT), 1, -0.2)

end = bars * BAR
for k, p in enumerate([50, 62, 66, 69, 74, 78, 81, 86]):
    add(buses["box"], end + 0.055 * k, mallet(p, 2.4), 1.2, 0.2 * (k % 2 * 2 - 1))
for p in (38, 50, 57, 62, 66):
    add(buses["pad"], end, pad(p, TAIL), 1.2)
add(buses["bass"], end, bass(38, 2.2), 1)

LEVEL = {"pad": 0.42, "box": 0.6, "tune": 0.85, "lead": 0.26, "pulse": 0.34, "bass": 0.6, "drum": 0.36, "shaker": 0.1}


def loud(x):
    return np.sqrt((x[:, np.abs(x).max(0) > 1e-4] ** 2).mean())


levelled = {k: buses[k] / loud(buses[k]) * g for k, g in LEVEL.items()}
music = sum(levelled.values())
# A little room on everything but the bass and the percussion.
m = int(SR * 1.1)
size = 1 << int(np.ceil(np.log2(n + m)))
send = sum(levelled[k] for k in ("pad", "box", "tune", "lead", "pulse"))
for ch in range(2):
    room = np.convolve(rng.standard_normal(m) * np.exp(-np.arange(m) / SR * 6), np.ones(8) / 8, "same")
    room /= np.sqrt((room**2).sum())
    music[ch] += 0.17 * np.fft.irfft(np.fft.rfft(send[ch], size) * np.fft.rfft(room, size), size)[:n]
t = np.arange(n) / SR
music *= np.clip(0.3 + t / 3, 0, 1) * np.clip(t / 0.2, 0, 1) * np.clip((dur - t) / 1.2, 0, 1)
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


def pop(p, up=5):
    """A small round pop whose note slides up."""
    t = clock(0.14)
    f = hz(p) * 2 ** (up / 12 * np.clip(t / 0.07, 0, 1))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 24) * np.clip(t / 0.003, 0, 1)


def chime(p, length=1.1):
    return mallet(p, length, 1.4)


def buzz(length=0.42):
    t = clock(length)
    return (np.sign(np.sin(2 * np.pi * 139 * t)) + np.sign(np.sin(2 * np.pi * 147 * t))) * 0.2 * edges(t, length, 0.01, 0.06)


def slide(at, opening):
    """The shed's two doors run along their rail and stop."""
    add(fx, at, swish(0.55, 180, 1300), 0.5)
    add(fx, at + 0.45, knock(110 if opening else 85), 0.45)


def bite(at):
    """The punch closes on the tag, and the dot drops out."""
    add(fx, at - 0.12, click(2600), 0.5)
    add(fx, at, knock(150), 1.1)
    add(fx, at, thud(46, 90, 10, 0.5), 0.9)
    add(fx, at + 0.02, click(1200), 0.8)
    add(fx, at + 0.12, pop(74, -9), 0.4)


for at, opening in beats["doors"]:
    slide(at, opening)
for at in beats["bites"]:
    bite(at)
# Ruth
add(fx, beats["hang"], knock(260), 0.4)
add(fx, beats["snap"], pop(81, 7), 0.5)
add(fx, beats["snap"] + 0.15, swish(1, 500, 3000), 0.25)
add(fx, beats["land"], knock(200), 0.4)
add(fx, beats["rise"], swish(1.2, 200, 2200), 0.45)
add(fx, beats["stand"], thud(48, 70, 9, 0.6), 0.9)
# the shed
add(fx, beats["sign"], knock(150), 0.5)
add(fx, beats["page"], pop(74), 0.4)
for name in ("wrench", "lantern", "lens", "scales", "pole", "crate", "fetch", "spare"):
    add(fx, beats[name], chime(81, 0.6), 0.25)
    add(fx, beats[name], click(1500), 0.4)
for i, at in enumerate(beats["rings"]):
    add(fx, at, chime((74, 78, 81)[i], 0.9), 0.35)
add(fx, beats["pick"], pop(78), 0.45)
for i in range(2):
    add(fx, beats["strike"] + i * 0.3, chime(74 - 5 * i, 1.6), 0.45)
add(fx, beats["look"], swish(0.8, 300, 3500), 0.45)
for i, at in enumerate(beats["finds"]):
    add(fx, at, pop((74, 76, 78)[i]), 0.5)
add(fx, beats["close"], swish(0.8, 300, 3500), 0.35)
# the critic
add(fx, beats["down"], knock(120), 0.45)
for i, at in enumerate(beats["drops"]):
    add(fx, at, knock(180 + 30 * i), 0.55)
add(fx, beats["tick"], chime(83, 0.9), 0.4)
add(fx, beats["thin"], knock(240), 0.3)
add(fx, beats["shake"], pop(62, -4), 0.5)
add(fx, beats["shake"] + 0.2, pop(59, -4), 0.5)
# the test
add(fx, beats["web"], pop(76), 0.45)
add(fx, beats["note"], pop(79), 0.45)
add(fx, beats["plant"], knock(100), 0.8)
add(fx, beats["flag"], chime(81, 0.8), 0.35)
for i, at in enumerate(beats["limits"]):
    add(fx, at, knock(210), 0.4)
    add(fx, at, chime((74, 76, 78)[i], 0.7), 0.25)
for at in beats["picks"]:
    add(fx, at, swish(0.22, 1500, 8000), 0.3)
for at in beats["posts"]:
    add(fx, at, click(1300), 0.6)
for at in beats["few"]:
    add(fx, at, knock(190), 0.4)
add(fx, beats["stop"], pop(60, -5), 0.5)
for i, at in enumerate(beats["enough"]):
    add(fx, at, chime(74 + (0, 2, 4, 7)[i], 0.7), 0.3)
# the build
add(fx, beats["set"], thud(60, 60, 14, 0.35), 0.8)
for i in range(3):
    add(fx, beats["fit"] + 0.35 + i * 0.22, knock(190 + 25 * i), 0.5)
for i, at in enumerate(beats["names"]):
    add(fx, at, pop((69, 71, 74, 76, 78)[i], 2), 0.4)
for i, at in enumerate(beats["red"][:2]):
    add(fx, at, chime(74 + 2 * i, 0.5), 0.3)
add(fx, beats["red"][2], buzz(), 0.6)
add(fx, beats["fix"], knock(230), 0.5)
add(fx, beats["fix"] + 0.16, knock(260), 0.4)
for i, at in enumerate(beats["green"]):
    add(fx, at, chime((74, 76, 78, 81, 86)[i], 0.8), 0.38)
add(fx, beats["gate"], swish(0.4, 400, 2500), 0.35)
for k, p in enumerate((74, 78, 81, 86)):
    add(fx, beats["live"] + 0.05 * k, chime(p, 1.2), 0.3)
add(fx, beats["bad"], buzz(0.35), 0.5)
add(fx, beats["rolled"], swish(0.4, 300, 2600), 0.4)
add(fx, beats["rolled"] + 0.3, chime(78, 1), 0.35)
# opening and ops
for i in range(7):
    add(fx, beats["shutter"] + i * 0.08, click(900 + 90 * i), 0.45)
add(fx, beats["answers"], chime(78, 0.9), 0.35)
add(fx, beats["locked"], click(1500), 0.6)
add(fx, beats["locked"] + 0.05, chime(81, 0.9), 0.3)
t = clock(0.7)
add(fx, beats["dark"], np.sin(2 * np.pi * np.cumsum(220 * 2 ** (-1.6 * t / 0.7)) / SR) * edges(t, 0.7, 0.01, 0.2), 0.45)
for i in range(3):
    add(fx, beats["alarm"] + i * 0.32, chime(70 if i % 2 else 71, 0.45), 0.4)
add(fx, beats["open"], click(1100), 0.7)
add(fx, beats["open"] + 0.08, swish(0.3, 500, 3000), 0.3)
add(fx, beats["opened"], pop(76), 0.5)
add(fx, beats["hung"], knock(200), 0.5)
for i, at in enumerate(beats["pass"]):
    add(fx, at, chime((74, 76, 78, 81, 86)[i], 0.8), 0.38)
add(fx, beats["fitted"], knock(170), 0.7)
for k, p in enumerate((74, 78, 81, 86)):
    add(fx, beats["fitted"] + 0.1 + 0.05 * k, chime(p, 1.2), 0.3)
add(fx, beats["well"], chime(81, 1), 0.3)
add(fx, beats["report"], swish(0.25, 1500, 8000), 0.35)
for at in beats["letters"]:
    add(fx, at, swish(0.25, 1500, 8000), 0.35)
    add(fx, at + 0.18, click(1000), 0.5)
add(fx, beats["reply"], pop(79), 0.4)
add(fx, beats["money"], pop(74), 0.45)
# the end
for i, at in enumerate(beats["stowed"]):
    add(fx, at, click(1500), 0.45)
    add(fx, at, chime((74, 76, 78, 81)[i % 4], 0.6), 0.22)
add(fx, beats["shut"] + 0.55, swish(1, 250, 2600), 0.45)
add(fx, beats["shut"] + 1.7, knock(230), 0.45)
add(fx, beats["address"], pop(74), 0.4)
save(sys.argv[3], fx / np.abs(fx).max() * 0.7)

"""The film's music and sound effects, all made from sums of waves and noise: no samples and no stock music.

A soft synth lead over plucked strings, a warm pad, a round bass and brushes, in D at about 99 bpm. The parts come and
go with the story: thin in the rain, full when the shed opens, almost nothing when the app goes dark, and the whole tune
when every tool is home. The effects play at the times the picture gives in out/timeline.json.

Usage: python sound.py <timeline.json> <music.wav> <effects.wav>
"""
import json
import sys
import wave

import numpy as np

SR = 48000
timeline = json.load(open(sys.argv[1], encoding="utf8"))
dur = timeline["length"]
starts = {scene["id"]: scene["start"] for scene in timeline["scenes"]}
cues = {}
for cue in timeline["cues"]:
    cues.setdefault(cue["what"], []).append(cue)
n = int(SR * dur)
rng = np.random.default_rng(11)


def first(what):
    return cues[what][0]["t"]


def hz(p):
    return 440 * 2 ** ((p - 69) / 12)


def clock(length):
    return np.arange(int(length * SR)) / SR


def edges(t, attack, release):
    return np.clip(t / attack, 0, 1) * np.clip((t[-1] - t) / release, 0, 1)


def band(x, low, high):
    """Keeps what lies between two frequencies, with soft shoulders."""
    f = np.maximum(np.fft.rfftfreq(len(x), 1 / SR), 1)
    return np.fft.irfft(np.fft.rfft(x) / (1 + (low / f) ** 4) / (1 + (f / high) ** 4), len(x))


def noise(length, decay, low, high=11000):
    t = clock(length)
    y = band(rng.standard_normal(len(t)), low, high) * np.exp(-t * decay) * edges(t, 0.003, 0.01)
    return y / np.abs(y).max()


# ---------- instruments ----------


def pluck(p, length=1.5, bright=1.0):
    """A string picked near one end: the higher parts die away first."""
    t = clock(length)
    f = hz(p)
    v = np.zeros(len(t))
    for h in range(1, 12):
        if f * h > 11000:
            break
        level = np.sin(np.pi * h * 0.21) / h ** (1.5 - 0.25 * bright)
        v += level * np.sin(2 * np.pi * f * h * (1 + 0.00012 * h * h) * t) * np.exp(-t * (2.4 + 1.5 * h))
    return v * edges(t, 0.003, 0.06)


def lead(p, length, soft=1.0):
    """A hollow, breathy synth voice whose wobble arrives late in the note."""
    t = clock(length + 0.12)
    wobble = 0.0035 * np.sin(2 * np.pi * 5.1 * t) * np.clip((t - 0.22) / 0.3, 0, 1)
    phase = 2 * np.pi * np.cumsum(hz(p) * (1 + wobble)) / SR
    v = np.sin(phase) + 0.3 * np.sin(2 * phase) * np.exp(-t * 3) + 0.2 * soft * np.sin(3 * phase) + 0.06 * np.sin(5 * phase)
    return v * edges(t, 0.035, 0.11) * (0.72 + 0.28 * np.exp(-t * 2.5))


def pad(p, length):
    t = clock(length)
    v = np.zeros(len(t))
    for cents in (-8, 0, 7):
        f = hz(p) * 2 ** (cents / 1200)
        for h in range(1, 7):
            v += np.sin(2 * np.pi * f * h * t + rng.uniform(0, 6)) / h**2
    return v * edges(t, 0.6, 0.8)


def bass(p, length=0.8):
    t = clock(length)
    f = hz(p)
    v = np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t) * np.exp(-t * 5) + 0.15 * np.sin(6 * np.pi * f * t) * np.exp(-t * 9)
    return v * np.exp(-t * 2.6) * edges(t, 0.008, 0.08)


def thud(low=52, sweep=60, decay=15, length=0.3):
    t = clock(length)
    return np.sin(2 * np.pi * (low * t + sweep / 32 * (1 - np.exp(-32 * t)))) * np.exp(-t * decay) * edges(t, 0.002, 0.03)


def brush(length=0.2):
    t = clock(length)
    y = noise(length, 0.1, 1800, 7500) * np.sin(np.pi * np.clip(t / length, 0, 1)) ** 1.5
    return y / np.abs(y).max()


def wood(pitch):
    t = clock(0.14)
    return (np.sin(2 * np.pi * pitch * t) + 0.5 * np.sin(2 * np.pi * pitch * 2.76 * t)) * np.exp(-t * 42) * edges(t, 0.001, 0.02) / 1.5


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

NAME = first("name")  # the film's name lands on the first beat of a bar
bars = round(NAME / 2.42)
BAR = NAME / bars
BEAT = BAR / 4
last = NAME + 2 * BAR  # the closing chord

# One bar each: root, then the notes the strings pick.
DAY = [(38, [62, 66, 69, 76]), (35, [62, 66, 71, 74]), (43, [62, 67, 71, 74]), (45, [61, 64, 69, 76])]
DAY += [(38, [62, 66, 69, 76]), (42, [61, 66, 69, 73]), (43, [62, 67, 71, 78]), (45, [62, 64, 69, 73])]
GREY = [(35, [62, 66, 71, 73]), (43, [62, 67, 71, 74]), (40, [64, 67, 71, 74]), (42, [61, 66, 69, 73])]
# (beat, note, beats long) for each of the tune's eight bars.
TUNE = [
    [(0, 78, 1.5), (1.5, 76, 0.5), (2, 74, 1), (3, 69, 1)],
    [(0, 71, 2), (2, 74, 1), (3, 76, 1)],
    [(0, 79, 1.5), (1.5, 78, 0.5), (2, 76, 1), (3, 74, 1)],
    [(0, 76, 3)],
    [(0, 78, 1.5), (1.5, 81, 0.5), (2, 83, 1), (3, 81, 1)],
    [(0, 78, 2), (2, 76, 1), (3, 73, 1)],
    [(0, 71, 1), (1, 74, 1), (2, 79, 1), (3, 78, 1)],
    [(0, 76, 1.5), (1.5, 74, 0.5), (2, 73, 2)],
]
PICK = [0, 1, 2, 3, 2, 1, 2, 3]
opens = first("flap")
dark, lit = first("off"), cues["click"][-1]["t"]
healed = next(cue["t"] for cue in cues["on"] if cue["t"] > dark)  # an earlier "on" is the app first going live


def parts_at(s):
    """Which parts play in the bar that starts at s, and with which chords."""
    mid = s + BAR / 2
    where = max((name for name in starts if starts[name] <= mid), key=lambda name: starts[name])
    if where == "shop":
        return GREY, "pick pad"
    if where == "shed":
        return DAY, "pick pad bass brush tune" if s >= opens - 0.3 else "pick pad"
    if where == "scout":
        return DAY, "pick pad bass shake"
    if where == "critic":
        return GREY, "pick pad bass wood"
    if where == "test":
        return DAY, "pick pad bass brush tune"
    if where == "build":
        return DAY, "pick pad bass brush wood run"
    if where == "launch":
        return DAY, "pick pad bass"
    if where == "ops":
        if s >= healed - BAR / 2:
            return DAY, "pick pad bass shake tune"
        if s >= lit - BAR / 2:
            return GREY, "pick pad bass wood shake"
        return GREY, "pad" if mid > dark else "pick pad"
    return DAY, "pick pad bass brush shake tune under"


buses = {name: np.zeros((2, n)) for name in ("pad", "pick", "tune", "bass", "brush", "wood", "shake")}
turn = 0  # how far into the eight bars of chords and tune; starts afresh whenever the tune comes in
before = ""
for b in range(bars + 2):
    s = b * BAR
    chords, parts = parts_at(s)
    parts = parts.split()
    turn = 0 if ("tune" in parts) != ("tune" in before) or b == bars else turn + 1
    before = parts
    root, tones = chords[turn % len(chords)]
    if b >= bars:  # under the end card: one bar of G, then A, home to D
        root, tones = [(43, [62, 67, 71, 74]), (45, [61, 64, 69, 76])][b - bars] if b > bars else (38, [62, 66, 69, 76])
    for k, p in enumerate(tones):
        add(buses["pad"], s, pad(p - 12, BAR + 0.6), 1, 0.35 * (k % 2 * 2 - 1))
    if "pick" in parts:
        for e, k in enumerate(PICK):
            if "bass" not in parts and e in (3, 5, 7):
                continue  # sparser where little else plays
            add(buses["pick"], s + e * BEAT / 2 + rng.uniform(0, 0.008), pluck(tones[k], 1.4), (1 if e % 4 == 0 else 0.68) * rng.uniform(0.88, 1), 0.22 * (e % 2 * 2 - 1))
            if "run" in parts and e % 2:
                add(buses["pick"], s + (e + 0.5) * BEAT / 2, pluck(tones[k] + 12, 0.7), 0.35, -0.3)
    if "tune" in parts and b < bars:
        for at, p, long in TUNE[turn % 8]:
            add(buses["tune"], s + at * BEAT, lead(p, long * BEAT * 0.94), 1, 0.06)
            if "under" in parts or turn >= 8:
                # a second voice a sixth below, on the notes of D major
                add(buses["tune"], s + at * BEAT, lead(p - (8 if p % 12 in (2, 7, 9) else 9), long * BEAT * 0.94, 0.4), 0.3, -0.25)
    if "bass" in parts:
        for at, p in ((0, root), (1.5, root), (2, root + 7 if root < 42 else root - 5), (3.5, root)):
            add(buses["bass"], s + at * BEAT, bass(p), 1 if at in (0, 2) else 0.6)
    if "brush" in parts:
        for at in (0, 2):
            add(buses["brush"], s + at * BEAT, thud(), 1.1)
        for at in (1, 3):
            add(buses["brush"], s + at * BEAT, brush(0.24), 0.55, 0.08)
        for at in (0.5, 1.67, 2.5, 3.67):
            add(buses["brush"], s + at * BEAT, brush(0.12), 0.2, -0.15)
    if "wood" in parts:
        for at, pitch in ((0.5, 620), (1.5, 620), (2.5, 780), (3, 620)):
            add(buses["wood"], s + at * BEAT, wood(pitch), 0.9, 0.3)
    if "shake" in parts:
        for e in range(8):
            add(buses["shake"], s + e * BEAT / 2, noise(0.06, 55, 5200), 1 if e % 4 == 2 else 0.5, -0.25)

for k, p in enumerate([50, 57, 62, 66, 69, 74, 78]):
    add(buses["pick"], last + 0.055 * k, pluck(p, dur - last - 0.4, 0.7), 1.1, 0.2 * (k % 2 * 2 - 1))
for p in (38, 50, 54, 57, 62):
    add(buses["pad"], last, pad(p, dur - last - 0.05), 1)
for at, p, long in ((0, 78, 1), (1, 81, 1), (2, 79, 1), (3, 78, 1), (4, 76, 2), (6, 73, 1), (7, 76, 1), (8, 74, 3.2)):
    add(buses["tune"], NAME + at * BEAT, lead(p, min(long * BEAT * 0.94, dur - NAME - at * BEAT - 0.4)), 1, 0.06)

LEVEL = {"pad": 0.42, "pick": 0.75, "tune": 0.62, "bass": 0.55, "brush": 0.26, "wood": 0.12, "shake": 0.09}


def loud(x):
    return np.sqrt((x[:, np.abs(x).max(0) > 1e-4] ** 2).mean())


buses = {k: v / loud(v) * LEVEL[k] for k, v in buses.items()}
music = sum(buses.values())
# A little room on everything but the bass and the percussion.
m = int(SR * 1.6)
size = 1 << int(np.ceil(np.log2(n + m)))
send = buses["pad"] + buses["pick"] + buses["tune"]
for ch in range(2):
    room = np.convolve(rng.standard_normal(m) * np.exp(-np.arange(m) / SR * 4.4), np.ones(12) / 12, "same")
    room /= np.sqrt((room**2).sum())
    music[ch] += 0.24 * np.fft.irfft(np.fft.rfft(send[ch], size) * np.fft.rfft(room, size), size)[:n]
t = np.arange(n) / SR
music *= np.clip(t / 0.5, 0, 1) * np.clip((dur - t) / 1.0, 0, 1)
music = np.tanh(music / np.percentile(np.abs(music), 99.7) * 0.7)
save(sys.argv[2], music * 0.5 / np.abs(music).max())

# ---------- sound effects ----------

fx = np.zeros((2, n))


def swish(length=0.35, low=700, high=5000):
    return noise(length, 0.1, low, high) * np.sin(np.pi * clock(length) / length) ** 2


def knock(pitch=170):
    return 0.7 * thud(pitch, 120, 34, 0.18) + 0.3 * noise(0.18, 60, 500, 3500)


def tap(low=1800):
    return noise(0.04, 130, low, 8000)


def ding(p, length=1.0):
    t = clock(length)
    f = hz(p)
    return sum(g * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, g, d in ((1, 1, 4), (2.76, 0.3, 8), (5.4, 0.12, 16))) * edges(t, 0.002, 0.05)


def handbell(f=640, length=1.8):
    t = clock(length)
    tones = ((1, 1, 2.4), (2.0, 0.6, 3), (2.4, 0.4, 3.4), (3.0, 0.35, 4.5), (4.5, 0.2, 7))
    return sum(g * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, g, d in tones) * edges(t, 0.002, 0.1) / 2.2


def creak(length=0.42):
    """A dry hinge: a row of tiny clicks that speeds up and slows down again."""
    t = clock(length)
    rate = 26 + 34 * np.sin(np.pi * t / length)
    saw = np.cumsum(rate) / SR % 1
    v = band(np.exp(-saw * 9) - 0.11, 380, 1500) * np.sin(np.pi * t / length)
    return v / np.abs(v).max()


def ring(length):
    """An old telephone: two small bells and a clapper."""
    t = clock(length)
    v = (np.sin(2 * np.pi * 1180 * t) + 0.8 * np.sin(2 * np.pi * 1410 * t)) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 21 * t)))
    return band(v, 500, 5000) * edges(t, 0.01, 0.16) / 2


# Rain, as strong at each moment as the picture shows it.
wet = np.interp(np.arange(n) / SR, np.arange(len(timeline["rain"])) / timeline["rainRate"], timeline["rain"])
wet = np.convolve(wet[::480], np.ones(60) / 60, "same").repeat(480)[:n]
wet = np.pad(wet, (0, n - len(wet)))
for ch in range(2):
    fx[ch] += band(rng.standard_normal(n), 900, 6500) * wet * 0.055
drops = rng.uniform(0, dur, int(dur * 26))
for at in drops:
    here = wet[min(n - 1, int(at * SR))]
    if here > 0.05:
        add(fx, at, tap(rng.uniform(1500, 4200)), 0.11 * here * rng.uniform(0.3, 1), rng.uniform(-0.8, 0.8))

for step in timeline["steps"]:
    pitch = 150 if step["inside"] else 95
    v = knock(pitch * (1 + 0.12 * (step["n"] % 2))) if step["inside"] else noise(0.07, 48, 700, 3800)
    add(fx, step["t"], v, 0.13 if step["inside"] else 0.1, step["pan"] * 0.5)

NOTES = [74, 78, 81, 83, 86]
for what, all_of in cues.items():
    for i, cue in enumerate(all_of):
        at, k = cue["t"], cue.get("n", i)
        if what == "phone":
            add(fx, at, ring(0.5), 0.2, -0.2)
        elif what == "door":
            add(fx, at - 0.05, creak(), 0.3)
            add(fx, at + 0.32, knock(120), 0.22)
        elif what == "gust":
            add(fx, at - 0.2, swish(1.5, 250, 1600), 0.5, 0.2)
        elif what == "flap":
            add(fx, at, creak(0.8), 0.25)
            add(fx, at + 0.75, knock(88), 0.6)
        elif what == "hook":
            add(fx, at, ding(95, 0.35), 0.13)
            add(fx, at, tap(2600), 0.35)
        elif what == "paper":
            add(fx, at, swish(0.3, 1500, 8000), 0.3)
        elif what == "tick":
            for j in range(3):
                add(fx, at + 0.06 * j, noise(0.05, 60, 1500, 6000), 0.24)
        elif what == "chalk":
            for j in range(int(cue.get("long", 0.6) / 0.115)):
                add(fx, at + j * 0.115 + rng.uniform(0, 0.03), noise(0.08, 34, 1800, 6500), 0.16 * rng.uniform(0.5, 1), 0.1)
        elif what == "stone":
            add(fx, at, knock(230 - 22 * k), 0.6)
            add(fx, at, wood(900 - 90 * k), 0.3)
        elif what == "lid":
            add(fx, at, knock(140 if i else 190), 0.4)
        elif what == "drop":
            add(fx, at, swish(0.3, 500, 3000), 0.3)
        elif what == "wood":
            add(fx, at, knock(125), 0.6)
        elif what == "ribbon":
            add(fx, at, swish(0.3, 1200, 6000), 0.2)
        elif what == "post":
            add(fx, at, swish(0.16, 1500, 8000), 0.22)
            add(fx, at + 0.1, tap(900), 0.4)
        elif what == "letter":
            add(fx, at, tap(1100), 0.35)
            add(fx, at, ding(NOTES[k % 5], 0.5), 0.09)
        elif what == "chime":
            for j, p in enumerate((74, 78, 81)):
                add(fx, at + 0.09 * j, ding(p, 1.2), 0.16)
        elif what == "tap":
            add(fx, at, knock(260), 0.32)
            add(fx, at, wood(1250), 0.2)
        elif what == "lamp":
            add(fx, at, tap(1900), 0.35)
            add(fx, at, ding(NOTES[k % 5], 0.9), 0.2)
        elif what == "click":
            add(fx, at, tap(1700), 0.6)
        elif what == "wrong":
            for j, p in enumerate((59, 53)):
                add(fx, at + 0.17 * j, lead(p, 0.22, 1.6), 0.16)
        elif what == "thunder":
            v = band(rng.standard_normal(int(3.2 * SR)), 38, 260) * np.exp(-clock(3.2) * 1.3) * edges(clock(3.2), 0.05, 0.6)
            add(fx, at + 0.15, v / np.abs(v).max(), 0.75)
        elif what == "off":
            add(fx, at, tap(900), 0.7)
            glide = clock(0.6)
            add(fx, at, np.sin(2 * np.pi * (330 * glide - 210 * glide**2)) * np.exp(-glide * 5) * edges(glide, 0.005, 0.1), 0.26)
        elif what == "rope":
            add(fx, at, creak(0.3), 0.25, 0.2)
        elif what == "bell":
            add(fx, at, handbell(), 0.4)
        elif what == "on":
            for j, p in enumerate((74, 81)):
                add(fx, at + 0.1 * j, ding(p, 1.3), 0.2)
        elif what == "name":
            add(fx, at, thud(46, 70, 7, 0.6), 0.6)
        else:
            raise ValueError(f"no sound for {what}")
save(sys.argv[3], fx / np.abs(fx).max() * 0.7)

"""The film's music and sounds, made from scratch: no samples, no stock music.

A small tune in D for plucked strings and a soft synth, over a synth pad, a round bass and brushed percussion, at about
100 beats a minute. Each part of the story starts its own phrase, and when the app goes quiet so does the band. The
sounds (pencil, brush, doors, feet, the dog) come from the same list of moments as the picture: out/timeline.json.

Usage: python sound.py <timeline.json> <music.wav> <effects.wav>
"""
import json
import sys
import wave

import numpy as np

SR = 48000
timeline = json.load(open(sys.argv[1], encoding="utf8"))
dur = timeline["length"]
said = {line["key"]: line["start"] for scene in timeline["scenes"] for line in scene["lines"]}
n = int(SR * dur)
rng = np.random.default_rng(11)


def hz(p):
    return 440 * 2 ** ((p - 69) / 12)


def clock(length):
    return np.arange(int(length * SR)) / SR


def edges(t, length, rise, fall):
    return np.clip(t / rise, 0, 1) * np.clip((length - t) / fall, 0, 1)


def noise(length, low, high):
    """Even noise between two frequencies, as loud as 1."""
    m = int(length * SR)
    x = np.fft.rfft(rng.standard_normal(m))
    f = np.maximum(np.fft.rfftfreq(m, 1 / SR), 1)
    y = np.fft.irfft(x / (1 + (low / f) ** 4) / (1 + (f / high) ** 4), m)
    return y / np.abs(y).max()


strings = {}


def pluck(p, length=1.8, soft=0.5):
    """A string: a burst of noise goes round a loop as long as the note's wave and loses its edge on each turn."""
    key = (p, length, soft)
    if key not in strings:
        period = SR / hz(p)
        whole = int(period)
        m = int(length * SR)
        dull = min(0.28, 0.28 * (330 / hz(p)) ** 1.3)  # high strings would otherwise die at once
        turn = rng.uniform(-1, 1, whole)
        for _ in range(int(2 + 6 * soft)):
            turn = 0.5 * (turn + np.roll(turn, 1))
        turn -= turn.mean()
        turns = [turn]
        for _ in range(m // whole + 2):
            turn = 0.997 * ((1 - dull) * turn + dull * np.roll(turn, 1))
            turns.append(turn)
        loop = np.concatenate(turns)
        # Read at a slightly different speed, so that the note is exactly in tune.
        v = np.interp(np.arange(m) * whole / (period - dull), np.arange(len(loop)), loop)
        strings[key] = v / np.abs(v).max() * edges(np.arange(m) / SR, length, 0.001, 0.2)
    return strings[key]


def voice(p, length):
    """The synth that sings the tune: nearly a sine, sliding in, with a little vibrato once it is held."""
    t = clock(length + 0.25)
    f = hz(p) * 2 ** ((-0.35 * np.exp(-t * 28) + 0.10 * np.clip((t - 0.25) / 0.4, 0, 1) * np.sin(2 * np.pi * 5.1 * t)) / 12)
    a = 2 * np.pi * np.cumsum(f) / SR
    v = np.sin(a) + 0.22 * np.sin(2 * a) + 0.12 * np.sin(3 * a) + 0.03 * np.sin(5 * a)
    return v * edges(t, length + 0.25, 0.05, 0.25) * (0.75 + 0.25 * np.exp(-t * 3))


def pad(p, length):
    t = clock(length)
    v = sum(np.sin(2 * np.pi * hz(p) * 2 ** (c / 1200) * h * t + rng.uniform(0, 6)) / h**2 for c in (-7, 5) for h in (1, 2, 3, 4))
    return v * edges(t, length, 0.8, 0.9)


def bass(p, length=0.9):
    t = clock(length)
    a = 2 * np.pi * hz(p) * t
    return (np.sin(a) + 0.4 * np.sin(2 * a) + 0.15 * np.sin(3 * a)) * np.exp(-t * 3) * edges(t, length, 0.01, 0.1)


def thud(low=50, sweep=60, decay=14, length=0.3):
    t = clock(length)
    return np.sin(2 * np.pi * (low * t + sweep / 32 * (1 - np.exp(-32 * t)))) * np.exp(-t * decay) * edges(t, length, 0.002, 0.05)


def tap(low, high, decay, length=0.12):
    t = clock(length)
    return noise(length, low, high) * np.exp(-t * decay) * edges(t, length, 0.001, 0.02)


def swish(length, low, high):
    return noise(length, low, high) * np.sin(np.pi * np.linspace(0, 1, int(length * SR))) ** 2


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

TAIL = 4.2  # the last chord rings this long
bars = round((dur - TAIL) / 2.4)
BAR = (dur - TAIL) / bars
BEAT = BAR / 4
SWING = 0.57  # where the second half of a beat falls

D, BM, G, A = (38, [62, 66, 69, 74]), (35, [62, 66, 71, 74]), (43, [62, 67, 71, 74]), (33, [61, 64, 69, 73])
EM, FSM, GLOW = (40, [64, 67, 71, 76]), (42, [61, 66, 69, 73]), (43, [59, 62, 66, 69])
CHORDS = {
    "home": [D, BM, G, A, D, BM, EM, D],
    "road": [G, D, EM, BM, G, D, A, A],
    "think": [BM, GLOW, EM, FSM],
    "wait": [GLOW, A, GLOW, D],
}
# The tune, bar by bar: (beat, note, beats long).
HOME = [
    [(0, 78, 1), (1, 81, 0.5), (1.5, 79, 0.5), (2, 78, 1), (3, 74, 1)],
    [(0, 76, 1), (1, 78, 0.5), (1.5, 76, 0.5), (2, 71, 2)],
    [(0, 71, 0.5), (0.5, 74, 0.5), (1, 76, 1), (2, 79, 1), (3, 78, 1)],
    [(0, 76, 3)],
    [(0, 78, 1), (1, 81, 0.5), (1.5, 79, 0.5), (2, 78, 1), (3, 74, 1)],
    [(0, 76, 0.5), (0.5, 78, 0.5), (1, 81, 1), (2, 83, 2)],
    [(0, 83, 1), (1, 81, 0.5), (1.5, 79, 0.5), (2, 78, 1), (3, 76, 1)],
    [(0, 74, 3)],
]
ROAD = [
    [(0, 74, 0.5), (0.5, 76, 0.5), (1, 79, 1.5), (3, 78, 1)],
    [(0, 78, 1), (1, 76, 0.5), (1.5, 74, 0.5), (2, 69, 2)],
    [(0, 71, 0.5), (0.5, 74, 0.5), (1, 76, 1.5), (3, 74, 1)],
    [(0, 74, 1), (1, 71, 2)],
    [(0, 74, 0.5), (0.5, 76, 0.5), (1, 79, 1.5), (3, 81, 1)],
    [(0, 81, 1), (1, 78, 0.5), (1.5, 76, 0.5), (2, 74, 2)],
    [(0, 76, 1), (1, 78, 1), (2, 79, 1), (3, 78, 1)],
    [(0, 76, 3)],
]
# From which spoken line, the chords, and who plays: str(ings), pad, bass, kit (brushes), tick, sing (synth), pick (tune on strings).
PLAN = [
    (None, "home", "str"),
    ("tags", "home", "str pad pick"),
    ("look", "home", "str pad bass kit sing"),
    ("pick", "road", "str bass kit pick"),
    ("ask", "think", "str pad tick bass"),
    ("choose", "home", "str pad bass kit pick"),
    ("go", "road", "str pad bass kit sing"),
    ("gate", "wait", "pad str"),
    ("open", "road", "str bass kit pick"),
    ("down", "think", "pad"),
    ("cause", "think", "str pad tick bass"),
    ("fix", "road", "str pad bass kit"),
    ("well", "home", "str pad bass kit sing"),
]
starts = [(0 if key is None else max(0, round(said[key] / BAR)), chords, parts.split()) for key, chords, parts in PLAN]
buses = {name: np.zeros((2, n)) for name in ("pad", "str", "sing", "pick", "bass", "kit", "tick")}
for b in range(bars):
    first, name, parts = [p for p in starts if p[0] <= b][-1]
    s, k = b * BAR, b - first
    root, tones = CHORDS[name][k % len(CHORDS[name])]
    beat = lambda x, s=s: s + (int(x) + (x % 1) / 0.5 * SWING) * BEAT
    if "pad" in parts:
        for i, p in enumerate(tones):
            add(buses["pad"], s, pad(p - 12, BAR + 0.7), 1, 0.35 * (i % 2 * 2 - 1))
    if "str" in parts:
        busy = "kit" in parts
        for x, i in ((0, 0), (0.5, 2), (1, 1), (1.5, 3), (2, 2), (2.5, 1), (3, 3), (3.5, 2)):
            if busy or x % 1 == 0 or x in (1.5,):
                add(buses["str"], beat(x), pluck(tones[i], 1.6, 0.8), (1 if x in (0, 2) else 0.66) * rng.uniform(0.88, 1), -0.3)
    tune = {"home": HOME, "road": ROAD}.get(name)
    for part, play in (("sing", lambda p, long: voice(p, long * BEAT * 0.92)), ("pick", lambda p, long: pluck(p, 2.2, 0.3))):
        if part in parts and tune:
            for x, p, long in tune[k % 8]:
                add(buses[part], beat(x), play(p, long), 1, 0.22)
    if "bass" in parts:
        for x, p in ((0, root), (1.5, root), (2, root + 7 if root < 40 else root - 5), (3.5, root)):
            add(buses["bass"], beat(x), bass(p + (12 if root < 35 else 0)), 1 if x in (0, 2) else 0.6)
    if "tick" in parts:
        for x in (0, 1, 2, 3):
            add(buses["tick"], beat(x), tap(1400 if x % 2 else 900, 4000, 90, 0.06), 1, 0.25)
    if "kit" in parts:
        for x in (0, 2, 2.5):
            add(buses["kit"], beat(x), thud(), 0.9 if x != 2.5 else 0.45)
        for x in (1, 3):
            add(buses["kit"], beat(x) - 0.02, swish(0.2, 1800, 9000), 0.42, 0.1)
        for x in (0, 1, 1.5, 2, 3, 3.5):
            add(buses["kit"], beat(x), tap(6000, 12000, 60, 0.08), 0.2 if x % 1 else 0.13, 0.3)

end = bars * BAR
for i, p in enumerate([50, 57, 62, 66, 69, 74, 78]):
    add(buses["str"], end + 0.07 * i, pluck(p, TAIL - 0.6, 0.6), 1.3, 0.25 * (i % 2 * 2 - 1))
for p in (38, 50, 57, 62, 66):
    add(buses["pad"], end, pad(p, TAIL), 1.1)
add(buses["bass"], end, bass(38, 2.5), 1)

LEVEL = {"pad": 0.42, "str": 0.62, "sing": 0.6, "pick": 0.72, "bass": 0.55, "kit": 0.24, "tick": 0.12}


def loud(x):
    return np.sqrt((x[:, np.abs(x).max(0) > 1e-4] ** 2).mean())


parts = {k: buses[k] / loud(buses[k]) * g for k, g in LEVEL.items()}
music = sum(parts.values())
# A small wooden room round the strings and the synths.
m = int(SR * 1.1)
size = 1 << int(np.ceil(np.log2(n + m)))
send = parts["pad"] + parts["str"] + parts["sing"] + parts["pick"]
for ch in range(2):
    room = np.convolve(rng.standard_normal(m) * np.exp(-np.arange(m) / SR * 6), np.ones(12) / 12, "same")
    room /= np.sqrt((room**2).sum())
    music[ch] += 0.24 * np.fft.irfft(np.fft.rfft(send[ch], size) * np.fft.rfft(room, size), size)[:n]
t = np.arange(n) / SR
music *= np.clip(0.3 + t / 5, 0, 1) * edges(t, dur, 0.3, 1.0)
music = np.tanh(music / np.percentile(np.abs(music), 99.7) * 0.7)
save(sys.argv[2], music * 0.5 / np.abs(music).max())

# ---------- sounds ----------

fx = np.zeros((2, n))


def knock(pitch=170, hard=0.3):
    return (1 - hard) * thud(pitch, 120, 34, 0.18) + hard * tap(500, 3500, 60, 0.18)


def tin(pitch, decay=34, length=0.16):
    """Something small and hollow made of tin."""
    t = clock(length)
    v = sum(g * np.sin(2 * np.pi * pitch * r * t) for r, g in ((1, 1), (1.52, 0.6), (2.31, 0.5), (3.2, 0.25)))
    return v / 2.3 * np.exp(-t * decay) * edges(t, length, 0.001, 0.03)


def rough(length, low, high, times):
    """A rubbing noise that catches so many times a second."""
    t = clock(length)
    beat = np.abs(np.sin(np.pi * times * t + 1.3 * np.sin(2 * np.pi * 1.7 * t))) ** 0.7
    return noise(length, low, high)[: len(t)] * beat * edges(t, length, 0.03, 0.06)


def creak(length=0.45):
    t = clock(length)
    f = 300 + 170 * np.sin(np.pi * t / length) + 40 * np.sin(2 * np.pi * 9 * t)
    grain = np.clip(np.sin(2 * np.pi * np.cumsum(f / 7) / SR), 0, 1) ** 4
    return grain * (np.sin(2 * np.pi * np.cumsum(f * 2.2) / SR) + 0.6 * noise(length, 300, 2600)[: len(t)]) * edges(t, length, 0.06, 0.12)


def bark():
    t = clock(0.17)
    f = 620 * np.exp(-((t - 0.05) ** 2) / 0.006) + 260
    a = 2 * np.pi * np.cumsum(f) / SR
    return (np.tanh(2.2 * np.sin(a)) * 0.6 + 0.25 * tin(900, 14, 0.17)[: len(t)]) * edges(t, 0.17, 0.012, 0.09)


def ding(p, length=1.0):
    return pluck(p, length, 0.1)


# The pencil is one long noise, louder the more is being drawn; it is never more than a whisper.
busy = np.zeros(n)
side = np.zeros(n)
for c in timeline["cues"]:
    if c["kind"] == "pencil":
        a, b = int(c["t"] * SR), min(n, int((c["t"] + c["long"]) * SR))
        fade = edges(np.arange(b - a) / SR, (b - a) / SR, 0.06, 0.12)
        busy[a:b] += fade
        side[a:b] += fade * c["pan"]
# Strokes of uneven length and weight, each a short run of the lead.
strokes = np.zeros(n)
at = 0
while at < n:
    long = int(rng.uniform(0.07, 0.2) * SR)
    piece = strokes[at : at + long]
    piece[:] = np.sin(np.pi * np.linspace(0, 1, long)[: len(piece)]) ** 0.8 * rng.uniform(0.45, 1)
    at += int(long * rng.uniform(1.0, 1.35))
lead = noise(dur, 1700, 6500)[:n] * strokes * np.minimum(1, busy) ** 0.6 * (1 + 0.25 * np.minimum(3, busy))
where = side / np.maximum(1, busy)
fx[0, : len(lead)] += 0.42 * lead * (1 - where)[: len(lead)]
fx[1, : len(lead)] += 0.42 * lead * (1 + where)[: len(lead)]

for c in timeline["cues"]:
    kind, at, pan, gain, long = c["kind"], c["t"], c["pan"], c["gain"], c["long"]
    if kind == "rubber":
        add(fx, at, rough(long, 500, 2600, 7), 0.16 * gain, pan)
    elif kind == "dip":
        add(fx, at - 0.05, swish(0.14, 300, 1500), 0.35 * gain, pan)
        add(fx, at, thud(230, -160, 26, 0.16), 0.4 * gain, pan)
    elif kind == "brush":
        add(fx, at, rough(max(0.14, long), 700, 4200, 5), 0.5 * gain, pan)
        add(fx, at + long, ding(69 if long > 0.2 else 74, 1.2), 0.34 * gain, pan)
    elif kind == "creak":
        add(fx, at, creak(), 0.2 * gain, pan)
    elif kind == "shut":
        add(fx, at, knock(115, 0.35), 0.55 * gain, pan)
    elif kind == "lift":
        for i in range(4):
            add(fx, at + 0.05 * i, tap(1100 + 200 * i, 5000, 120, 0.05), 0.3 * gain, pan)
    elif kind == "drop":
        add(fx, at, knock(190, 0.4), 0.32 * gain, pan)
    elif kind == "take":
        add(fx, at, tap(900, 5000, 70, 0.08), 0.35 * gain, pan)
    elif kind == "put":
        add(fx, at, knock(210, 0.35), 0.45 * gain, pan)
    elif kind == "throw":
        add(fx, at - 0.05, swish(0.45, 900, 6000), 0.42 * gain, pan)
    elif kind == "letter":
        add(fx, at - 0.05, swish(0.16, 2000, 8000), 0.2 * gain, pan)
        add(fx, at, tin(1500, 26), 0.16 * gain, pan)
    elif kind == "tin":
        add(fx, at, tin(rng.uniform(560, 640), 60, 0.08), 0.045 * gain, pan)
    elif kind == "paw":
        add(fx, at, tin(rng.uniform(1300, 1500), 90, 0.05), 0.045 * gain, pan)
    elif kind == "boot":
        add(fx, at, knock(120, 0.3), 0.11 * gain, pan)
    elif kind == "pass":
        add(fx, at, ding((74, 76, 78, 81, 86)[int(long)], 1.1), 0.4 * gain, pan)
    elif kind == "ring":
        for i in range(9):
            add(fx, at + 0.11 * i, ding((86, 90)[i % 2], 0.5), 0.22 * gain, pan)
    elif kind == "stuck":
        add(fx, at, knock(95, 0.4), 0.8 * gain, pan)
        for i, p in enumerate((65, 59)):
            add(fx, at + 0.1 + 0.16 * i, ding(p, 0.8), 0.4 * gain, pan)
    elif kind == "knock":
        add(fx, at, knock(260, 0.45), 0.5 * gain, pan)
    elif kind == "looked":
        add(fx, at, ding((78, 81, 83, 86)[int(long)], 0.9), 0.3 * gain, pan)
    elif kind == "out":
        for i, p in enumerate((74, 70, 65)):
            add(fx, at + 0.15 * i, ding(p, 1.0), 0.4 * gain, pan)
        add(fx, at + 0.5, knock(80, 0.2), 0.5 * gain, pan)
    elif kind == "on":
        for i, p in enumerate((69, 74, 78, 81)):
            add(fx, at + 0.09 * i, ding(p, 1.4), 0.4 * gain, pan)
    elif kind == "bark":
        add(fx, at, bark(), 0.4 * gain, pan)
save(sys.argv[3], fx / np.abs(fx).max() * 0.7)

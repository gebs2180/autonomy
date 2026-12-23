"""The film's music and sounds, made from scratch: no samples, no stock music.

There are three pieces of music to choose from, each with its own tune, key, tempo and band:

  a  Warm synths in F, about 113 beats a minute: a rippling arpeggio, a soft lead, a round bass and light percussion.
  b  Lo-fi in E flat, about 76: mellow electric piano, a round bass and slow, soft drums with a lazy swing.
  c  Playful in G, about 123: a marimba tune, a vibraphone, a walking bass, brushes and finger snaps.

All three follow the story: each part of it starts its own phrase, and when the app goes quiet so does the band. The
sounds (pencil, brush, doors, feet, the dog) come from the same list of moments as the picture: out/timeline.json.

Usage: python sound.py <timeline.json> <folder> [a] [b] [c]
Writes effects.wav to the folder, and music-a.wav and so on for each letter given, or for all three.
"""
import json
import sys
import wave
from functools import cache

import numpy as np

SR = 48000
folder = sys.argv[2]
wanted = sys.argv[3:] or ["a", "b", "c"]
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


def pad(p, length, bright=2.0):
    """Two slightly different synths holding one note."""
    t = clock(length)
    v = sum(np.sin(2 * np.pi * hz(p) * 2 ** (c / 1200) * h * t + rng.uniform(0, 6)) / h**bright for c in (-7, 5) for h in (1, 2, 3, 4))
    return v * edges(t, length, 0.8, 0.9)


@cache
def bass(p, length=0.9, decay=3.0):
    t = clock(length)
    a = 2 * np.pi * hz(p) * t
    return (np.sin(a) + 0.4 * np.sin(2 * a) + 0.15 * np.sin(3 * a)) * np.exp(-t * decay) * edges(t, length, 0.01, 0.1)


@cache
def ripple(p, length=0.7):
    """A short synth note whose upper harmonics close quickly, as if a filter shut on it."""
    t = clock(length)
    v = sum(
        np.sin(2 * np.pi * hz(p) * 2 ** (c / 1200) * h * t + h) / h**1.4 * np.exp(-t * (4 + 2.6 * h))
        for c in (-4, 4) for h in range(1, 8) if hz(p) * h < 9000
    )
    return v * edges(t, length, 0.006, 0.08)


def lead(p, length):
    """The synth that sings track a's tune: a hollow, soft wave that slides in and wavers once it is held."""
    t = clock(length + 0.3)
    waver = 0.09 * np.clip((t - 0.3) / 0.4, 0, 1) * np.sin(2 * np.pi * 4.8 * t)
    a = 2 * np.pi * np.cumsum(hz(p) * 2 ** ((waver - 0.25 * np.exp(-t * 30)) / 12)) / SR
    v = np.sin(a) + 0.3 * np.sin(3 * a) * np.exp(-t * 2) + 0.1 * np.sin(5 * a) * np.exp(-t * 4) + 0.12 * np.sin(2.004 * a)
    return v * edges(t, length + 0.3, 0.03, 0.28) * (0.7 + 0.3 * np.exp(-t * 3))


@cache
def tines(p, length, hard=1.0):
    """An electric piano: a sine bent by another that dies away, and a short chime from the hammer."""
    t = clock(length + 0.25)
    f = 2 * np.pi * hz(p) * t
    body = np.sin(f + hard * 1.1 * np.exp(-t * 3.2) * np.sin(f)) + 0.25 * np.sin(f * 1.003)
    chime = 0.13 * hard * np.sin(14 * f) * np.exp(-t * 22) if hz(p) * 14 < 9000 else 0
    fall = 0.9 + (p - 60) / 40
    return (body + chime) * np.exp(-t * fall) * edges(t, length + 0.25, 0.004, 0.22)


@cache
def marimba(p, length=0.8):
    """A wooden bar: its note, two octaves above it, and the knock of the mallet."""
    t = clock(length)
    f = 2 * np.pi * hz(p)
    fall = 5.5 * (hz(p) / 440) ** 0.5
    v = np.sin(f * t) * np.exp(-t * fall) + 0.3 * np.sin(3.98 * f * t) * np.exp(-t * fall * 3.2)
    if hz(p) * 9.6 < 12000:
        v += 0.1 * np.sin(9.6 * f * t) * np.exp(-t * fall * 7)
    return (v + 0.12 * np.sin(2 * np.pi * 240 * t) * np.exp(-t * 70)) * edges(t, length, 0.0015, 0.1)


@cache
def vibes(p, length):
    """A metal bar that rings, with the slow beat of a vibraphone's fans."""
    t = clock(length + 0.4)
    f = 2 * np.pi * hz(p) * t
    v = np.sin(f) * np.exp(-t * 0.9) + 0.16 * np.sin(4 * f) * np.exp(-t * 5)
    return v * (1 - 0.22 * (1 - np.cos(2 * np.pi * 4.6 * t)) / 2) * edges(t, length + 0.4, 0.003, 0.38)


@cache
def upright(p, length=0.55):
    """A plucked double bass: a woody start and a note that swells a little after it."""
    t = clock(length)
    a = 2 * np.pi * hz(p) * t
    v = sum(g * np.sin(h * a) * np.exp(-t * (1.6 + 1.5 * h)) for h, g in ((1, 1), (2, 0.7), (3, 0.35), (4, 0.18), (5, 0.08)))
    return (v + 0.25 * np.sin(2 * np.pi * 150 * t) * np.exp(-t * 60)) * edges(t, length, 0.006, 0.09)


def thud(low=50, sweep=60, decay=14, length=0.3):
    t = clock(length)
    return np.sin(2 * np.pi * (low * t + sweep / 32 * (1 - np.exp(-32 * t)))) * np.exp(-t * decay) * edges(t, length, 0.002, 0.05)


def tap(low, high, decay, length=0.12):
    t = clock(length)
    return noise(length, low, high) * np.exp(-t * decay) * edges(t, length, 0.001, 0.02)


def swish(length, low, high):
    return noise(length, low, high) * np.sin(np.pi * np.linspace(0, 1, int(length * SR))) ** 2


def snap():
    """Finger snaps: two people, not quite together."""
    v = np.zeros(int(0.16 * SR))
    for late, low, level in ((0, 1500, 1), (0.011, 1900, 0.7)):
        a = int(late * SR)
        v[a:] += (tap(low, 3600, 55, 0.16) * level)[: len(v) - a]
    return v


def snare():
    """A soft, dull snare drum."""
    t = clock(0.22)
    return 0.6 * tap(700, 4200, 20, 0.22) + 0.45 * np.sin(2 * np.pi * 185 * t) * np.exp(-t * 26) * edges(t, 0.22, 0.002, 0.05)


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

# The story, in every track: from which spoken line, which chords, and how the band plays them.
STORY = [
    (None, "home", "alone"),
    ("tags", "home", "easy"),
    ("look", "home", "sing"),
    ("pick", "road", "play"),
    ("ask", "think", "think"),
    ("choose", "home", "play"),
    ("go", "road", "sing"),
    ("gate", "wait", "wait"),
    ("open", "road", "play"),
    ("down", "think", "quiet"),
    ("cause", "think", "think"),
    ("fix", "road", "drive"),
    ("well", "home", "sing"),
]


def lay(bpm, tail):
    """How many bars, and how long each is, so that the phrases start as near to their lines as they can.

    Bars of up to 4% faster or slower are tried. The moment when the app goes quiet counts most.
    """
    def miss(count):
        long = (dur - tail) / count
        return sum((4 if key == "down" else 1) * (round(said[key] / long) * long - said[key]) ** 2 for key, *_ in STORY if key)

    counts = [c for c in range(20, 200) if abs(240 * c / (dur - tail) / bpm - 1) < 0.04]
    best = min(counts, key=miss)
    return best, (dur - tail) / best


def band(bpm, tail, swing, chords, tunes, names):
    """Gives each bar of a track in turn: its time, how the band plays, its chord, the next chord, and its bit of tune.

    Also gives the band's buses, one for each instrument, and a function for the time of a beat in a bar.
    """
    count, bar = lay(bpm, tail)
    starts = [(round(said[key] / bar) if key else 0, name, mood) for key, name, mood in STORY]

    def chord(b):
        first, name, _ = [p for p in starts if p[0] <= b][-1]
        return chords[name][(b - first) % len(chords[name])]

    def when(b, x):
        return (b + (int(x) + (x % 1) / 0.5 * swing) / 4) * bar if x % 1 in (0, 0.5) else (b + x / 4) * bar

    rows = []
    for b in range(count):
        first, name, mood = [p for p in starts if p[0] <= b][-1]
        tune = tunes.get(name, [])
        rows.append((b, b - first, mood, chord(b), chord(min(b + 1, count - 1)), tune[(b - first) % len(tune)] if tune else []))
    print(f"{240 / bar:.1f} beats a minute, {count} bars")
    return {name: np.zeros((2, n)) for name in names}, rows, when, bar, count * bar


def loud(x):
    return np.sqrt((x[:, np.abs(x).max(0) > 1e-4] ** 2).mean())


def mix(path, buses, level, dry, room, size, drive=0.7):
    """Sets the instruments' levels, puts all but the dry ones in a room, and saves the track."""
    parts = {name: buses[name] / loud(buses[name]) * gain for name, gain in level.items()}
    music = sum(parts.values())
    send = sum(part for name, part in parts.items() if name not in dry)
    m = int(SR * size)
    whole = 1 << int(np.ceil(np.log2(n + m)))
    for ch in range(2):
        echo = np.convolve(rng.standard_normal(m) * np.exp(-np.arange(m) / SR * 6.6 / size), np.ones(12) / 12, "same")
        echo /= np.sqrt((echo**2).sum())
        music[ch] += room * np.fft.irfft(np.fft.rfft(send[ch], whole) * np.fft.rfft(echo, whole), whole)[:n]
    t = np.arange(n) / SR
    music *= np.clip(0.3 + t / 5, 0, 1) * edges(t, dur, 0.3, 1.0)
    music = np.tanh(music / np.percentile(np.abs(music), 99.7) * drive)
    save(path, music * 0.5 / np.abs(music).max())


def track_a(path):
    """Warm synths in F: an arpeggio in steady eighths under a simple tune that starts just after the beat."""
    F, C_E, DM, BB = (41, [65, 69, 72, 77]), (40, [64, 67, 72, 76]), (38, [62, 65, 69, 74]), (34, [62, 65, 70, 74])
    AM, C, GM, BB_C = (33, [64, 69, 72, 76]), (36, [64, 67, 72, 79]), (43, [62, 67, 70, 77]), (36, [62, 65, 70, 74])
    chords = {
        "home": [F, C_E, DM, BB, F, AM, BB_C, F],
        "road": [BB, C, AM, DM, BB, C, F, C],
        "think": [DM, BB, GM, AM],
        "wait": [BB, C, BB, F],
    }
    # The tunes, bar by bar: (beat, note, beats long).
    tunes = {
        "home": [
            [(0.5, 72, 0.5), (1, 77, 0.5), (1.5, 79, 0.5), (2, 81, 1.5), (3.5, 79, 0.5)],
            [(0.5, 79, 0.5), (1, 77, 0.5), (1.5, 76, 0.5), (2, 72, 2)],
            [(0.5, 74, 0.5), (1, 77, 0.5), (1.5, 79, 0.5), (2, 81, 1), (3, 84, 1)],
            [(0, 82, 1.5), (1.5, 81, 0.5), (2, 77, 2)],
            [(0.5, 72, 0.5), (1, 77, 0.5), (1.5, 79, 0.5), (2, 81, 1.5), (3.5, 79, 0.5)],
            [(0.5, 84, 0.5), (1, 81, 0.5), (1.5, 79, 0.5), (2, 76, 2)],
            [(0.5, 74, 0.5), (1, 77, 0.5), (1.5, 82, 0.5), (2, 79, 2)],
            [(0, 77, 3)],
        ],
        "road": [
            [(0, 77, 1), (1, 74, 0.5), (1.5, 77, 0.5), (2, 82, 2)],
            [(0, 79, 1), (1, 76, 0.5), (1.5, 79, 0.5), (2, 84, 2)],
            [(0, 84, 1), (1, 81, 1), (2, 76, 2)],
            [(0, 81, 1.5), (1.5, 79, 0.5), (2, 77, 2)],
            [(0, 77, 1), (1, 74, 0.5), (1.5, 77, 0.5), (2, 82, 1), (3, 81, 1)],
            [(0, 79, 1), (1, 81, 0.5), (1.5, 82, 0.5), (2, 84, 2)],
            [(0, 81, 1), (1, 84, 1), (2, 81, 1), (3, 77, 1)],
            [(0, 79, 3)],
        ],
    }
    buses, rows, when, bar, end = band(113, 4.2, 0.5, chords, tunes, ("pad", "arp", "lead", "bell", "bass", "kit"))
    beat = bar / 4
    for b, _, mood, (root, tones), _, tune in rows:
        full = mood in ("sing", "play", "drive")
        if mood != "alone":
            for i, p in enumerate(tones):
                add(buses["pad"], when(b, 0), pad(p - 12, bar + 0.7), 1, 0.35 * (i % 2 * 2 - 1))
        if mood != "quiet":
            # Eighths that climb and fall back; half of them where the band rests. Each has a faint echo on the other side.
            for e, i in enumerate((0, 1, 2, 3, 2, 1, 3, 2)):
                if full or e % 2 == 0 or (e == 3 and mood != "wait"):
                    side = 0.3 * (e % 2 * 2 - 1)
                    v = ripple(tones[i]) * (1 if e % 4 == 0 else 0.7) * rng.uniform(0.9, 1)
                    add(buses["arp"], when(b, e / 2), v, 1, side)
                    add(buses["arp"], when(b, e / 2) + 0.75 * beat, v, 0.22, -side)
        for x, p, long in tune:
            if mood == "sing":
                add(buses["lead"], when(b, x), lead(p, long * beat * 0.92), 1, 0.12)
            elif mood in ("play", "easy"):
                add(buses["bell"], when(b, x), ripple(p, 1.3), 1, 0.15)
                add(buses["bell"], when(b, x), ripple(p + 12, 0.9), 0.3, 0.15)
        if full or mood == "think":
            for x, up in ((0, 0), (1.5, 0), (2.5, 12), (3, 7)) if full else ((0, 0), (2.5, 0)):
                p = root + up - (12 if root + up > 48 else 0)
                add(buses["bass"], when(b, x), bass(p + (12 if p < 36 else 0), 0.6), 1 if x == 0 else 0.7)
        if full:
            for x in (0, 2):
                add(buses["kit"], when(b, x), thud(), 0.6)
            for x in (1, 3):
                add(buses["kit"], when(b, x), tap(1100, 6500, 32, 0.16), 0.7, 0.05)
        if full or mood in ("think", "easy"):
            for e in range(8):
                add(buses["kit"], when(b, e / 2), tap(6000, 12000, 55, 0.08), (0.34 if e % 2 else 0.18) * (1 if full else 0.7), 0.3)
    for i, p in enumerate((53, 60, 65, 69, 72, 77, 81)):
        add(buses["arp"], end + 0.09 * i, ripple(p, 2.4), 1.2, 0.25 * (i % 2 * 2 - 1))
    for p in (41, 53, 57, 60, 65):
        add(buses["pad"], end, pad(p, 4.2), 1.1)
    add(buses["bass"], end, bass(41, 2.5), 1)
    level = {"pad": 0.5, "arp": 0.62, "lead": 0.55, "bell": 0.6, "bass": 0.5, "kit": 0.36}
    mix(path, buses, level, ("bass", "kit"), 0.26, 1.4)


def track_b(path):
    """Lo-fi in E flat: chords on an electric piano, a tune of few notes, and drums that lean back."""
    EB, CM, AB, BB = (39, [58, 62, 65, 67]), (36, [58, 62, 63, 67]), (44, [58, 60, 63, 67]), (34, [56, 60, 63, 67])
    GM, FM, G7 = (43, [58, 62, 65, 70]), (41, [56, 60, 63, 67]), (43, [59, 62, 65, 67])
    chords = {
        "home": [EB, CM, AB, BB, EB, GM, AB, EB],
        "road": [AB, BB, GM, CM, FM, BB, EB, EB],
        "think": [CM, AB, FM, G7],
        "wait": [AB, BB, AB, EB],
    }
    tunes = {
        "home": [
            [(1, 70, 0.5), (1.5, 75, 0.5), (2, 79, 1.5)],
            [(0, 77, 0.5), (0.5, 75, 0.5), (1, 72, 2)],
            [(1, 72, 0.5), (1.5, 75, 0.5), (2, 77, 1), (3, 79, 1)],
            [(0, 77, 1.5), (1.5, 72, 0.5), (2, 70, 2)],
            [(1, 70, 0.5), (1.5, 75, 0.5), (2, 82, 1.5)],
            [(0, 79, 0.5), (0.5, 77, 0.5), (1, 74, 2)],
            [(0.5, 72, 0.5), (1, 75, 1), (2.5, 77, 1.5)],
            [(0, 75, 3)],
        ],
        "road": [
            [(0, 79, 1), (1, 84, 1), (2, 82, 2)],
            [(1, 79, 0.5), (1.5, 77, 0.5), (2, 75, 2)],
            [(0, 77, 1), (1, 82, 1), (2, 79, 2)],
            [(1, 75, 0.5), (1.5, 74, 0.5), (2, 72, 2)],
            [(0, 72, 0.5), (0.5, 75, 0.5), (1, 80, 1), (2, 79, 2)],
            [(0, 77, 1), (1, 75, 1), (2, 72, 2)],
            [(0, 74, 1.5), (1.5, 72, 0.5), (2, 70, 2)],
            [],
        ],
    }
    buses, rows, when, bar, end = band(76, 5.2, 0.6, chords, tunes, ("keys", "tune", "bass", "kit"))
    beat = bar / 4
    for b, k, mood, (root, tones), after, tune in rows:
        full = mood in ("sing", "play", "drive")
        # The chord, rolled a little, and where the drums play an answer to it before the third beat.
        hits = ((0, 2.3, 1), (2.5, 1.4, 0.7)) if full else ((0, 3.8, 0.55 if mood == "quiet" else 0.9),)
        for x, long, hard in hits:
            for i, p in enumerate(tones):
                late = 0.014 * i + rng.uniform(0, 0.012)
                add(buses["keys"], when(b, x) + late, tines(p, long * beat, 0.7 * hard), hard * rng.uniform(0.85, 1), 0.25 * (i % 2 * 2 - 1))
        if mood == "think":
            add(buses["keys"], when(b, 2), tines(tones[-1] + 12, 1.6 * beat, 0.5), 0.5, 0.3)
        if mood in ("sing", "play", "easy"):
            for x, p, long in tune:
                up = 0 if mood == "sing" else -12 if mood == "play" and min(q for _, q, _ in tune) > 74 else 0
                add(buses["tune"], when(b, x) + rng.uniform(0, 0.015), tines(p + up, long * beat + 0.3, 1.2 if mood == "sing" else 0.6), 1, 0.12)
        low = root + (12 if root < 36 else 0)
        if full:
            step = after[0] + (12 if after[0] < 36 else 0)
            for x, p, g in ((0, low, 1), (1.5, low, 0.6), (2.5, low + 7 if low < 41 else low - 5, 0.75), (3.5, step + (1 if k % 2 else -1), 0.55)):
                add(buses["bass"], when(b, x), bass(p, 1.0 if x == 0 else 0.6, 2.0), g)
        elif mood in ("easy", "think", "wait"):
            add(buses["bass"], when(b, 0), bass(low, 2.0, 1.2), 0.8)
        if full:
            for x, g in ((0, 1), (1.5, 0.45), (2.5, 0.75)):
                add(buses["kit"], when(b, x), thud(46, 45, 13, 0.32), 0.75 * g)
            for x in (1, 3):
                add(buses["kit"], when(b, x) + 0.022, snare(), 0.9, 0.05)
        if full or mood == "think":
            for e in range(8):
                add(buses["kit"], when(b, e / 2) + rng.uniform(0, 0.008), tap(5000, 9000, 60, 0.08), (0.18 if e % 2 else 0.3) * rng.uniform(0.7, 1), 0.3)
    for i, p in enumerate((51, 58, 62, 65, 67, 74, 79)):
        add(buses["keys"], end + 0.06 * i, tines(p, 4.6, 0.7), 1, 0.25 * (i % 2 * 2 - 1))
    add(buses["bass"], end, bass(39, 3.5, 1.0), 1)
    # The keys drift a hair out of tune and back, like a tape that is not quite steady.
    t = np.arange(n) / SR
    drift = t + 0.0009 * np.sin(2 * np.pi * 0.55 * t) + 0.00012 * np.sin(2 * np.pi * 5.3 * t)
    for name in ("keys", "tune"):
        for ch in range(2):
            buses[name][ch] = np.interp(drift, t, buses[name][ch])
    level = {"keys": 0.72, "tune": 0.55, "bass": 0.55, "kit": 0.42}
    mix(path, buses, level, ("bass", "kit"), 0.16, 0.9)


def track_c(path):
    """Playful in G: a hopping marimba, a vibraphone, a bass that walks from chord to chord, brushes and snaps."""
    # Root, third and fifth for the bass, and the vibraphone's notes.
    G, E7, AM, D7 = (43, 47, 50, [59, 62, 64, 67]), (40, 44, 47, [56, 62, 64, 71]), (45, 48, 52, [60, 64, 67, 69]), (38, 42, 45, [60, 62, 66, 69])
    C, EM, B7 = (48, 52, 43, [60, 64, 67, 69]), (40, 43, 47, [59, 62, 64, 67]), (47, 51, 42, [57, 63, 66, 71])
    chords = {
        "home": [G, E7, AM, D7, G, C, D7, G],
        "road": [C, G, AM, D7, C, B7, EM, D7],
        "think": [EM, C, AM, B7],
        "wait": [C, D7, C, G],
    }
    tunes = {
        "home": [
            [(0, 74, 1), (0.5, 79, 1), (1.5, 83, 1), (2.5, 79, 1), (3, 81, 1)],
            [(0, 80, 1), (0.5, 83, 1), (1.5, 76, 1), (2, 80, 1)],
            [(0, 76, 1), (0.5, 81, 1), (1.5, 84, 1), (2.5, 81, 1), (3, 83, 1)],
            [(0, 81, 1), (0.5, 78, 1), (1.5, 74, 1)],
            [(0, 74, 1), (0.5, 79, 1), (1.5, 83, 1), (2.5, 86, 1), (3, 83, 1)],
            [(0, 84, 1), (0.5, 88, 1), (1.5, 84, 1), (2.5, 81, 1), (3, 79, 1)],
            [(0, 78, 1), (0.5, 81, 1), (1.5, 84, 1), (2.5, 78, 1), (3, 81, 1)],
            [(0, 79, 1), (1, 74, 1), (2, 79, 1)],
        ],
        "road": [
            [(0, 84, 1), (1, 83, 1), (1.5, 81, 1), (2.5, 79, 1)],
            [(0, 83, 1), (1, 81, 1), (1.5, 79, 1), (2.5, 74, 1)],
            [(0, 81, 1), (1, 79, 1), (1.5, 76, 1), (2.5, 72, 1)],
            [(0, 74, 1), (0.5, 76, 1), (1, 78, 1), (1.5, 81, 1), (2.5, 84, 1)],
            [(0, 88, 1), (1, 86, 1), (1.5, 84, 1), (2.5, 79, 1)],
            [(0, 87, 1), (1, 83, 1), (1.5, 81, 1), (2.5, 78, 1)],
            [(0, 79, 1), (0.5, 83, 1), (1.5, 88, 1), (2.5, 86, 1), (3, 83, 1)],
            [(0, 81, 1), (1, 78, 1), (2, 74, 1)],
        ],
    }
    buses, rows, when, bar, end = band(122, 3.4, 0.64, chords, tunes, ("wood", "metal", "bass", "brush", "snap"))
    beat = bar / 4
    for b, k, mood, (root, third, fifth, tones), after, tune in rows:
        full = mood in ("sing", "play", "drive")
        if mood == "quiet":
            # One bar of the vibraphone rings on its own, every other bar.
            if k % 2 == 0:
                for i, p in enumerate(tones):
                    add(buses["metal"], when(b, 0) + 0.16 * i, vibes(p, 1.9 * bar), 0.9, 0.3 * (i % 2 * 2 - 1))
        else:
            for x, long, g in ((0.5, 0.7, 0.6), (2.5, 1.2, 0.75)) if full else ((0, 3.6, 0.7),):
                for i, p in enumerate(tones):
                    add(buses["metal"], when(b, x), vibes(p, long * beat), g, 0.3 * (i % 2 * 2 - 1))
        for x, p, _ in tune:
            hit = (0.95 if x in (0, 1.5) else 0.78) * rng.uniform(0.92, 1)
            if mood in ("sing", "play", "easy"):
                add(buses["wood"], when(b, x), marimba(p), hit, 0.15)
            if mood == "play":  # the second player, a sixth or so below
                add(buses["wood"], when(b, x), marimba(max([q for q in range(p - 10, p - 2) if q % 12 in {r % 12 for r in tones}])), 0.55 * hit, -0.2)
        if mood in ("alone", "think"):
            for x, i in ((0, 0), (1, 2), (1.5, 3), (2.5, 1)):
                add(buses["wood"], when(b, x), marimba(tones[i]), 0.5, -0.15)
        if full or mood == "think":
            step = after[0] + (1 if after[0] <= fifth else -1)
            walk = ((0, root), (1, third), (2, fifth), (3, step)) if full else ((0, root), (2, fifth))
            for x, p in walk:
                add(buses["bass"], when(b, x), upright(p, 0.6), 1 if x in (0, 2) else 0.85)
            if full and k % 4 == 3:
                add(buses["bass"], when(b, 3.5), upright(step, 0.3), 0.5)
        if full:
            for x in (0, 2):
                add(buses["brush"], when(b, x) + 0.02, swish(beat * 1.1, 1500, 7000), 0.32, -0.15)
            for x in (0, 1, 1.5, 2, 3, 3.5):
                add(buses["brush"], when(b, x), tap(4500, 10000, 45, 0.1), 0.3 if x % 1 == 0 else 0.2, 0.2)
        if full or mood in ("easy", "wait"):
            for x in (1, 3):
                add(buses["snap"], when(b, x), snap(), 1 if full else 0.7, -0.1)
    # A last little run up, and the chord.
    for x, p in ((0, 74), (0.12, 79), (0.24, 83), (0.36, 86), (0.6, 91)):
        add(buses["wood"], end + x, marimba(p, 1.0), 1, 0.15)
    for i, p in enumerate((55, 59, 62, 64, 69)):
        add(buses["metal"], end + 0.36, vibes(p, 2.4), 0.9, 0.3 * (i % 2 * 2 - 1))
    add(buses["bass"], end, upright(43, 1.6), 1)
    level = {"wood": 0.72, "metal": 0.4, "bass": 0.6, "brush": 0.24, "snap": 0.27}
    mix(path, buses, level, ("bass", "brush", "snap"), 0.2, 0.8)


for seed, (letter, track) in enumerate((("a", track_a), ("b", track_b), ("c", track_c))):
    if letter in wanted:
        rng = np.random.default_rng(100 + seed)
        track(f"{folder}/music-{letter}.wav")

# ---------- sounds ----------

# Where the random numbers stood when these sounds were first made, so that they stay the same whatever music is played.
rng = np.random.default_rng(11)
state = rng.bit_generator.state
state["state"]["state"] = 309656711436093031672371500630233579338
rng.bit_generator.state = state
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
save(f"{folder}/effects.wav", fx / np.abs(fx).max() * 0.7)

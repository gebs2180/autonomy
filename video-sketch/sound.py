"""The film's music and sounds, made from scratch: no samples, no stock music.

There are three pieces of music to choose from. Each is a steady background with a short hook that comes and goes:

  d  The Bowerkeep video's track, in D at 100 beats a minute: bouncing synth plucks, a pad, a bass, light percussion.
  e  Lightly upbeat, in F at about 104: a looping synth hook, warm chords and a soft drum machine.
  f  Dreamier, in E flat at about 84: a softer hook with a long echo, wide chords and a sparser drum machine.

The settings of e and f (tempo, brightness, how much the hook plays, how loud the drums are) are in GROOVES.

All three thin out when the app goes quiet, fill up again when it answers, and end on a chord after the voice. The
sounds (pencil, brush, doors, feet, the dog) come from the same list of moments as the picture: out/timeline.json.

Usage: python sound.py <timeline.json> <folder> [d] [e] [f]
Writes effects.wav to the folder, and music-d.wav and so on for each letter given, or for all three.
"""
import json
import sys
import wave

import numpy as np

SR = 48000
folder = sys.argv[2]
wanted = sys.argv[3:] or ["d", "e", "f"]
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


def pad(p, length, rise=0.6, fall=0.7, detune=6, top=3, dark=2):
    """Two slightly different synths holding one note. More overtones, falling off less, make it airier."""
    t = clock(length)
    v = np.zeros_like(t)
    for c in (-detune, detune):
        for h in range(1, top + 1):
            v += np.sin(2 * np.pi * hz(p) * 2 ** (c / 1200) * h * t + rng.uniform(0, 6)) / h**dark
    return v * edges(t, length, rise, fall)


def synth(p, length, decay, dark, rise=0.006, detune=5):
    """Two detuned saws whose upper harmonics fade faster, as if a filter closed on them."""
    t = clock(length)
    v = np.zeros_like(t)
    for c in (-detune, detune):
        f = hz(p) * 2 ** (c / 1200)
        for h in range(1, 9):
            if f * h > 9000:
                break
            v += np.sin(2 * np.pi * f * h * t + rng.uniform(0, 6)) / h**dark * np.exp(-t * decay * (0.6 + 0.4 * h))
    return v * edges(t, length, rise, 0.03)


def bass(p, length, decay):
    t = clock(length)
    a = 2 * np.pi * hz(p) * t
    return (np.sin(a) + 0.4 * np.sin(2 * a) + 0.15 * np.sin(3 * a)) * np.exp(-t * decay) * edges(t, length, 0.008, 0.05)


def hiss(length, decay, low):
    """A burst of noise, for the soft claps and hats."""
    t = clock(length)
    x = np.fft.rfft(rng.standard_normal(len(t)))
    f = np.fft.rfftfreq(len(t), 1 / SR)
    x *= 1 / (1 + (low / np.maximum(f, 1)) ** 4) / (1 + (f / 11000) ** 4)
    return np.fft.irfft(x, len(t)) * np.exp(-t * decay) * np.clip(t / 0.004, 0, 1)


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

# The app goes quiet, its cause is found, the fix goes in, and it answers again.
OUT, ON = (next(c["t"] for c in timeline["cues"] if c["kind"] == kind) for kind in ("out", "on"))
# The last chord starts this long before the end, just after the voice.
TAIL = 2.6


def loud(x):
    return np.sqrt((x[:, np.abs(x).max(0) > 1e-4] ** 2).mean())


def mix(path, buses, level, dry=("bass", "kit"), room=0.22, size=1.3, dull=10, rise=1.0):
    """Sets the instruments' levels, puts all but the dry ones in a room, and saves the track."""
    parts = {name: buses[name] / loud(buses[name]) * gain for name, gain in level.items()}
    music = sum(parts.values())
    send = sum(part for name, part in parts.items() if name not in dry)
    m = int(SR * size)
    whole = 1 << int(np.ceil(np.log2(n + m)))
    for ch in range(2):
        echo = np.convolve(rng.standard_normal(m) * np.exp(-np.arange(m) / SR * 6.5 / size), np.ones(dull) / dull, "same")
        echo /= np.sqrt((echo**2).sum())
        music[ch] += room * np.fft.irfft(np.fft.rfft(send[ch], whole) * np.fft.rfft(echo, whole), whole)[:n]
    music *= edges(np.arange(n) / SR, dur, rise, 1.5)
    music = np.tanh(music / np.percentile(np.abs(music), 99.7) * 0.7)
    save(path, music * 0.5 / np.abs(music).max())


def report(name, count, spans):
    """Says how fast a track is, and for how much of the film its hook is there, from its first note to its last."""
    visits = []
    for a, b in spans:
        if visits and a - visits[-1][1] < 1:
            visits[-1][1] = b
        else:
            visits.append([a, b])
    share = sum(b - a for a, b in visits) / dur
    print(f"{name}: {240 * count / (dur - TAIL):.1f} beats a minute, {count} bars; the hook is there for {share:.0%} of the film:")
    print("   " + ", ".join(f"{a:.0f}-{b:.0f} s" for a, b in visits))


def track_d(path):
    """The Bowerkeep video's track, in D: the same sounds, tempo, chords and hook, at this film's length."""
    count = 67
    bar = (dur - TAIL) / count
    beat = bar / 4
    quiet, cause, fix, well = (round(t / bar) for t in (OUT, said["cause"], said["fix"], ON))
    # Two bars each: D, G, Bm, A.
    roots = (38, 43, 47, 45)
    tones = ((62, 66, 69, 74), (62, 67, 71, 74), (62, 66, 71, 74), (61, 64, 69, 73))
    steps = (0, 2, 1, None, 2, 1, None, 2)  # eighth notes, with gaps that give a light bounce
    hook = (
        ((0, 78), (1.5, 76), (2, 74), (4, 69), (5.5, 71), (6, 74)),
        ((0, 79), (1.5, 78), (2, 74), (4, 71), (5.5, 74), (6, 76)),
        ((0, 78), (1.5, 74), (2, 71), (4, 74), (5.5, 76), (6, 78)),
        ((0, 76), (1.5, 73), (2, 69), (4, 73), (5.5, 74), (6, 76)),
    )
    buses = {name: np.zeros((2, n)) for name in ("pad", "pluck", "hook", "bass", "kit")}
    spans = []
    for b in range(count):
        s, c = b * bar, (b // 2) % 4
        if b % 2 == 0:
            long = min(2, count - b) * bar + 0.5
            for i, p in enumerate(tones[c]):
                add(buses["pad"], s, pad(p, long), 1, 0.3 * (i % 2 * 2 - 1))
            # The hook comes and goes, eight bars at a time, and stays away while the app is quiet.
            if b >= 9 and (b // 8) % 2 == 1 and not quiet <= b < well:
                for x, p in hook[c]:
                    add(buses["hook"], s + x * beat, synth(p, 0.9, 3.2, 1.7, 0.015), 1, 0.1)
                spans.append((s, s + 6 * beat + 0.9))
        for e, i in enumerate(steps):
            if i is None or (quiet <= b < cause and e % 4):
                continue
            v = synth(tones[c][i], 0.5, 7, 1.35) * (1 if e % 4 == 0 else 0.72) * rng.uniform(0.9, 1)
            side = 0.3 * (e % 2 * 2 - 1)
            add(buses["pluck"], s + e * beat / 2, v, 1, side)
            add(buses["pluck"], s + e * beat / 2 + 0.45, v, 0.25, -side)
        if b >= 2 and not quiet <= b < fix:
            for x in (0, 1.5, 3):
                add(buses["bass"], s + x * beat, bass(roots[c], 0.55, 3.5))
        if b >= 5 and not quiet <= b < well:
            for x in (0, 2):
                add(buses["kit"], s + x * beat, thud(52, 60, 15, 0.25), 0.9)
            for x in (1, 3):
                add(buses["kit"], s + x * beat, hiss(0.14, 34, 1400), 0.8, 0.05)
            for e in range(8):
                add(buses["kit"], s + e * beat / 2, hiss(0.07, 60, 5000), 0.32 if e % 2 else 0.18, 0.2)
    end = count * bar
    for i, p in enumerate((50, 62, 66, 69, 74)):
        add(buses["pluck"], end + 0.03 * i, synth(p, 2.55, 1.6, 1.5), 1.1)
        add(buses["pad"], end, pad(p, dur - end))
    mix(path, buses, {"pad": 0.45, "pluck": 1.0, "hook": 0.6, "bass": 0.55, "kit": 0.4})
    report("d", count, spans)


# Tracks e and f are made by one function from the settings below. To change how one feels, change its numbers:
#   tempo          beats a minute; it moves a little, so that whole bars fit the film
#   bright         0 is dull, 1 is open: the overtones of the hook, the chords and the pad
#   hook_on, _off  how many bars the hook stays, then rests; it is also away at the start and while the app is quiet
#   drums          how loud the drum machine is; the other levels are beside it
# The drum, bass and chord patterns are one bar of sixteenth notes: X is a full hit, x a soft one.
GROOVES = {
    "e": {
        "tempo": 104, "bright": 0.6, "hook_in": 8, "hook_on": 8, "hook_off": 4, "drums": 0.42,
        "levels": {"pad": 0.45, "keys": 0.55, "hook": 0.85, "bass": 0.48},
        # In F, a bar each: F, A minor, D minor, B flat, with their sevenths. The bass note, then the chord.
        "chords": ((41, (53, 57, 60, 64)), (45, (55, 60, 64, 69)), (38, (57, 60, 62, 65)), (46, (58, 62, 65, 69))),
        "chord_bars": 1, "last": (36, (55, 58, 62, 65)), "home": (41, (53, 57, 60, 64, 69)),
        # Phrases of two bars, played in turn: (beat, note). They start alike and end a little differently.
        "phrase_bars": 2,
        "hook": (
            ((0.5, 69), (1, 72), (1.5, 76), (2.5, 74), (4, 72)),
            ((0.5, 69), (1, 72), (1.5, 76), (2.5, 74), (4, 69)),
            ((0.5, 69), (1, 72), (1.5, 76), (2.5, 74), (4, 72), (5.5, 76)),
            ((0.5, 69), (1, 72), (1.5, 77), (2.5, 76), (4, 74), (5.5, 69)),
        ),
        "note": {"length": 0.8, "decay": 3.4, "rise": 0.008}, "echo": (0.75, 0.3, 2),
        "kick": "X.....X...x.....", "clap": "....X.......X...", "hat": "x.X.x.X.x.X.x.Xx", "rim": "................",
        "bass": "X.....X...x.....", "keys": "X.....x.........", "ring": 0.7, "room": 0.25, "size": 1.4,
    },
    "f": {
        "tempo": 84, "bright": 0.35, "hook_in": 8, "hook_on": 8, "hook_off": 4, "drums": 0.3,
        "levels": {"pad": 0.75, "keys": 0.4, "hook": 0.75, "bass": 0.5},
        # In E flat, two bars each: A flat, E flat, F minor, B flat, all with softening extra notes.
        "chords": ((44, (55, 60, 63, 70)), (39, (55, 58, 62, 67)), (41, (56, 60, 63, 67)), (46, (56, 60, 63, 65))),
        "chord_bars": 2, "last": (46, (56, 60, 63, 65)), "home": (39, (51, 58, 62, 67, 70)),
        "phrase_bars": 4,
        "hook": (
            ((0, 75), (1, 79), (2.5, 77), (4, 75), (8, 74), (10, 70)),
            ((0, 75), (1, 79), (2.5, 77), (4, 72), (8, 70), (10, 72)),
            ((0, 75), (1, 79), (2.5, 77), (4, 75), (8, 74), (10, 79)),
            ((0, 75), (1, 79), (2.5, 82), (4, 79), (8, 77), (10, 72)),
        ),
        "note": {"length": 1.9, "decay": 1.3, "rise": 0.05}, "echo": (0.75, 0.45, 4),
        "kick": "X.........x.....", "clap": "................", "hat": "..x...x...x...x.", "rim": "........X.......",
        "bass": "X.........x.....", "keys": "X...............", "ring": 2.2, "room": 0.5, "size": 3.0,
    },
}


def clap():
    """A drum machine's clap: three quick bursts, then a short tail."""
    v = hiss(0.2, 24, 1100) * 0.7
    for at in (0, 0.011, 0.022):
        burst = hiss(0.03, 130, 1100)
        a = int(at * SR)
        v[a : a + len(burst)] += burst
    return v


def groove(name, path):
    """A short looping synth hook over warm chords and a soft drum machine, from the settings in GROOVES."""
    g = GROOVES[name]
    count = round((dur - TAIL) * g["tempo"] / 240)
    bar = (dur - TAIL) / count
    beat = bar / 4
    quiet, cause, fix, well = (round(t / bar) for t in (OUT, said["cause"], said["fix"], ON))
    dark = 2.3 - 1.1 * g["bright"]
    long = g["chord_bars"]
    buses = {part: np.zeros((2, n)) for part in ("pad", "keys", "hook", "bass", "kit")}
    drums = {
        "kick": lambda: thud(50, 55, 13, 0.3),
        "clap": lambda: 0.6 * clap(),
        "hat": lambda: 0.3 * hiss(0.06, 65, 6000),
        "rim": lambda: 0.5 * tap(1200, 3200, 55),
    }
    pans = {"kick": 0, "clap": 0.05, "hat": 0.25, "rim": -0.2}

    def steps(pattern):
        return ((i * beat / 4, 1 if hit == "X" else 0.55) for i, hit in enumerate(pattern) if hit != ".")

    for b in range(count):
        s = b * bar
        root, chord = g["last"] if b // long == (count - 1) // long else g["chords"][b // long % len(g["chords"])]
        if b % long == 0:
            for i, p in enumerate(chord):
                add(buses["pad"], s, pad(p, min(long, count - b) * bar + 0.6, 0.5, 0.8, 7, 6, dark), 1, 0.45 * (i % 2 * 2 - 1))
        if not quiet <= b < cause:
            for x, v in steps(g["keys"]):
                for i, p in enumerate(chord):
                    add(buses["keys"], s + x + 0.008 * i, synth(p, g["ring"], 3 / g["ring"], dark + 0.2, 0.012), v, 0.25 * (i % 2 * 2 - 1))
        if b >= 2 and not quiet <= b < fix:
            for x, v in steps(g["bass"]):
                add(buses["bass"], s + x, bass(root, 1.6 * beat, 2.2), v)
        if b >= 4 and not quiet <= b < well:
            for drum, sound in drums.items():
                for x, v in steps(g[drum]):
                    add(buses["kit"], s + x, sound(), v, pans[drum])

    # The hook: whole phrases only, in its turn, and never while the app is quiet.
    spans, played = [], 0
    apart, echo, repeats = g["echo"]
    phrase = g["phrase_bars"]
    for b in range(g["hook_in"], count - phrase + 1, phrase):
        before = b + phrase <= quiet and (b - g["hook_in"]) % (g["hook_on"] + g["hook_off"]) < g["hook_on"]
        if not (before or b >= well):
            continue
        notes = g["hook"][played % len(g["hook"])]
        played += 1
        for x, p in notes:
            v = synth(p, g["note"]["length"], g["note"]["decay"], dark, g["note"]["rise"])
            for k in range(repeats + 1):
                add(buses["hook"], b * bar + (x + k * apart) * beat, v, echo**k, 0.1 if k == 0 else 0.4 * (k % 2 * 2 - 1))
        spans.append((b * bar, (b + phrase) * bar))

    end = count * bar
    root, chord = g["home"]
    for i, p in enumerate(chord):
        add(buses["keys"], end + 0.04 * i, synth(p, 2.5, 1.4, dark, 0.012), 1.1, 0.25 * (i % 2 * 2 - 1))
        add(buses["pad"], end, pad(p, dur - end, 0.2, 1.2, 7, 6, dark), 0.9, 0.45 * (i % 2 * 2 - 1))
    add(buses["bass"], end, bass(root, 2.4, 1.0))
    mix(path, buses, {**g["levels"], "kit": g["drums"]}, room=g["room"], size=g["size"])
    report(name, count, spans)


for letter in wanted:
    rng = np.random.default_rng(11)
    if letter == "d":
        track_d(f"{folder}/music-d.wav")
    else:
        groove(letter, f"{folder}/music-{letter}.wav")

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

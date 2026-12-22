/* When things happen, worked out from the spoken lines. film.js moves by these times and sound.py puts a sound on
   some of them, so picture and sound can't drift apart. */
export function beats(scenes) {
  const lines = Object.fromEntries(scenes.flatMap((s) => s.lines.map((l) => [l.key, l])));
  const start = Object.fromEntries(scenes.map((s) => [s.id, s.start]));
  /** The time some way through a line: 0 is its first sound, 1 its last. */
  const at = (key, share = 0) => lines[key].start + (lines[key].end - lines[key].start) * share;
  const b = {
    at,
    start,
    end: scenes.at(-1).end,
    hop: at("box") - 0.45,
    lid: at("box", 0.62),
    slam: at("big", 0.42),
    caught: at("look", 0.93),
    roll: [0, 1, 2].map((i) => at("who", 0.2) + i * 0.42),
    doors: [0.58, 0.64, 0.7].map((share) => at("key", share)),
    pick: at("wind", 0.36),
    wind: at("wind", 0.62),
    sheets: [0.06, 0.24, 0.42].map((share) => at("read", share)),
    strips: [0.74, 0.84, 0.94].map((share) => at("read", share)),
    score: [0.1, 0.36, 0.63, 0.86].map((share) => at("ask", share)),
    fail: at("drop", 0.34),
    drop: at("drop", 0.72),
    dropMore: at("drop", 0.97),
    bump: [at("choose", 0.1), at("choose", 0.24)],
    key1: at("choose", 0.72),
    page: at("small", 0.24),
    early: at("small", 0.46),
    notes: at("small", 0.76),
    stamps: [0, 1, 2, 3].map((i) => at("send", 0.1) + i * 0.5),
    mark: [at("mark", 0.42), at("mark", 0.56)],
    replies: at("stop", -0.02),
    stop: at("stop", 0.46),
    key2: at("yes", 0.3),
    parts: [0.53, 0.65, 0.8].map((share) => at("code", share)),
    tiles: [0.02, 0.1, 0.2, 0.32].map((share) => at("code", share)),
    go: at("checks", 0.02),
    arches: [0.18, 0.29, 0.4, 0.51].map((share) => at("checks", share)),
    taps: [0.7, 0.8, 0.9].map((share) => at("checks", share)),
    red: at("red", 0.08),
    fix: at("red", 0.95),
    knocks: [-0.62, -0.31, 0].map((ago) => at("red", 0.95) + ago),
    again: at("red", 1) + 0.35,
    hatch: at("invite", 0.02),
    lamps: [0.62, 0.96].map((share) => at("round", share)),
    alarm: at("bell", 0.02),
    bell: at("bell", 0.3),
    sent: at("bell", 0.52),
    mended: at("bell", 0.98),
    steps: at("earn", 0.5),
    title: at("name") + 0.3,
    address: at("address") - 0.05,
  };
  return b;
}

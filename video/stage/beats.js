/* When things happen, worked out from the spoken lines. film.js moves by these times and sound.py puts a sound on
   some of them, so picture and sound can't drift apart. */
export function beats(scenes) {
  const lines = Object.fromEntries(scenes.flatMap((s) => s.lines.map((l) => [l.key, l])));
  const start = Object.fromEntries(scenes.map((s) => [s.id, s.start]));
  /** The time some way through a line: 0 is its first sound, 1 its last. */
  const at = (key, share = 0) => lines[key].start + (lines[key].end - lines[key].start) * share;
  const row = (first, gap, count) => Array.from({ length: count }, (_, i) => first + i * gap);
  const b = {
    at,
    start,
    end: scenes.at(-1).end,
    tear: at("meet", 0.78),
    slam: at("big", 0.3),
    pinned: at("look", 0.76),
    /** When each tool leaves its hook. */
    take: {
      hammer: at("shelf") + 2.7,
      glass: at("read") + 0.65,
      stick: at("doubt") + 0.35,
      template: at("code") + 0.65,
      lantern: at("sent", 0.3),
      wrench: at("fix") + 0.35,
    },
    raise: at("key", 0.74),
    trade: at("pick", 0.16),
    /** The clock's hand comes to its mark, and the scout sets off. */
    clock: at("pick", 0.56),
    same: [0.02, 0.2, 0.38].map((share) => at("found", share)),
    strips: row(at("found", 0.6), 0.5, 3),
    score: [0.48, 0.63, 0.78, 0.95].map((share) => at("doubt", share)),
    fail: at("drop", 0.4),
    drop: at("drop", 0.86),
    yes: at("choose", 0.42),
    key1: at("choose", 0.8),
    notes: row(at("small", 0.6), 0.2, 4),
    mark: at("mark", 0.4),
    limits: at("send", 0.5),
    sends: row(at("send", 0.68), 0.5, 4),
    few: row(at("stop") - 0.05, 0.45, 4),
    more: row(at("yes") - 0.05, 0.11, 7),
    key2: at("yes", 0.64),
    placed: at("code", 0.66),
    panels: [at("code", 0.84), at("code", 0.94)],
    go: at("checks") + 0.05,
    red: at("checks", 0.54),
    taps: row(at("checks", 0.54) + 1.5, 0.28, 3),
    again: at("checks", 0.54) + 2.35,
    live: at("live", 0.7),
    key3: at("open", 0.62),
    round: at("round"),
    lamps: [0.24, 0.42, 0.64, 0.86].map((share) => at("round", share)),
    stuck: at("wrong", 0.05),
    alarm: at("wrong", 0.24),
    bell: at("wrong", 0.48),
    slip: at("cause", 0.32),
    fixGo: at("fix", 0.6),
    fitted: at("well", 0.36),
    greens: row(at("well", 0.72), 0.3, 4),
    report: at("report", 0.6),
    letters: [at("mail", 0.08), at("mail", 0.46)],
    answered: at("mail", 0.24),
    refund: at("mail", 0.84),
    title: at("name") + 0.3,
    address: at("address") - 0.05,
  };
  /** The shed's doors: open from, shut from. */
  b.shed = [
    [at("shelf") - 0.35, at("shelf") + 5.1],
    [at("pick", 0.6), at("read") + 3],
    [at("doubt") - 1.6, at("doubt") + 3.4],
    [at("code") - 1, at("code") + 3.4],
    [at("wrong", 0.74), at("sent", 0.3) + 2.6],
    [at("fix") - 0.8, at("fix") + 2.6],
    [at("most") - 1.2, at("name") - 0.2],
  ];
  // When the wagon's nose comes to each of the five checks.
  b.first = [at("checks") + 0.75, at("checks") + 1.35];
  b.second = [0.3, 0.72, 1.12, 1.52, 1.92].map((after) => b.again + after);
  b.third = [0.4, 0.88, 1.36, 1.84, 2.3].map((after) => b.fixGo + after);
  return b;
}

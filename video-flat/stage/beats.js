/* When things happen, worked out from the spoken lines. The scenes move by these times and sound.py puts a sound on
   some of them, so picture and sound can't drift apart. */
export function beats(scenes) {
  const lines = Object.fromEntries(scenes.flatMap((s) => s.lines.map((l) => [l.key, l])));
  const start = Object.fromEntries(scenes.map((s) => [s.id, s.start]));
  /** The time some way through a line: 0 is its first sound, 1 its last. `more` is seconds on top. */
  const at = (key, share = 0, more = 0) => lines[key].start + (lines[key].end - lines[key].start) * share + more;
  const [out, strike, scales, pole, crate, night, alarm, shut] = [
    at("who", 0, -0.35), at("trade", 0.5), at("weigh"), at("mark", 0.04), at("code", 0, 0.75), start.ops - 0.3,
    at("down", 1, 0.05), at("name", 0, -0.55),
  ];
  const back = at("most", 0, -0.4);
  return {
    at,
    start,
    end: scenes.at(-1).end,
    // Ruth
    hang: 2.55,
    snap: at("lost", 0.3),
    land: at("lost", 0.3, 1.25),
    rise: start.shed - 0.6,
    stand: start.shed + 0.75,
    // the shed
    sign: start.shed + 1.35,
    puff: at("look", 0.42),
    page: at("look", 0.72),
    out,
    tools: at("tools", 0, -0.2),
    wrench: at("tools", 0, 2.25),
    lantern: at("tools", 0, 3.75),
    rings: [0.52, 0.68, 0.86].map((k) => at("punch", k)),
    pick: at("trade", 0.24),
    strike,
    lens: at("trade", 0.5, 1.75),
    look: at("trade", 1, 0.62),
    // the lens
    finds: [0.16, 0.42, 0.68].map((k) => at("read", k)),
    close: at("read", 1, 0.25),
    // the critic
    scales: at("weigh", 0, 0.8),
    down: at("weigh", 0, 2.75),
    drops: [3.2, 3.6, 4].map((more) => at("weigh", 0, more)),
    tick: at("weigh", 0, 4.75),
    keep: at("weigh", 0, 5.2),
    thin: at("thin", 0.1),
    shake: at("thin", 0.42),
    away: at("thin", 0.62),
    advice: at("thin", 0.76),
    // the holes
    bites: [at("test", 0.42), at("yes", 1, 0.12), at("third", 0.42)],
    zach: [start.hole1 - 0.35, at("yes", 0.2), start.open - 0.35],
    // the test
    web: at("small", 0.26),
    note: at("small", 0.58),
    pole,
    plant: at("mark", 0.4),
    flag: at("mark", 0.5),
    limits: [0.62, 0.72, 0.86].map((k) => at("mark", k)),
    picks: [0.02, 0.2, 0.38].map((k) => at("send", k)),
    posts: [0.8, 0.86, 0.82].map((k) => at("send", k)),
    carts: at("stop", 0, -0.35),
    few: [at("stop", 0.02), at("stop", 0.18)],
    stop: at("stop", 0.62),
    enough: [0, 1, 2, 3].map((i) => at("stop", 0.72, i * 0.33)),
    // the build
    crate,
    set: at("code", 0, 2.75),
    fit: at("code", 0, 3.1),
    names: [0.42, 0.52, 0.62, 0.7, 0.88].map((k) => at("checks", k)),
    red: [0, 0.16, 0.32].map((s) => at("live", 0.06, s)),
    fix: at("live", 0.5),
    green: [0, 1, 2, 3, 4].map((i) => at("live", 0.6, i * 0.17)),
    gate: at("live", 0.6, 1),
    live: at("live", 1, 0.95),
    second: at("back", 0.08),
    bad: at("back", 0.34),
    rolled: at("back", 0.74),
    // opening and ops
    shutter: at("third", 1, -0.45),
    lamp: at("round", 0, 0.35),
    answers: at("round", 0.66),
    locked: at("round", 0.88),
    dark: at("down", 0.5),
    alarm,
    fetch: at("fetch", 0, 2.05),
    spare: at("fetch", 0, 2.95),
    open: at("cause", 0.1),
    opened: at("cause", 0.8),
    hung: at("cause", 1, 0.45),
    pass: [0, 1, 2, 3, 4].map((i) => at("pass", 0.12, i * 0.27)),
    take: at("pass", 0.12, 1.3),
    fitted: at("pass", 0.92),
    well: at("well", 0.42),
    stow: at("well", 0.62),
    report: at("well", 1, -0.1),
    letters: [at("mail", 0.08), at("mail", 0.48)],
    reply: at("mail", 0.36),
    money: at("mail", 0.88),
    // the end
    back,
    shut,
    title: at("name", 0, 0.15),
    address: at("address", 0, -0.05),
    stowed: [0.95, 2, 2.95].map((more) => back + more),
    /** When the shed's doors start to move, and whether they open. For the sound: the scenes hold the movement. */
    doors: [
      [out - 0.55, 1], [at("punch", 0, 1.4), 0], [strike + 0.1, 1], [scales - 0.25, 1], [pole - 1.35, 1],
      [at("mark", 0.4, 0.2), 0], [crate - 1.3, 1], [at("code", 0, 4.1), 0], [night - 0.4, 1], [night + 1.4, 0],
      [alarm + 0.35, 1], [shut - 0.15, 0],
    ],
  };
}

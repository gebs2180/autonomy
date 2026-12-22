/* Everything that moves in the toy-shed film. The picture at any moment depends only on the time, so a frame can be
   drawn on its own, twice, or out of order. */
import * as THREE from "three";

import { beats } from "./beats.js";
import { back, clamp, fall, io, makeLook, mix, out, part, rail, track } from "./look.js";
import { carry, drive, grip, reach } from "./motion.js";
import { C, P, build } from "./world.js";

const $ = (id) => document.getElementById(id);
const { PI, abs, atan2, cos, exp, hypot, max, min, sin } = Math;
/** Headings: along +x, away from the camera, towards it. */
const [RIGHT, AWAY, HERE] = [0, PI / 2, -PI / 2];
/** A wobble that dies away, and a single soft beat. */
const ring = (since, speed = 18, fade = 4) => (since < 0 ? 0 : sin(since * speed) * exp(-since * fade));
const pulse = (since, length = 0.5) => (since < 0 || since > length ? 0 : sin((since / length) * PI));
/** A throw from one point to another, `high` above the straight line. */
const leap = (k, from, to, high) => [
  mix(from[0], to[0], k),
  mix(from[1], to[1], k) + 4 * high * k * (1 - k),
  mix(from[2], to[2], k),
];
const FONT = "'Bricolage Grotesque Variable'";

window.start = async ({ scenes, address, poster = false, overlap = false }) => {
  const fonts = [700, 800, 600, 500].map((weight) => `${weight} 64px ${FONT}`).concat("64px 'Patrick Hand'");
  await Promise.all(fonts.map((font) => document.fonts.load(font, "abcXYZ019?,.")));
  const w = build();
  const look = makeLook(w, $("set"));
  const b = beats(scenes);
  const { at, start: s, take } = b;
  $("card").querySelector("b").textContent = address;
  const { slots, app: street, track: lane } = P;

  /** Where the camera cuts. A thing out of shot may start again from somewhere else at one of these. */
  const cut = {
    big: at("big") - 0.1,
    notices: s.shed - 0.3,
    who: at("who") - 0.2,
    inHammer: take.hammer - 1.1,
    outHammer: take.hammer + 1.0,
    key: at("key") - 0.35,
    scout: s.scout,
    inGlass: take.glass - 0.95,
    outGlass: take.glass + 1.0,
    critic: s.critic,
    outStick: take.stick + 1.05,
    table: take.stick + 2.35,
    door1: b.key1 - 0.95,
    test: s.test,
    mark: at("mark") - 0.2,
    send: at("send") - 0.35,
    stop: at("stop") - 0.3,
    door2: b.key2 - 0.95,
    inTemplate: take.template - 0.95,
    outTemplate: take.template + 1.05,
    yard: b.placed - 1.45,
    checks: b.go - 0.15,
    launch: s.launch,
    round: s.ops,
    day2: at("wrong") - 0.5,
    bell: b.bell - 0.6,
    inLantern: take.lantern - 1.0,
    outLantern: take.lantern + 1.05,
    cause: at("cause") - 0.75,
    inWrench: take.wrench - 0.75,
    outWrench: take.wrench + 0.9,
    third: b.fixGo - 0.35,
    fitted: b.fitted - 0.7,
    well: b.fitted + 1.0,
    hand: s.hand,
    end: s.end - 0.3,
  };

  /* ---------- where everyone goes ---------- */

  /** Marks at a steady speed through some points. */
  const paced = (points, t0, t1) => {
    const lengths = points.slice(1).map(([x, z], i) => hypot(x - points[i][0], z - points[i][1]));
    const all = lengths.reduce((sum, l) => sum + l, 0);
    let t = t0;
    return points.slice(1).map((p, i) => [(t += (lengths[i] / all) * (t1 - t0)), ...p]);
  };
  const HALL = [0, -4.7]; // just inside the shed's doors
  /** Up to the doors and in; inside, to a hook and round again with what hung there; out into the yard. */
  const goIn = (t, x, z) => [
    [t - 0.5, x, z, AWAY],
    [t, x, z],
    ...paced(
      [
        [x, z],
        [0, min(z, -1.2)],
        [0, -6],
      ],
      t,
      t + (z + 6) / 3.6,
    ),
  ];
  const toHook = (from, tool) => {
    const [x, when] = [slots[tool], take[tool]];
    const nose = atan2(2.3, x);
    return [
      [from - 0.4, 0, -3.4, AWAY],
      ...paced([[0, -3.4], HALL, [x, -7]], from - 0.4, when - 0.15),
      [when + 0.2, x, -7],
      [when + 0.62, x, -7, nose + (x < 0 ? -PI : PI)],
      ...paced([[x, -7], HALL, [0, -2.6]], when + 0.62, when + 1.5),
    ];
  };
  const goOut = (from, until, ...points) => [
    [from - 0.4, 0, -5.4, HERE],
    ...paced([[0, -5.4], [0, -1.3], ...points], from - 0.4, until),
  ];
  const line = { builder: 0, scout: -2, critic: -4, mason: -6, smith: -8, inspector: -10 };
  const lineUp = (who) => {
    const x = line[who];
    const here = at("who") + 2.4 - x * 0.06;
    return [
      [cut.who - 0.5, x - 11, 0.7, RIGHT],
      [here, x, 0.7],
      [here + 0.5, x, 0.7, HERE],
    ];
  };
  const bays = {
    scout: [7, -5.4],
    critic: [9.4, -5.4],
    inspector: [7, -8],
    builder: [9.4, -8],
    mason: [7, -10.4],
    smith: [9.4, -10.4],
  };
  /** Out of shot, in the yard behind the fence. */
  const park = (who, t) => [
    [t, ...bays[who], HERE],
    [t + 1, ...bays[who]],
  ];

  const BEHIND = 2.3; // how far back of its wagon an agent pushes
  const NOSE = 0.62; // how far short of a check a wagon is when the lamp comes on
  const MEND = 12.2; // where the wagon waits to be mended
  const [a1, a2, a3] = P.arches;
  const throughAll = (times) => times.map((when, i) => [when, P.arches[i] - NOSE, lane]);
  const appCart = drive([
    [0, 11, lane, RIGHT],
    [b.go, 11, lane],
    [b.first[0], a1 - NOSE, lane],
    [b.first[1], a2 - NOSE, lane],
    [b.red, a3 - 1.5, lane],
    [b.red + 0.45, a3 - 1.5, lane],
    [b.red + 1.3, MEND, lane, "back"],
    [b.again - 0.1, MEND, lane],
    ...throughAll(b.second),
    [b.second[4] + 0.55, 23.6, lane],
    [b.key3 + 1.3, 23.6, lane],
    [b.key3 + 3.3, street, lane],
    [b.end, street, lane],
  ]);
  const fixCart = drive([
    [0, 11, lane, RIGHT],
    [b.fixGo - 0.2, 11, lane],
    ...throughAll(b.third),
    [b.third[4] + 0.6, 23.6, lane],
  ]);
  const push = (cart, from, to) => {
    const marks = [];
    for (let t = from; t <= to; t += 0.1) marks.push([t, cart(t).x - BEHIND, lane, RIGHT]);
    return marks;
  };
  const LIMITS = [-14.05, 0.85, -11.5]; // the card with the limits Zach approves, propped on the desk
  const SENDER = -16.95; // where the agent stands that sends the notes
  const [DESK_SIDE, ZACH_SIDE] = [8.95, [5.95, 0.75]]; // at the bench, when the report is handed over
  const FRONT = [33.7, -10.3]; // where the app is looked at from
  const lookOver = (from, arrive) => [
    [from, 28.6, -10.1, RIGHT],
    [arrive - 0.35, FRONT[0] - 0.7, -10.1],
    [arrive, ...FRONT, AWAY + 0.3],
  ];
  // At the end they drive in one behind the other: a place in the queue, a place in the shed.
  const queue = {
    mason: [0, -2.9, -7.3],
    critic: [1, 2.9, -7.3],
    scout: [2, 0, -7.2],
    smith: [3, -2.9, -5.3],
    builder: [4, 2.9, -5.3],
    inspector: [5, 0, -5.1],
  };
  const home = (who) => {
    const [place, x, z] = queue[who];
    const points = [
      [-13.5, 0.7],
      [-0.7, 0.7],
      [0, -0.6],
      [0, -4],
      [x, z],
    ];
    const lengths = points.slice(1).map((p, i) => hypot(p[0] - points[i][0], p[1] - points[i][1]));
    let t = cut.end - 0.2 - (12.2 - 2.15 * place) / 4.9;
    return [[t, ...points[0], RIGHT], ...points.slice(1).map((p, i) => [(t += lengths[i] / 4.9), ...p])];
  };
  /** The queue starts before the cut, so it is only used after it. */
  const after = (marks, t) => {
    const pose = drive(marks);
    const steps = [];
    for (let at = t; at < b.end; at += 0.1) {
      const p = pose(at);
      steps.push([at, p.x, p.z, p.ry]);
    }
    return steps;
  };
  const routes = {
    builder: [
      lineUp("builder"),
      [[at("shelf") - 0.75, 0, 0.7, HERE], ...goIn(at("shelf") - 0.1, 0, 0.7)],
      toHook(cut.inHammer, "hammer"),
      goOut(cut.outHammer, at("shelf") + 4.75, [0, 1.5]),
      park("builder", cut.scout),
      [
        [cut.test, -19.0, -12.4, 0.75],
        [cut.test + 1, -19.0, -12.4],
      ],
      park("builder", cut.mark),
      toHook(cut.inTemplate, "template"),
      goOut(cut.outTemplate, cut.yard + 0.1, [0.6, 1.6]),
      [
        [cut.yard - 0.2, 11, -8.8, AWAY],
        [b.placed - 0.55, 11, -11.2],
        [b.placed + 0.15, 11, -11.2],
        [b.placed + 0.75, 11, -8.6, "back"],
      ],
      [
        [cut.checks, MEND + 0.25, -11.0, AWAY],
        [cut.launch, MEND + 0.25, -11.0],
      ],
      park("builder", cut.launch),
      // Nobody sends it: it hears the bell, and goes.
      [[cut.bell, 2.3, 1.7, RIGHT - 0.5], [at("wrong", 0.62), 2.3, 1.7], ...goIn(at("wrong", 0.76), 2.3, 1.7)],
      toHook(cut.inLantern, "lantern"),
      goOut(cut.outLantern, cut.cause + 0.1, [0.6, 1.4]),
      lookOver(cut.cause - 0.6, cut.cause + 0.9),
      toHook(cut.inWrench, "wrench"),
      goOut(cut.outWrench, cut.third + 0.1, [0.4, 0.9]),
      push(fixCart, cut.third - 0.1, cut.fitted),
      [
        [cut.fitted, ...FRONT, AWAY + 0.3],
        [cut.well, ...FRONT],
      ],
      park("builder", cut.well),
      [
        [cut.hand, 11.4, 0.75, PI],
        [cut.hand + 0.9, DESK_SIDE, 0.75],
        [cut.end, DESK_SIDE, 0.75],
      ],
      after(home("builder"), cut.end - 0.1),
    ],
    scout: [
      lineUp("scout"),
      [[cut.scout, 0.3, 1.0, HERE + 0.7], [b.clock, 0.3, 1.0], ...goIn(b.clock + 0.65, 0.3, 1.0)],
      toHook(cut.inGlass, "glass"),
      [
        ...goOut(cut.outGlass, cut.outGlass + 1.35, [-1.6, 0.15], [-4.4, 0.15]),
        [b.same[0] - 0.3, -7.9, 0.15],
        [b.same[0] + 0.25, -7.9, 0.15],
        [b.same[1], -7.0, 0.15, "back"],
        [b.same[1] + 0.25, -7.0, 0.15],
        [b.same[2], -5.1, 0.15, "back"],
        [cut.critic, -5.1, 0.15],
      ],
      park("scout", cut.critic),
      after(home("scout"), cut.end - 0.1),
    ],
    critic: [
      lineUp("critic"),
      park("critic", cut.scout),
      toHook(cut.critic - 0.1, "stick"),
      [
        ...goOut(cut.outStick, cut.outStick + 1.3, [2.4, 0.04], [4.4, 0.02]),
        [cut.outStick + 1.6, 5.25, 0.8, AWAY],
        [at("drop") - 0.45, 5.25, 0.8],
        [at("drop") - 0.2, 5.4, 0.85, 0.35],
        [at("drop") + 0.4, 7.3, 0.85, 0.35],
        [at("drop") + 0.65, 7.5, 0.8, AWAY],
        [cut.door1, 7.5, 0.8],
      ],
      park("critic", cut.door1),
      after(home("critic"), cut.end - 0.1),
    ],
    mason: [
      lineUp("mason"),
      park("mason", cut.scout),
      [
        [cut.yard, 8.4, -10.7, AWAY - 0.4],
        [b.panels[0] - 0.85, 8.4, -10.7],
        [b.panels[0] - 0.4, 10.1, -11.3],
        [b.panels[0] - 0.1, 10.1, -11.3, AWAY],
        [cut.checks, 10.1, -11.3],
      ],
      push(appCart, cut.checks - 0.1, cut.round),
      park("mason", cut.round),
      after(home("mason"), cut.end - 0.1),
    ],
    smith: [
      lineUp("smith"),
      park("smith", cut.scout),
      [
        [cut.send, -18.4, w.desk[1], RIGHT],
        [at("send", 0.5), -18.4, w.desk[1]],
        [at("send", 0.62), SENDER, w.desk[1]],
        [cut.stop + 0.6, SENDER, w.desk[1]],
      ],
      park("smith", cut.stop),
      [
        [cut.yard, 13.6, -10.7, AWAY + 0.4],
        [b.panels[0] - 0.4, 13.6, -10.7],
        [b.panels[0] + 0.05, 11.9, -11.3],
        [b.panels[0] + 0.35, 11.9, -11.3, AWAY],
        [cut.checks, 11.9, -11.3],
      ],
      park("smith", cut.checks),
      after(home("smith"), cut.end - 0.1),
    ],
    inspector: [
      lineUp("inspector"),
      park("inspector", cut.scout),
      [
        [cut.round - 0.1, 27.0, -10.1, RIGHT],
        [b.lamps[0] - 0.3, FRONT[0] - 0.7, -10.1],
        [b.lamps[0], ...FRONT, AWAY + 0.3],
        [b.lamps[3] + 0.15, ...FRONT],
        [b.lamps[3] + 0.4, FRONT[0] + 0.2, -10.2, 0],
        [cut.day2 + 0.2, 38.5, -10.2],
      ],
      [...lookOver(cut.day2 - 0.4, cut.day2 + 0.95), [cut.bell, ...FRONT]],
      park("inspector", cut.bell),
      lookOver(cut.well - 0.5, cut.well + 0.75),
      after(home("inspector"), cut.end - 0.1),
    ],
    zach: [
      [
        [0, 2.4, 1.5, HERE],
        [cut.key, 2.4, 1.5],
      ],
      // Clear of the trades' post, so that the key in the air hides none of them.
      [
        [cut.key, 1.6, 1.6, HERE],
        [cut.scout, 1.6, 1.6],
      ],
      [
        [cut.scout, 2.5, 1.7, HERE + 0.35],
        [cut.critic, 2.5, 1.7],
      ],
      [
        [cut.critic, 6.5, 6.4, AWAY],
        [at("drop", 0.4), 6.5, 6.4, AWAY],
        [at("choose", 0.02), 5.75, 0.8],
        [at("choose", 0.12), 5.75, 0.8, AWAY - 0.35],
        [cut.door1, 5.75, 0.8],
      ],
      [
        [cut.door1, -9.25, -0.75, AWAY],
        [b.key1 + 0.75, -9.25, -0.75],
        [b.key1 + 1.5, -8.8, 0.6, "back"],
      ],
      [
        [cut.mark, -8.95, -10.5, 0.25],
        [cut.send, -8.95, -10.5],
      ],
      [
        [cut.send, LIMITS[0] + 0.4, -13.05, HERE],
        [cut.stop, LIMITS[0] + 0.4, -13.05],
      ],
      [
        [cut.stop, -4.7, -10.9, PI - 0.5],
        [cut.door2, -4.7, -10.9],
      ],
      [
        [cut.door2, 15.75, -0.75, AWAY],
        [b.key2 + 0.75, 15.75, -0.75],
        [b.key2 + 1.5, 16.2, 0.6, "back"],
      ],
      [
        [cut.launch, 23.85, -11.1, 0],
        [b.key3 + 0.7, 23.85, -11.1],
        [b.key3 + 1.4, 22.9, -10.6, "back"],
        [cut.round, 22.9, -10.6],
      ],
      [
        [cut.round, -14, -8, HERE], // out of shot: the ops agent needs nobody
        [cut.hand, -14, -8],
      ],
      [
        [cut.hand, ...ZACH_SIDE, RIGHT],
        [cut.end, ...ZACH_SIDE],
      ],
      [
        [cut.end, 1.5, 1.9, HERE],
        [b.end, 1.5, 1.9],
      ],
    ],
    nell: [
      [
        [0, -35.2, 0.1, HERE],
        [b.slam - 0.1, -35.2, 0.1],
        [b.slam + 0.25, -35.75, 0.15, HERE + 0.6],
      ],
      [
        [cut.notices, 30.95, -11.35, HERE + 0.35],
        [b.end, 30.95, -11.35],
      ],
    ],
  };
  // A route may begin before its cut, so that whoever drives it is under way by then: it only counts from the cut on.
  const cuts = Object.values(cut);
  const fromCut = (marks) => ({ marks, from: cuts.find((when) => when >= marks[0][0] && when < marks[0][0] + 0.7) });
  const pose = Object.fromEntries(Object.entries(routes).map(([who, list]) => [who, drive(...list.map(fromCut))]));

  /* ---------- what gets carried ---------- */

  const hook = (tool) => [slots[tool], 1.12, P.shed.hooks];
  /** Over an agent's back, held up in both hands. */
  const held =
    (who, up = 1.15) =>
    (t) => {
      const p = pose[who](t);
      return [p.x, up, p.z];
    };
  const now = { cut: true };
  const reading = (t) => {
    const p = pose.scout(t);
    const up = track(t, [
      [cut.outGlass + 1.3, 1.15],
      [b.same[0] - 1.6, 0.95],
      [b.same[0], 1.6],
      [b.same[0] + 0.25, 1.6],
      [b.same[1], 0.85],
      [b.same[1] + 0.25, 0.85],
      [b.same[2], 1.6],
      [b.strips[0], 1.6],
      [b.strips[0] + 0.6, 1.0],
    ]);
    return [p.x, up, p.z - 0.55 * io(part(t, cut.outGlass + 1.0, cut.outGlass + 1.6))];
  };
  const panel =
    (dx, dy, dz, scale = 1) =>
    (t) => [appCart(t).x + 0.1 + dx, 0.48 + dy, lane + dz, scale];
  // The notes to go out lie in a pile at the sender's end of the desk.
  const PILE = [-15.45, 0.88, w.desk[1] + 0.05];
  const pileTop = (gone) => PILE[1] + (3 - gone) * 0.055;
  // At the bench: a card in the agent's hands, a card in Zach's, and where the post comes from.
  const HELD = [DESK_SIDE - 1.6, 1.3, 0.8];
  const GIVEN = [ZACH_SIDE[0] + 1.1, 1.3, 0.8];
  const POSTED = [12.6, 3.6, 2.2];
  const inHand = (t) => [pose.builder(t).x - 1.6, HELD[1], HELD[2]];
  const MENDING = [MEND + 0.25, 0.78, lane + 0.5];
  const carried = {
    hammer: carry([
      [0, hook("hammer")],
      [take.hammer, held("builder")],
      [cut.scout, hook("hammer"), now],
      [cut.test, held("builder"), now],
      [cut.mark, hook("hammer"), now],
      [cut.checks, held("builder"), now],
      [b.taps[0] - 0.55, MENDING],
      [b.taps[2] + 0.25, held("builder")],
      [cut.launch, hook("hammer"), now],
      [cut.end, held("mason"), now],
    ]),
    glass: carry([
      [0, hook("glass")],
      [take.glass, held("scout")],
      [cut.outGlass + 0.9, reading, now],
      [cut.critic, hook("glass"), now],
      [cut.end, held("scout"), now],
    ]),
    stick: carry([
      [0, hook("stick")],
      [take.stick, held("critic")],
      [cut.outStick + 1.45, [5.25, 0.81, -0.85]],
      [at("drop") - 0.3, [7.5, 0.81, -0.85], { over: 0.85, lift: 0.2 }],
      [cut.door1, hook("stick"), now],
      [cut.end, held("critic"), now],
    ]),
    template: carry([
      [0, hook("template")],
      [take.template, held("builder")],
      [b.placed - 0.45, [11.1, 0.48, lane], { over: 0.45 }],
      [b.placed + 0.5, hook("template"), now],
    ]),
    lantern: carry([
      [0, hook("lantern")],
      [take.lantern, held("builder")],
      [cut.inWrench, hook("lantern"), now],
      [cut.end, held("builder"), now],
    ]),
    wrench: carry([
      [0, hook("wrench")],
      [take.wrench, held("builder")],
      [b.fitted - 0.3, [32.95, 0.95, lane + 1.0]],
      [cut.well, hook("wrench"), now],
      [cut.end, held("smith"), now],
    ]),
    jobs: carry([
      [0, held("mason", 1.5)],
      [b.panels[0] - 0.4, panel(0, 1.1, 0.1)],
    ]),
    next: carry([
      [0, held("smith", 1.35)],
      [b.panels[1] - 0.4, panel(0, 0.67, 0.1)],
    ]),
    fix: carry([
      [0, (t) => [fixCart(t).x + 0.1, 0.8, lane]],
      [cut.fitted, [32.75, 1.35, lane + 1.1], now],
      [b.fitted - 0.3, panel(0, 0.67, 0.2, 0.6), { over: 0.3 }],
    ]),
    slip: carry([
      [0, panel(0, 1.1, 0.16)],
      [b.slip, panel(-0.1, 2.15, 0.6, 1.7), { over: 0.6 }],
    ]),
    // The top one of the pile, up and off, four times.
    note: (t) => [
      PILE[0],
      track(t, [
        [b.sends[0] - 0.3, pileTop(0)],
        ...b.sends.flatMap((when, i) => [
          [when - 0.24, pileTop(i)],
          [when, pileTop(i) + 0.4],
          [when + 0.02, pileTop(i) + 0.4],
        ]),
      ]),
      PILE[2],
    ],
    report: carry([
      [0, inHand],
      [b.report, GIVEN, { over: 0.45 }],
      [at("mail") - 0.05, [8.75, 1.17, -1.2], { over: 0.6, lift: 0.5 }],
    ]),
    question: carry([
      [0, POSTED],
      [b.letters[0] - 0.7, HELD, { over: 0.7, lift: 0.15 }],
      [b.answered + 0.35, POSTED, { over: 0.7, lift: 0.15 }],
    ]),
    refund: carry([
      [0, POSTED],
      [b.letters[1] - 0.7, HELD, { over: 0.7, lift: 0.15 }],
      [b.refund, GIVEN, { over: 0.45 }],
    ]),
  };
  /** Who has hold of what, and when: `sharp` where the camera cuts to them already holding it. */
  const hands = {
    builder: [
      ["hammer", take.hammer, cut.scout, false, 0.06],
      ["hammer", cut.test, cut.mark, true],
      ["template", take.template, b.placed, false, 0.42],
      ["hammer", cut.checks, cut.launch, true],
      ["lantern", take.lantern, cut.inWrench],
      ["wrench", take.wrench, cut.well],
      ["report", cut.hand, b.report + 0.1, true, 0.12, 0.42],
      ["question", b.letters[0], b.answered + 0.35, false, 0.12, 0.42],
      ["refund", b.letters[1], b.refund + 0.1, false, 0.12, 0.42],
      ["lantern", cut.end, b.end, true],
    ],
    scout: [
      ["glass", take.glass, cut.critic],
      ["glass", cut.end, b.end, true],
    ],
    critic: [
      ["stick", take.stick, cut.outStick + 1.9],
      ["stick", at("drop") - 0.3, at("drop") + 0.6],
      ["stick", cut.end, b.end, true],
    ],
    mason: [
      ["jobs", cut.yard, b.panels[0] - 0.3, true, 0.5],
      ["hammer", cut.end, b.end, true],
    ],
    smith: [
      ["note", b.sends[0] - 0.24, b.sends[3], false, 0.24],
      ["next", cut.yard, b.panels[1] - 0.3, true, 0.5],
      ["wrench", cut.end, b.end, true],
    ],
    inspector: [],
  };

  /* ---------- people ---------- */

  const place = (o, [x, y, z, scale = 1]) => {
    o.position.set(x, y, z);
    o.scale.setScalar(max(0.001, scale));
  };
  const goodColour = new THREE.Color(C.good);
  const badColour = new THREE.Color(C.bad);
  const warm = new THREE.Color("#ffb43c");
  const dark = new THREE.Color("#000000");
  const paint = {
    good: [C.good, goodColour],
    bad: [C.bad, badColour],
    warm: ["#ffd27a", warm],
    off: ["#4a4640", dark],
  };
  const lamp = (ball, state, strength = 1.6) => {
    ball.material.color.set(paint[state][0]);
    ball.material.emissive.copy(paint[state][1]);
    ball.material.emissiveIntensity = strength;
  };
  /** The state of a lamp from marks `[time, state]`. */
  const since = (t, marks) => marks.findLast(([when]) => when <= t)?.[1] ?? "off";

  const keyHand = w.zach.hands.find((hand) => hand.position.x > 0);
  const freeHand = w.zach.hands.find((hand) => hand.position.x < 0);
  const rest = freeHand.position.clone();
  const [turnQ, layQ, yawQ, heldQ] = [0, 1, 2, 3].map(() => new THREE.Quaternion());
  const [X, Y] = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0)];
  const spot = new THREE.Vector3();
  const KEY = { held: 0.55, lock: 0.75 };

  function person(who, t) {
    const o = w[who];
    const p = pose[who](t);
    const moving = clamp(p.speed * 1.5);
    o.position.set(p.x, 0.1 * abs(sin(t * 9)) * moving, p.z);
    o.rotation.set(0, p.ry + PI / 2, 0.05 * sin(t * 9) * moving);
    o.head.rotation.set(0.03 * sin(t * 1.3 + p.x), 0.12 * sin(t * 0.8 + p.z), 0.03 * sin(t * 1.7));
    return p;
  }
  /** Puts a person's hand on a point of the world, `firm` of the way. */
  const handTo = (o, hand, home, point, firm) => {
    o.updateMatrixWorld(true);
    hand.position.copy(home);
    if (firm > 0) hand.position.lerp(o.worldToLocal(spot.set(...point)), firm);
  };

  function people(t) {
    person("nell", t);
    // Reaching after the slip; jumping when the big box lands; pointing the trouble out later on.
    w.nell.position.y += 0.35 * pulse(t - b.tear - 0.1, 0.45) + 0.3 * pulse(t - b.slam, 0.4);
    w.nell.head.rotation.y += track(t, [
      [b.tear, -0.5],
      [b.tear + 0.4, 0.7],
      [cut.big, 0.7],
      [b.slam, 0.5],
      [cut.round, 0.5],
      [b.stuck, 0],
      [b.stuck + 0.4, 1.1],
      [cut.well, 1.1],
      [b.greens[3], 0],
    ]);
    w.nell.head.rotation.x -=
      0.3 *
      track(t, [
        [b.slam, 0],
        [b.slam + 0.3, 1],
        [cut.notices, 1],
      ]);
    w.nell.hands.forEach((hand, i) => {
      const side = i ? 1 : -1;
      hand.position.set(hand.position.x < 0 ? -0.6 : 0.6, 0.72, 0.16);
      const wave =
        pulse(t - b.tear, 0.7) +
        clamp(part(t, b.greens[3], b.greens[3] + 0.25) - part(t, cut.end - 0.3, cut.end)) *
          (0.8 + 0.2 * sin(t * 14 + side));
      hand.position.y += 0.75 * wave;
    });

    person("zach", t);
    // He reads what he is handed.
    w.zach.head.rotation.x +=
      0.22 *
      track(t, [
        [b.report + 0.2, 0],
        [b.report + 0.5, 1],
        [at("mail") - 0.6, 1],
        [at("mail") - 0.3, 0],
        [b.refund + 0.3, 0],
        [b.refund + 0.6, 1],
        [cut.end - 0.05, 1],
        [cut.end, 0],
      ]);
    w.zach.head.rotation.y += track(t, [
      [at("pick"), 0.5],
      [at("pick", 0.55), 0.5],
      [at("pick", 0.7), -0.7],
      [cut.critic, -0.7],
      [cut.critic + 0.1, 0],
      [at("send", 0.6), 0],
      [at("send", 0.68), -0.8], // round to the agent that sends the notes
      [cut.stop, -0.8],
      [cut.stop + 0.1, 0],
    ]);
    // The key: at his side, up in the air, or in one of the three locks.
    const lift = track(t, [
      [b.raise - 0.4, 0],
      [b.raise, 1, out],
      [cut.scout - 0.1, 1],
      [cut.scout, 0],
      [at("most", 0.62), 0],
      [at("most", 0.75), 1, out],
    ]);
    w.zach.updateMatrixWorld(true);
    const side = w.zach.localToWorld(
      new THREE.Vector3(0.78, 0.42 + 1.15 * lift + 0.05 * ring(t - b.raise, 14, 3), 0.28),
    );
    heldQ.setFromAxisAngle(Y, w.zach.rotation.y);
    const i = [b.key1, b.key2, b.key3].findIndex((when) => t > when - 0.95 && t < when + 1.6);
    const lock =
      i < 0
        ? 0
        : io(
            part(
              t,
              [b.key1, b.key2, b.key3][i] - 0.85,
              [b.key1, b.key2, b.key3][i] - 0.4,
            ),
          ) - io(part(t, [b.key1, b.key2, b.key3][i] + 0.6, [b.key1, b.key2, b.key3][i] + 1.0));
    w.key.position.copy(side);
    w.key.quaternion.copy(heldQ);
    w.key.scale.setScalar(mix(KEY.held, KEY.lock, lock));
    if (lock > 0) {
      const when = [b.key1, b.key2, b.key3][i];
      const gate = w.gates[i];
      const outward = i === 2 ? [-1, 0] : [0, 1];
      // Up in front of the lock, then in; after the turn, straight out again.
      const away =
        0.575 * KEY.lock +
        0.01 +
        0.4 * (1 - io(part(t, when - 0.4, when - 0.12)) + io(part(t, when + 0.36, when + 0.6)));
      const inLock = gate.keyhole.clone().add(new THREE.Vector3(outward[0] * away, 0, outward[1] * away));
      w.key.position.lerp(inLock, lock);
      // Round him, not through him: at the third gate he stands between the two.
      if (i === 2) w.key.position.add(new THREE.Vector3(0.2, 0.45, 0).multiplyScalar(sin(PI * lock)));
      const turn = (PI / 2) * (io(part(t, when, when + 0.28)) - io(part(t, when + 0.6, when + 0.8)));
      yawQ.setFromAxisAngle(Y, gate.turn);
      layQ.setFromAxisAngle(X, PI / 2);
      turnQ.setFromAxisAngle(Y, turn);
      w.key.quaternion.slerp(yawQ.multiply(layQ).multiply(turnQ), lock);
    }
    keyHand.visible = false;
    // His free hand: on Nell's card, on the pass mark, on the stamp, on what the agent hands him.
    const card = part(t, b.yes - 0.35, b.yes) - part(t, b.yes + 0.45, b.yes + 0.8);
    const sign = (t > cut.mark - 0.001 ? 1 : 0) - part(t, b.mark + 0.25, b.mark + 0.55);
    const stamping = part(t, b.limits - 0.95, b.limits - 0.65) - part(t, b.limits + 0.75, b.limits + 1.05);
    const taking = (from, to) => part(t, from - 0.3, from) - part(t, to, to + 0.3);
    const [report, refund] = [taking(b.report, at("mail") - 0.65), t < cut.end ? taking(b.refund, b.end) : 0];
    const edge = ([x, y, z]) => [x - 0.5, y - 0.2, z + 0.02];
    const [point, firm] =
      card > 0
        ? [[5.74, 1.0, -1.05], card]
        : sign > 0
          ? [[w.mark.position.x - 0.12, w.mark.position.y - 0.265, w.mark.position.z + 0.04], sign]
          : stamping > 0
            ? [w.stamp.localToWorld(new THREE.Vector3(0, 0.46, 0)).toArray(), stamping]
            : report > 0
              ? [edge(carried.report(max(t, b.report))), report]
              : [edge(carried.refund(max(t, b.refund))), refund];
    handTo(w.zach, freeHand, rest, point, io(clamp(firm)));
  }

  function agents(t) {
    for (const [who, o] of Object.entries(w.agents)) {
      const p = pose[who](t);
      const moving = clamp(p.speed);
      o.position.set(p.x, 0, p.z);
      o.rotation.y = p.ry;
      o.body.position.y = 0.012 * sin(t * 7 + p.x) * (1 - moving) + moving * 0.03 * abs(sin(t * 17));
      o.head.rotation.set(0, 0.1 * sin(t * 0.9 + p.z), 0.05 * sin(t * 1.3 + p.x));
      for (const wheel of o.wheels) wheel.rotation.z = -p.run / 0.21;
      const hold = hands[who].find(
        ([, from, to, sharp]) => t >= from - (sharp ? 0 : 0.35) && t < to + (cuts.includes(to) ? 0 : 0.35),
      );
      if (!hold) {
        reach(o, null, 0);
        continue;
      }
      const [thing, from, to, sharp, wide = 0.12, edge = 0] = hold;
      const [x, y, z] = carried[thing](t);
      const points = [-1, 1].map((side) => [
        x + edge + side * wide * sin(p.ry),
        y + 0.12,
        z + side * (thing === "note" ? wide : min(wide, 0.12)) * cos(p.ry),
      ]);
      reach(o, points, grip(sharp ? max(t, from) : t, from, cuts.includes(to) ? b.end + 9 : to));
    }
    lamp(
      w.agents.inspector.body.children.at(-1),
      t > cut.round && t < cut.end ? "warm" : "off",
      1.2 + 0.8 * sin(t * 6),
    );
  }

  /* ---------- tools and doors ---------- */

  function tools(t) {
    for (const name of Object.keys(slots)) {
      const o = w.tools[name];
      place(o, carried[name](t));
      const swing = t > cut.critic || name !== "hammer" ? 0.05 * ring(t - take[name] - 0.05, 14, 4) : 0;
      o.rotation.set(0, 0, swing);
    }
    // Three taps with the hammer, its head end on to the app.
    const ready = io(part(t, b.taps[0] - 0.55, b.taps[0] - 0.15)) - io(part(t, b.taps[2] + 0.25, b.taps[2] + 0.6));
    if (t > cut.checks && t < cut.launch) {
      const back = b.taps.reduce((least, when) => min(least, abs(t - when) / 0.14), 1);
      w.tools.hammer.rotation.set(0.5 * ready * io(clamp(back)), (PI / 2) * ready, 0);
    }
    if (t > b.fitted - 0.3 && t < cut.well)
      w.tools.wrench.rotation.z = 0.35 * sin((t - b.fitted) * 13) * part(t, b.fitted, b.fitted + 0.1);
    w.tools.stick.lamps.forEach((ball, i) => {
      const first = t < at("drop") - 0.3 && t > b.score[i];
      const second = t > b.fail && t < b.drop + 0.8 && i === 0;
      lamp(ball, first ? "good" : second ? "bad" : "off");
    });
    const lit = t > take.lantern - 0.1 && t < cut.inWrench ? 1 : t > cut.end ? 0.8 : 0;
    w.tools.lantern.light.intensity = 9 * lit * (1 + 0.06 * sin(t * 23));
    w.tools.lantern.glow.emissiveIntensity = 0.15 + 2.2 * lit;

    const open = b.shed.reduce(
      (most, [from, to]) => max(most, io(part(t, from, from + 0.55)) - io(part(t, to - 0.6, to))),
      0,
    );
    w.shedDoor[0].rotation.y = -2.85 * open;
    w.shedDoor[1].rotation.y = 2.85 * open;
    [b.key1, b.key2, b.key3].forEach((when, i) => {
      const gate = w.gates[i];
      gate.leaf.rotation.y = gate.turn + 1.75 * io(part(t, when + 0.42, when + 1.2)) * (t < cut.end ? 1 : 0);
    });
  }

  /* ---------- Nell's slips, the notices, the ideas ---------- */

  const PIN = [-7.1, 2.22, -1.215];
  function paper(t) {
    w.slips.forEach((slip, i) => {
      const sway = 0.12 * sin(t * 2.1 + i * 1.7) + 0.1 * sin(t * 3.3 + i);
      place(slip, slip.home);
      slip.rotation.set(sway * (t < cut.notices ? 1 : 0), 0, 0.02 * sin(t * 2 + i));
      if (i !== 3 || t < b.tear) return;
      slip.peg.visible = false;
      if (t < cut.notices) {
        const k = part(t, b.tear, b.tear + 1.5);
        const p = leap(k, slip.home, [-27, 5.5, 3.5], 0.6);
        p[2] += 1.6 * sin(k * PI);
        place(slip, p);
        slip.rotation.set(1.2 * sin(k * 5) * min(1, k * 4), 0.7 * sin(k * 6), 1.4 * k);
        slip.visible = k < 1;
        return;
      }
      slip.visible = true;
      const k = part(t, cut.notices, b.pinned);
      const p = track(
        t,
        [
          [cut.notices, [-13.5, 5.4, 4.2]],
          [mix(cut.notices, b.pinned, 0.45), [-9.6, 4.5, 2.4]],
          [mix(cut.notices, b.pinned, 0.8), [-7.4, 2.9, 0.4]],
          [b.pinned, PIN, fall],
        ],
        (x) => x,
      );
      const loose = 1 - io(part(k, 0.6, 0.95));
      place(slip, p);
      slip.rotation.set(
        0.7 * sin(k * 12) * loose,
        0.6 * sin(k * 9) * loose,
        0.5 * sin(k * 10) * loose + 0.12 * ring(t - b.pinned, 20, 5),
      );
      const found = pulse(t - b.same[1], 0.6);
      slip.scale.setScalar(1 + 0.08 * found);
      slip.position.z += 0.06 * found;
    });
    w.notes.forEach(({ same, pin, turn, note }, i) => {
      if (!note) return void (pin.visible = t > b.pinned);
      const found = same === 1 ? b.same[0] : same === 2 ? b.same[2] : Infinity;
      note.children[0].visible = t < found;
      note.children[1].visible = t >= found;
      note.scale.setScalar(1 + 0.06 * pulse(t - found, 0.6));
      note.rotation.z = turn + 0.012 * sin(t * 1.4 + i * 2);
    });
    const box = part(t, b.slam - 0.42, b.slam);
    w.bigBox.visible = t > b.slam - 0.42 && t < cut.notices;
    place(w.bigBox, [P.big[0], mix(11, 0, box * box) + 0.14 * abs(ring(t - b.slam, 16, 7)), P.big[1]]);
  }

  const STRIP = 0.6;
  function ideas(t) {
    const { nell, soot } = w.ideas;
    nell.visible = t > cut.scout && t < cut.door1;
    place(nell, t < cut.critic ? [-7.35, 0.37, -1.12, STRIP] : [6.3, 0.81, -1.2, STRIP]);
    nell.rotation.set(-0.06, 0, 0);
    w.findings.forEach((strip, i) => {
      const k = part(t, b.strips[i], b.strips[i] + 0.55);
      nell.strips[i].visible = k >= 1;
      strip.visible = k > 0 && k < 1;
      const lens = carried.glass(t);
      place(
        strip,
        leap(
          io(k),
          [lens[0], lens[1] + 1.0, lens[2] - 0.2],
          [-7.35 - 0.32 * STRIP, 0.37 + (0.53 - i * 0.185) * STRIP, -1.12 + 0.1],
          0.35,
        ).concat(mix(0.3, STRIP, k)),
      );
    });
    nell.yes.visible = t > b.yes;
    nell.yes.scale.setScalar(1 + 0.6 * (1 - out(part(t, b.yes, b.yes + 0.18))));
    soot.visible = t > cut.critic && t < cut.door1;
    soot.strips.forEach((strip, i) => (strip.visible = i === 0));
    soot.stamp.visible = t > b.fail + 0.5;
    soot.stamp.scale.setScalar(1 + 0.6 * (1 - out(part(t, b.fail + 0.5, b.fail + 0.68))));
    // Up off the table, over the crate's edge, and in among the others.
    const [hop, sink] = [part(t, b.drop, b.drop + 0.5), part(t, b.drop + 0.5, b.drop + 0.8)];
    place(
      soot,
      sink > 0
        ? [10.13, mix(2.3, 0.84, sink * sink), -1.05, STRIP]
        : leap(io(hop), [8.7, 0.81, -1.2], [10.13, 2.3, -1.05], 0.5).concat(STRIP),
    );
    soot.rotation.set(-0.06 * (1 - hop), 0, (-PI / 2) * io(part(hop, 0.25, 1)));
    w.trades.forEach((sign, i) => {
      const lit = i === 1 && t > b.trade && t < cut.end;
      sign.children[1].visible = lit;
      sign.children[0].visible = !lit;
      lamp(sign.lamp, lit ? "good" : "off");
      sign.scale.setScalar(1 + (i === 1 ? 0.06 * pulse(t - b.trade, 0.5) : 0));
    });
  }

  /* ---------- the small test ---------- */

  const flat = -PI / 2;
  const LEAN = 0.5; // how far the limits card leans back from upright towards lying flat, as its stamp does
  function test(t) {
    w.letters.forEach((letter, i) => {
      const land = part(t, b.notes[i], b.notes[i] + 0.6);
      const sent = b.sends[3 - i]; // the last to land is the first to go
      const go = part(t, sent, sent + 0.85);
      letter.visible = land > 0 && t < cut.door2;
      const onDesk = [PILE[0], pileTop(3 - i), PILE[2]];
      const lifted = t > sent - 0.24 ? carried.note(min(t, sent)) : onDesk;
      const shop = [w.shops[i][0], 0.05, w.shops[i][2] + 1.35];
      place(
        letter,
        go > 0
          ? leap(io(go), lifted, shop, 2.6)
          : land < 1
            ? leap(io(land), [-17.6, 1.9, -13.7], onDesk, 0.9).concat(mix(0.15, 1, land))
            : lifted,
      );
      letter.rotation.set(flat + (go > 0 ? 0.5 * sin(go * PI) : 0.4 * sin(land * PI)), 0, 0);
    });
    // One card says who gets a note, how many go and what they say. Zach stamps it once.
    w.limits.visible = t > cut.send && t < cut.door2;
    place(w.limits, LIMITS);
    w.limits.seal.visible = t > b.limits;
    const face = w.limits.sealAt;
    const [toCard, home] = [io(part(t, b.limits - 0.6, b.limits - 0.22)), io(part(t, b.limits + 0.2, b.limits + 0.7))];
    const down = io(clamp(abs(t - b.limits - 0.03) / 0.2));
    const near = toCard * (1 - home);
    const above = [
      LIMITS[0] + face[0],
      LIMITS[1] + face[1] + (0.02 + 0.3 * down) * cos(LEAN),
      LIMITS[2] + face[2] + (0.02 + 0.3 * down) * sin(LEAN),
    ];
    const STAMP = [-14.93, 0.855, w.desk[1] - 0.2]; // where it stands, beside the card
    place(w.stamp, leap(near, STAMP, above, 0.45));
    w.stamp.rotation.x = LEAN * near;

    const set = io(part(t, b.mark - 0.55, b.mark));
    const post = [w.pile[0] - 0.4, 1.12, w.pile[1] + 0.27];
    w.mark.visible = t > cut.mark;
    place(w.mark, leap(set, [post[0] - 0.75, 1.05, post[2] + 0.75], post, 0.25));
    w.mark.rotation.z = 0.05 * ring(t - b.mark, 22, 6);
    const times = [...b.few, ...b.more];
    w.replies.forEach((reply, i) => {
      const k = i < times.length ? part(t, times[i] - 0.75, times[i]) : 0;
      reply.visible = k > 0 && t < cut.end;
      const from = w.shops[1 + ((i * 2) % 3)]; // not the far left one: its way in is behind the post
      place(
        reply,
        leap(
          k,
          [from[0], 0.6, from[2] + 1.4],
          [w.pile[0] + 0.45 + 0.05 * sin(i * 5), 0.165 + i * 0.126, w.pile[1] - 0.12],
          2.6,
        ),
      );
      reply.scale.z = 2.4;
    });
  }

  /* ---------- the scout's clock, and the post at the bench ---------- */

  function desk(t) {
    // The hand creeps to its mark, and there the scout goes. It has moved on by the next time the yard is seen.
    w.clock.hand.rotation.z = -track(
      t,
      [
        [cut.scout, -1.0],
        [b.clock - 0.25, -0.1],
        [b.clock, 0],
        [cut.inGlass, 0.15],
      ],
      (x) => x,
    );
    w.clock.scale.setScalar(1 + 0.08 * pulse(t - b.clock, 0.5));
    lamp(w.clock.lamp, t > b.clock && t < cut.critic ? "good" : "off");
    const shown = t > cut.hand - 0.02 && t < cut.end;
    for (const name of ["report", "question", "refund"]) {
      const card = w[name];
      const spot = carried[name](t);
      place(card, spot);
      card.visible = shown && spot[0] < POSTED[0];
      card.rotation.set(-0.08, 0, 0);
    }
    w.question.tick.visible = t > b.answered;
    w.question.tick.scale.setScalar(1 + 0.6 * (1 - out(part(t, b.answered, b.answered + 0.2))));
  }

  /* ---------- the app, its wagon and the five checks ---------- */

  function works(t) {
    for (const [cart, wagon] of [
      [appCart, w.appCart],
      [fixCart, w.fixCart],
    ]) {
      const p = cart(t);
      wagon.position.set(p.x, 0, p.z);
      wagon.wheels.forEach((wheel) => (wheel.rotation.z = -p.run / 0.21));
    }
    w.appCart.visible = t > cut.yard && (t < cut.third || t > cut.fitted);
    w.fixCart.visible = t > cut.third && t < cut.fitted;
    w.fix.visible = t > cut.third && t < cut.end;
    w.live.visible = t > b.live;
    w.live.scale.setScalar(1 + 0.6 * (1 - out(part(t, b.live, b.live + 0.2))));
    w.app.visible = t > b.placed + 0.5;
    const bump = 0.02 * ring(t - b.red, 26, 5);
    place(w.app, panel(0, bump, 0)(t));
    place(w.jobs, carried.jobs(t));
    place(w.next, carried.next(t));
    place(w.fix, carried.fix(t));
    // Once fitted, the slip becomes part of the app.
    w.fix.scale.setScalar(max(0.001, 1 - io(part(t, b.fitted + 0.3, b.fitted + 0.65))));
    w.jobs.visible = w.next.visible = t > cut.yard;
    const jammed = t > b.stuck && t < b.fitted;
    // The next job goes while the list is stuck, and comes back with the fix.
    const lost = part(t, b.stuck, b.stuck + 0.3) - part(t, b.fitted + 0.65, b.fitted + 0.95);
    w.next.visible &&= lost < 1;
    w.next.scale.setScalar(max(0.001, 1 - io(lost)));
    w.jobs.children[0].visible = !jammed;
    w.jobs.children[1].visible = jammed;
    w.jobs.rotation.z = jammed ? 0.012 * sin(t * 31) * (1 - part(t, b.stuck + 0.4, b.stuck + 1.2)) : 0;
    place(w.badJob, carried.slip(t));
    w.badJob.visible = t > b.slip && t < cut.inWrench;
    w.badJob.rotation.z = 0.06 * sin((t - b.slip) * 3) * part(t, b.slip + 0.4, b.slip + 0.8);
    w.arches.forEach(({ lamp: ball }, i) => {
      const marks = [
        [b.first[i] ?? Infinity, "good"],
        [i === 2 ? b.red : Infinity, "bad"],
        [b.again - 0.2, "off"],
        [b.second[i], "good"],
        [cut.third - 0.1, "off"],
        [b.third[i], "good"],
      ];
      const state = since(t, marks);
      const fresh = marks.reduce((m, [when]) => m + pulse(t - when, 0.4), 0);
      lamp(ball, state, 1.5 + (state === "bad" ? 0.7 * sin((t - b.red) * 14) : fresh * 1.5));
    });
    w.status.forEach((ball, i) => {
      const state = since(t, [
        [b.lamps[i], "good"],
        [cut.day2, "off"],
        [i === 0 ? b.alarm : Infinity, "bad"],
        [cut.fitted, "off"],
        [b.greens[i], "good"],
      ]);
      lamp(ball, state, 1.6 + (state === "bad" ? 0.7 * sin((t - b.alarm) * 12) : 0));
    });
    // The news runs from the street along the bulbs to the bell on Zach's post.
    const reached = part(t, b.alarm + 0.1, b.bell) * w.bulbs.length;
    const over = t > cut.third;
    w.bulbs.forEach((bulb, i) => {
      const hot = !over && t > b.alarm && i < reached;
      const calm = t > cut.end || (t > at("who") && t < at("key", 1));
      lamp(bulb, hot ? "bad" : calm ? "warm" : "off", hot ? 1.3 + 0.8 * sin(t * 10 - i * 0.5) : 1.1);
    });
    w.bell.children[0].rotation.z = 0.7 * (t > b.bell ? sin((t - b.bell) * 15) * exp(-(t - b.bell) * 0.9) : 0);
    for (const puff of w.puffs) {
      const k = (t * 0.17 + puff.phase) % 1;
      puff.position.set(puff.base.x + 0.9 * k * k + 0.1 * sin(k * 9), puff.base.y + 2.6 * k, puff.base.z);
      puff.scale.setScalar(0.35 + 1.0 * k);
      puff.material.opacity = 0.7 * min(1, k * 8) * (1 - k) ** 1.2;
    }
  }

  /* ---------- camera and daylight ---------- */

  // Each shot is its own path: [time, from x, y, z, at x, y, z, lens, blur].
  const shots = [
    [
      [0, -33.0, 2.6, 8.2, -37.2, 1.7, -0.3, 34, 20],
      [b.tear, -33.6, 2.4, 7.2, -36.9, 1.7, -0.3, 34, 20],
      [cut.big, -32.6, 2.5, 7.8, -35.8, 2.1, 0, 35, 18],
    ],
    [
      [cut.big, -37.6, 1.9, 9.6, -33.6, 2.0, -0.6, 38, 18],
      [b.slam, -37.6, 1.8, 9.4, -33.4, 2.1, -0.6, 38, 18],
      [cut.notices, -38.2, 1.5, 9.4, -33.3, 2.3, -0.6, 38, 18],
    ],
    [
      [cut.notices, -9.0, 3.4, 9.5, -8.6, 3.0, -1, 36, 16],
      [b.pinned, -5.2, 3.0, 9.6, -5.6, 2.2, -1.5, 36, 14],
      [cut.who, 0, 3.4, 13.0, -0.2, 2.6, -3, 36, 12],
    ],
    [
      [cut.who, 3.6, 2.3, 9.0, 1.9, 1.5, 0.8, 35, 16],
      [at("who", 0.35), 2.8, 2.6, 9.6, 0.6, 1.4, 0.4, 36, 14],
      [at("shelf") - 0.3, 0.4, 3.6, 13.4, -2.2, 1.6, -0.6, 37, 12],
      [cut.inHammer, 0.6, 3.0, 9.2, 0, 1.6, -2.4, 36, 12],
    ],
    [
      [cut.inHammer, 3.3, 2.5, -3.7, -1.2, 1.4, -8.0, 44, 12],
      [cut.outHammer, 2.8, 2.3, -3.8, -1.7, 1.4, -7.4, 42, 12],
    ],
    [
      [cut.outHammer, -2.4, 1.9, 6.4, 0.2, 1.5, -2.2, 37, 14],
      [cut.key, -1.8, 2.3, 7.8, 1.0, 1.5, 0, 37, 14],
    ],
    [
      [cut.key, 8.6, 9.5, 31, 8.2, 2.3, -3, 38, 6],
      [at("key", 0.35), 6.6, 9, 27, 5.6, 1.6, -2, 37, 7],
      [b.raise + 0.2, 3.4, 2.5, 8.0, 2.4, 1.8, 0.6, 35, 16],
      [cut.scout, 3.2, 2.4, 7.4, 2.4, 1.8, 0.6, 34, 16],
    ],
    [
      [cut.scout, 0.6, 2.6, 8.8, 2.6, 1.7, 0.6, 36, 14],
      [at("pick", 0.7), 1.0, 2.6, 9.4, 2.0, 1.6, 0.2, 36, 14],
      [cut.inGlass, 1.4, 2.8, 9.8, 0.8, 1.5, -1.5, 36, 13],
    ],
    [
      [cut.inGlass, 2.6, 2.3, -3.8, -1.5, 1.6, -8.2, 42, 12],
      [cut.outGlass, 2.2, 2.2, -4.0, -1.4, 1.6, -7.4, 42, 12],
    ],
    [
      [cut.outGlass, -2.0, 2.4, 8.6, -1.2, 1.5, -2.0, 38, 14],
      [cut.outGlass + 1.5, -5.6, 2.6, 7.4, -5.0, 1.7, -1, 36, 15],
      [b.same[0], -7.2, 2.7, 6.2, -7.0, 1.8, -1, 36, 16],
      [b.same[2], -6.6, 2.7, 6.2, -6.3, 1.7, -1, 37, 16],
      [b.strips[0] + 0.4, -7.2, 2.4, 5.2, -6.7, 1.4, -1, 36, 17],
      [cut.critic, -7.3, 2.2, 4.6, -6.9, 1.2, -1, 35, 18],
    ],
    [
      [cut.critic, -2.9, 2.2, -3.9, -0.4, 1.6, -8.2, 42, 12],
      [cut.outStick, -2.6, 2.2, -4.0, -0.2, 1.6, -7.0, 42, 12],
    ],
    [
      [cut.outStick, -2.6, 2.1, 6.6, 0.5, 1.5, -2.0, 38, 14],
      [cut.table, -2.0, 2.1, 6.2, 1.9, 1.4, -0.4, 37, 14],
    ],
    [
      [cut.table, 9.5, 2.5, 4.9, 6.8, 1.35, -0.9, 34, 16],
      [b.score[3], 9.3, 2.4, 4.7, 6.8, 1.35, -0.9, 34, 17],
      [at("drop"), 9.4, 2.5, 5.6, 7.9, 1.4, -1, 36, 16],
      [b.drop + 0.9, 9.4, 2.5, 5.4, 8.6, 1.3, -1, 36, 16],
      [at("choose", 0.12), 8.9, 2.3, 4.9, 6.7, 1.4, -0.7, 35, 17],
      [cut.door1, 8.7, 2.2, 4.5, 6.6, 1.4, -0.7, 34, 17],
    ],
    [
      [cut.door1, -13.0, 2.1, 1.2, -10.4, 1.3, -2.3, 38, 16],
      [b.key1 + 0.3, -13.1, 2.0, 0.9, -10.4, 1.3, -2.4, 37, 16],
      [cut.test, -11.8, 2.8, 6.0, -10.0, 1.5, -4.2, 38, 13],
    ],
    [
      [cut.test, -12.6, 4.0, -4.4, -13.6, 1.2, -13.2, 42, 11],
      [b.notes[0], -14.8, 3.0, -6.8, -16.2, 1.4, -12.8, 38, 13],
      [cut.mark, -14.6, 2.7, -7.0, -15.8, 1.3, -12.6, 37, 14],
    ],
    [
      [cut.mark, -6.6, 2.0, -5.9, -7.4, 1.2, -11.2, 36, 16],
      [cut.send, -6.6, 1.9, -6.6, -7.2, 1.1, -11.2, 35, 16],
    ],
    [
      [cut.send, -13.6, 2.9, -7.6, -14.0, 1.3, -12.0, 35, 16],
      [b.limits + 0.3, -13.8, 2.8, -7.6, -14.1, 1.3, -12.0, 35, 16],
      [b.sends[0], -14.6, 2.9, -6.6, -14.9, 1.3, -12.2, 37, 15],
      [cut.stop, -11.8, 3.6, -4.8, -11.6, 1.2, -13.0, 40, 12],
    ],
    [
      [cut.stop, -8.0, 2.7, -4.7, -7.2, 1.3, -12.0, 39, 14],
      [cut.door2, -6.9, 2.2, -5.8, -6.6, 1.1, -11.6, 37, 15],
    ],
    [
      [cut.door2, 12.0, 2.1, 1.2, 14.6, 1.3, -2.3, 38, 16],
      [cut.inTemplate, 11.9, 2.6, 3.0, 14.2, 1.5, -3.0, 38, 15],
    ],
    [
      [cut.inTemplate, -2.4, 2.3, -3.8, 2.4, 1.6, -8.2, 42, 12],
      [cut.outTemplate, -2.2, 2.2, -3.9, 1.8, 1.6, -7.2, 42, 12],
    ],
    [
      [cut.outTemplate, -3.0, 2.0, 6.2, 0, 1.6, -2.4, 37, 14],
      [cut.yard, -3.0, 2.2, 7.4, 0.3, 1.6, -0.6, 37, 14],
    ],
    [
      [cut.yard, 9.4, 3.0, -4.6, 11.0, 1.2, -12.4, 38, 14],
      [b.placed, 9.8, 2.7, -5.6, 11.1, 1.3, -12.6, 37, 14],
      [cut.checks, 11.0, 2.5, -6.6, 11.1, 1.3, -12.8, 36, 15],
    ],
    [
      [cut.checks, 14.6, 3.4, -4.0, 14.2, 1.7, -13, 40, 12],
      [b.first[1], 16.2, 3.3, -4.2, 16.4, 1.8, -13, 40, 12],
      [b.red + 0.5, 16.6, 3.2, -4.6, 17.0, 1.9, -13, 39, 12],
      [b.taps[0], 12.6, 2.6, -6.4, 12.6, 1.5, -13, 38, 14],
      [b.taps[2] + 0.2, 12.8, 2.7, -6.2, 13.0, 1.6, -13, 38, 14],
      [b.second[1], 16.4, 3.2, -4.4, 16.8, 1.9, -13, 40, 12],
      [b.second[4], 21.0, 3.2, -4.4, 21.2, 1.9, -13, 40, 12],
      [cut.launch, 22.6, 3.0, -4.8, 23.0, 1.8, -13, 39, 13],
    ],
    [
      [cut.launch, 20.6, 2.6, -5.4, 23.6, 1.6, -12.0, 38, 14],
      [at("open"), 21.4, 2.4, -7.0, 24.8, 1.4, -12.2, 38, 14],
      [b.key3 + 0.8, 21.6, 2.8, -6.4, 25.6, 1.4, -12.4, 38, 14],
      [b.key3 + 3.2, 31.4, 3.2, -4.6, 31.6, 1.4, -12.8, 38, 13],
      [cut.round, 31.8, 3.2, -4.6, 32.2, 1.4, -12.8, 38, 13],
    ],
    [
      [cut.round, 30.6, 4.2, -4.6, 32.0, 0.95, -13.0, 40, 12],
      [b.lamps[0], 32.4, 3.6, -5.2, 33.6, 0.95, -13.0, 38, 14],
      [b.lamps[3], 33.2, 3.3, -6.0, 34.0, 1.05, -13.0, 37, 15],
      [cut.day2, 33.2, 3.4, -5.8, 34.0, 1.05, -13.0, 37, 15],
    ],
    [
      [cut.day2, 31.4, 3.3, -5.7, 32.8, 0.95, -13.0, 38, 14],
      [b.alarm, 32.6, 3.0, -6.3, 33.6, 1.05, -13.0, 37, 15],
      [cut.bell, 33.0, 2.9, -6.6, 34.0, 1.1, -13.0, 37, 15],
    ],
    [
      [cut.bell, 2.9, 2.1, 8.8, 3.1, 1.75, 1.2, 37, 15],
      [at("wrong", 0.7), 2.7, 2.2, 8.9, 2.5, 1.75, 0.9, 37, 15],
      [cut.inLantern, 2.6, 2.6, 9.0, 1.2, 1.6, -1.2, 37, 14],
    ],
    [
      [cut.inLantern, -2.9, 2.2, -3.8, 0.4, 1.5, -8.2, 42, 12],
      [cut.outLantern, -2.7, 2.2, -4.0, 0.4, 1.5, -7.2, 42, 12],
    ],
    [
      [cut.outLantern, -2.7, 1.9, 6.2, 0, 1.4, -2.4, 37, 14],
      [cut.cause, -2.4, 2.0, 7.0, 0.3, 1.4, -0.4, 37, 14],
    ],
    [
      [cut.cause, 31.0, 3.0, -5.9, 32.6, 1.1, -13.0, 38, 14],
      [b.slip, 31.9, 2.8, -6.6, 32.9, 1.45, -13.0, 37, 16],
      [cut.inWrench, 32.0, 2.8, -6.9, 32.9, 1.55, -13.0, 36, 16],
    ],
    [
      [cut.inWrench, -2.7, 2.2, -3.8, 1.2, 1.5, -8.2, 42, 12],
      [cut.outWrench, -2.5, 2.2, -4.0, 1.0, 1.5, -7.2, 42, 12],
    ],
    [
      [cut.outWrench, -2.7, 1.9, 5.6, 0, 1.4, -2.6, 37, 14],
      [cut.third, -2.6, 2.0, 6.0, 0, 1.4, -1.4, 37, 14],
    ],
    [
      [cut.third, 13.2, 2.7, -6.2, 13.8, 1.75, -13, 38, 12],
      [b.third[1], 14.8, 2.7, -5.8, 15.8, 1.85, -13, 38, 12],
      [cut.fitted, 19.2, 2.8, -5.0, 20.2, 1.9, -13, 38, 12],
    ],
    [
      [cut.fitted, 31.2, 2.8, -6.6, 32.8, 1.05, -13.0, 37, 16],
      [cut.well, 31.4, 2.7, -6.9, 32.8, 1.05, -13.0, 37, 16],
    ],
    [
      [cut.well, 30.8, 3.3, -4.8, 32.6, 0.95, -13.0, 39, 13],
      [b.greens[3], 32.2, 3.0, -5.8, 33.4, 1.05, -13.0, 37, 14],
      [cut.hand, 32.4, 3.0, -6.0, 33.4, 1.05, -13.0, 37, 14],
    ],
    [
      [cut.hand, 7.7, 2.3, 6.9, 7.5, 1.4, 0, 36, 16],
      [cut.end, 7.4, 2.2, 6.1, 7.3, 1.35, 0, 35, 17],
    ],
    [
      [cut.end, -1.0, 3.8, 11.0, -0.4, 1.6, -2.4, 38, 12],
      [at("most", 0.6), 0.6, 3.4, 10.4, 0.6, 1.8, -2.4, 37, 12],
      [at("name"), 0.9, 3.6, 16, 0.6, 5.2, -3, 36, 11],
      [b.end, 0.5, 3.9, 20.6, 0.3, 7.0, -3, 36, 9],
    ],
  ].map((marks) => ({ from: marks[0][0], view: rail(marks) }));

  const daylight = [
    [0, "gold"],
    [cut.who - 0.001, "gold"],
    [cut.who, "morning"],
    [cut.scout - 0.001, "morning"],
    [cut.scout, "noon"],
    [cut.critic - 0.001, "noon"],
    [cut.critic, "gold"],
    [cut.door1 - 0.001, "gold"],
    [cut.door1, "sunset"],
    [cut.test - 0.001, "sunset"],
    [cut.test, "morning"],
    [cut.stop, "noon"],
    [cut.door2, "gold"],
    [cut.inTemplate, "morning"],
    [cut.checks, "noon"],
    [cut.launch, "morning"],
    [cut.round, "noon"],
    [b.lamps[1], "sunset"],
    [b.lamps[3], "night"],
    [cut.day2 - 0.001, "night"],
    [cut.day2, "evening"],
    [cut.cause - 0.001, "evening"],
    [cut.cause, "dusk"],
    [cut.third - 0.001, "dusk"],
    [cut.third, "dawn"],
    [cut.fitted, "dawn"],
    [cut.well, "morning"],
    [cut.hand - 0.001, "morning"],
    [cut.hand, "gold"],
    [cut.end - 0.001, "gold"],
    [cut.end, "sunset"],
    [at("name"), "evening"],
    [b.end, "night"],
  ];

  /* ---------- words ---------- */

  const lines = scenes.flatMap((scene) => scene.lines);
  const spans = lines.map((line) => {
    // A word keeps its accent until the closing star.
    let key = false;
    return line.screen.split(" ").map((word) => {
      const span = document.createElement("span");
      const starts = word.startsWith("*");
      const plain = word.replaceAll("*", "");
      if (starts) key = true;
      // Punctuation after the closing star stays plain.
      const [, inner, tail] = key && word.lastIndexOf("*") > 0 ? word.match(/^\*?(.*)\*(.*)$/) : [null, plain, ""];
      const strong = document.createElement("span");
      strong.textContent = inner.replaceAll("'", "’");
      if (key) strong.className = "key";
      span.append(strong, `${tail} `);
      if (word.lastIndexOf("*") > 0) key = false;
      return span;
    });
  });
  // Top right; `true` puts it just over the on-screen line, where the top right corner holds a sign.
  const story = "Nell’s story is invented";
  const tags = [
    [0.5, cut.notices, story],
    // Up to the wide shot at dusk, which is about Autoshed itself.
    [cut.notices + 0.1, cut.end, story, true],
  ];
  let shownLine = -1;
  function text(t) {
    let i = lines.findLastIndex((line) => t >= line.start - 0.12);
    const next = lines[i + 1];
    if (i >= 0 && (!lines[i].screen || t > lines[i].end + 0.9)) i = -1;
    if (i !== shownLine) {
      $("line").replaceChildren(...(i < 0 ? [] : spans[i]));
      shownLine = i;
    }
    let strength = 0;
    if (i >= 0) {
      const line = lines[i];
      const gone = min(line.end + 0.9, (next?.start ?? Infinity) - 0.12);
      const leave = part(t, gone - 0.16, gone);
      const step = min(0.05, 0.45 / spans[i].length);
      spans[i].forEach((span, n) => {
        const k = part(t, line.start - 0.1 + n * step, line.start + 0.24 + n * step);
        span.style.opacity = String(min(1, k * 1.8) * (1 - leave));
        span.style.transform = `translateY(${(1 - out(k)) * 44 - leave * 14}px)`;
      });
      strength = min(part(t, line.start - 0.12, line.start + 0.2), 1);
    }
    // The shade stays between lines of one scene and leaves for the end card.
    $("shade").style.opacity = String(
      i >= 0 && i > 0 ? 1 - part(t, b.title - 0.5, b.title) : strength ? strength : t > 1 && t < b.title - 0.5 ? 1 : 0,
    );
    const tag = tags.find(([from, to]) => t > from && t < to);
    $("tag").style.display = tag ? "block" : "none";
    if (tag) {
      $("tag").textContent = tag[2];
      $("tag").className = tag[3] ? "low" : "";
      $("tag").style.opacity = String(min(part(t, tag[0], tag[0] + 0.3), 1 - part(t, tag[1] - 0.25, tag[1])));
    }
    const card = $("card");
    card.style.display = t > b.title ? "block" : "none";
    const rise = (el, when) => {
      const k = part(t, when, when + 0.55);
      el.style.opacity = String(min(1, k * 1.6));
      el.style.transform = `translateY(${(1 - out(k)) * 46}px)`;
    };
    rise(card.querySelector("h1"), b.title);
    rise(card.querySelector("p"), b.title + 0.7);
    rise(card.querySelector("b"), b.address);
  }

  /** Puts everything in its place for this moment, and says where the camera is. */
  const arrange = (t) => {
    test(t);
    desk(t);
    tools(t);
    ideas(t);
    paper(t);
    works(t);
    people(t);
    agents(t);
    const view = shots.findLast((shot) => shot.from <= t || shot === shots[0]).view(t);
    // A thud shakes the bench a little.
    for (const [when, size] of [
      [b.slam, 0.16],
      [b.drop + 0.8, 0.04],
      [b.red, 0.04],
    ]) {
      const shake = size * ring(t - when, 42, 7);
      view[1] += shake;
      view[4] += shake * 0.8;
    }
    return view;
  };
  if (overlap) {
    const overlaps = (await import("./overlap.js")).makeOverlap(w);
    window.overlaps = (t) => overlaps(arrange(t));
    return;
  }
  window.seek = (when) => {
    // The thumbnail: an agent comes out of the shed at night with the lantern it went in for.
    const t = poster ? take.lantern + 1.5 : when;
    const view = poster ? (arrange(t), [-3.9, 2.6, 14.6, -3.0, 2.9, -1, 35, 12]) : arrange(t);
    const far = hypot(view[0] - view[3], view[1] - view[4], view[2] - view[5]);
    look.light(t, daylight, { x: view[3], z: view[5], span: far > 45 ? 56 : far > 22 ? 32 : 18 });
    text(t);
    if (poster) {
      $("poster").style.display = "block";
      for (const id of ["line", "tag", "shade", "card"]) $(id).style.display = "none";
    }
    look.shoot(view);
  };
  window.seek(0);
};

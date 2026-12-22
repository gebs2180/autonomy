/**
 * What happens and when: every walk, door, hand-over, mark and camera move, tied to the spoken lines. Nothing here
 * draws on a canvas, so the check for overlaps (overlap.mjs) runs the same story without a browser.
 */
import * as cast from "./cast.js";
import { clamp, KX, KZ, lerp, part, soft } from "./ink.js";
import { Actor, openings, put, take, Thing, Track } from "./move.js";
import { APP, ARCHES, BENCH, CARD, CART, COUNTER, DOOR, DROPPED, EASEL, GATE, HOME, HOOK, LANE, SHED, STOOLS, TABLE, TEMPLATE } from "./place.js";
import { gateBox, hammer as drawHammer, jarAt, leafPage, tickAt } from "./world.js";

const { PI, cos, max, min, sin } = Math;

/** A number that changes: [second, value] pairs, eased from one to the next. */
export const keys = (...list) => (t) => {
  if (t <= list[0][0]) return list[0][1];
  for (let i = 1; i < list.length; i++) if (t < list[i][0]) return lerp(list[i - 1][1], list[i][1], soft((t - list[i - 1][0]) / (list[i][0] - list[i - 1][0])));
  return list.at(-1)[1];
};

/** Through the points without a stop and without overshooting (monotone cubic). */
function glide(list) {
  const n = list.length;
  const d = [];
  for (let i = 0; i < n - 1; i++) d.push((list[i + 1][1] - list[i][1]) / (list[i + 1][0] - list[i][0]));
  const m = list.map((_, i) => {
    if (i === 0 || i === n - 1 || d[i - 1] * d[i] <= 0) return 0;
    const [h0, h1] = [list[i][0] - list[i - 1][0], list[i + 1][0] - list[i][0]];
    return (3 * (h0 + h1)) / ((2 * h1 + h0) / d[i - 1] + (h1 + 2 * h0) / d[i]);
  });
  return (t) => {
    if (t <= list[0][0]) return list[0][1];
    if (t >= list[n - 1][0]) return list[n - 1][1];
    let i = 0;
    while (t >= list[i + 1][0]) i++;
    const h = list[i + 1][0] - list[i][0];
    const u = (t - list[i][0]) / h;
    return (1 + 2 * u) * (1 - u) ** 2 * list[i][1] + u * (1 - u) ** 2 * h * m[i] + u * u * (3 - 2 * u) * list[i + 1][1] + u * u * (u - 1) * h * m[i + 1];
  };
}

/** A sheet held by its left edge. */
const sheet = (o) => (pen, t) => {
  pen.push(17, -10);
  cast.page(pen, { w: 38, h: 50, ...(typeof o === "function" ? o(t) : o) });
  pen.pop();
};

export function direct(scenes) {
  const length = scenes.at(-1).end;
  const L = Object.fromEntries(scenes.flatMap((s) => s.lines.map((l) => [l.key, l])));
  /** A second counted from the start of a spoken line. */
  const s = (key, d = 0) => L[key].start + d;
  const e = (key, d = 0) => L[key].end + d;

  const T = {
    street: 0.15,
    machine: s("big", 0),
    machineGone: e("big", -0.45),
    shed: s("look", 1.3),
    sign: s("look", 2.5),
    reveal: s("look", 4.9),
    left: s("read", -0.5),
    critic: s("ask", -1.2),
    yard: s("small", 1.2),
    arches: s("checks", -2.4),
    gate: e("fail", -1.6),
  };

  /* ---------- who ---------- */
  const zach = new Actor("zach", ...HOME, { dir: 0.4, stride: 96, depth: 22, half: 46 }).show(T.reveal - 0.1);
  const rosa = new Actor("rosa", 3350, 211, { dir: -0.3, stride: 90, depth: 20, half: 46 }).show(1.5, 999, 1.5);
  const agent = (id, x, z, hat, more = {}) => new Actor(id, x, z, { stride: 62, depth: 24, half: 47, hat, ...more });
  const maker = agent("maker", -1240, LANE, "paper");
  const runner = agent("runner", 1330, LANE, "paper2");
  const scout = agent("scout", -1300, LANE, "scout");
  const critic = agent("critic", 900, LANE, "critic");
  const fixer = agent("fixer", -300, 196, "fixer");
  const dog = new Actor("watchdog", 1950, 38, { dir: 1, stride: 58, depth: 14, half: 62 });
  const people = [zach, rosa, maker, runner, scout, critic, fixer, dog];

  /* ---------- the pot of red and the brush ---------- */
  const potPlace = { x: -84, h: BENCH.high, z: 226 };
  /** When the brush is in Zach's right hand; otherwise it stands in the pot. */
  const brushOut = [];
  const brushTurn = [[0, 1.45]];
  const brushIsOut = (t) => brushOut.some(([a, b]) => t >= a && t < b);
  const pot = new Thing(
    "pot of red",
    [-21, 21, -56, 0, -20, 20],
    (pen, t, pose) => {
      if (pose) pen.push(0, 52);
      if (!brushIsOut(t)) {
        pen.push(-5, -62);
        cast.brush(pen, 1.42, 1);
        pen.pop();
      }
      cast.pot(pen, 1);
      if (pose) pen.pop();
    },
    { from: T.reveal - 0.1 },
  ).lie(0, potPlace);
  const inPot = (t) => {
    const p = pot.at(t);
    return p.by ? { x: p.x - 5, h: p.h + 12, z: p.z } : { x: p.x - 5, h: p.h + 64, z: p.z };
  };
  const brush = new Thing("brush", [-26, 60, -8, 8, -4, 4], (pen, t) => cast.brush(pen, keys(...brushTurn)(t), 1), { over: true });
  const turnTo = (t, turn, len = 0.3) => {
    const now = keys(...brushTurn)(t);
    brushTurn.push([max(t, brushTurn.at(-1)[0] + 0.001), now], [t + len, turn]);
  };
  /** What can be heard of the paint and the dog; cues.mjs reads it. */
  const heard = { dips: [], strokes: [], barks: [] };
  const dip = (t) => {
    heard.dips.push(t);
    zach.hand(1, t - 0.32, inPot, 0.32);
    brush.go(t, zach, 1);
    brushOut.push([t, 999]);
    brushTurn.push([t - 0.001, 1.42], [t, 1.42]);
    // Up out of the pot before it goes anywhere else.
    zach.hand(1, t, (u) => ({ ...inPot(u), h: inPot(u).h + 44 }), 0.1);
  };
  const rest = (t, then = null) => {
    zach.hand(1, t - 0.35, inPot, 0.35);
    turnTo(t - 0.35, 1.42, 0.34);
    brushOut.at(-1)[1] = t;
    brush.lie(t, null);
    zach.hand(1, t, then, 0.3);
  };
  /** The bristles follow points { x, h, z } in the world, at a turn, from t for `long` seconds. */
  const paintAt = (t, long, points, turn = -0.15, reach = 0.35) => {
    heard.strokes.push({ t, long, x: points[0][0] });
    const f = (u) => {
      const k = clamp((u - t) / long) * (points.length - 1);
      const i = min(points.length - 2, Math.floor(k));
      const p = points.length === 1 ? points[0] : points[i].map((v, j) => lerp(v, points[i + 1][j], k - i));
      return { x: p[0] - 56 * cos(turn), h: p[1] + 56 * sin(turn), z: p[2] };
    };
    turnTo(t - reach, turn, reach);
    zach.hand(1, t - reach, f, reach);
  };
  /** Red marks, in world places turned to paper: { t, long, draw(pen, k), z }. */
  const marks = [];

  /* ---------- Rosa's shop ---------- */
  const things = [pot, brush];
  const shoeOn = { x: 3318, h: COUNTER.high, z: 150 };
  const shoe = new Thing("Rosa's shoe", [-26, 30, 0, 30, -10, 10], (pen, t, pose) => {
    if (pose) pen.push(-6, 14);
    cast.shoe(pen, 1.25, { tag: 0 });
    if (pose) pen.pop();
  }).lie(0, shoeOn);
  shoe.from = 1.7;
  const boot = new Thing("Rosa's boot", [-28, 36, 0, 56, -10, 10], (pen) => cast.shoe(pen, 1.2, { tag: 1, boot: true }), { from: 2.4 }).lie(0, { x: 3398, h: COUNTER.high, z: 156 });
  const falls = s("tags", 3.3);
  const down = keys([falls, 0], [falls + 1.5, 1]);
  const shoeTag = new Thing("the tag that falls", [-15, 15, -24, 20, -36, -32], (pen, t, pose) => {
    if (pose) pen.push(-16, 34);
    cast.tagShape(pen, 0, 0, 1.05, t < falls ? 0.1 * sin(t * 3) : 1.35 * down(t) + 0.8 * sin(down(t) * 9) * (1 - down(t)), 2);
    if (pose) pen.pop();
  });
  shoeTag.from = 1.9;
  shoeTag.lie(0, { x: 3296, h: COUNTER.high + 22, z: 142 });
  // Taps the sole, then holds the pair up to find whose it is.
  rosa.hand(0, 1.6, { x: 3312, h: COUNTER.high + 18, z: 160 }, 0.01);
  rosa.hand(1, 1.6, (t) => ({ x: 3350, h: COUNTER.high + 66 + 26 * Math.abs(sin((t - 1.6) * 7)), z: 165 }), 0.01);
  rosa.hold(1, 1.6, s("tags", 0.3), (pen) => {
    pen.push(-26, 10, -1.2, 0.7);
    drawHammer(pen);
    pen.pop();
  });
  rosa.hand(1, s("tags", 0.1), null, 0.4);
  take(rosa, 0, shoe, s("tags", 0.5), [-66, 212], { back: 0.5, lift: 16 });
  shoeTag.go(s("tags", 0.5), rosa, 0);
  shoeTag.lie(falls, (t) => {
    const k = down(t);
    const a = 1 - (1 - min(1, k * 1.6)) ** 2;
    return { x: lerp(3268, 3196, a) + 16 * sin(k * 11) * (1 - k), h: lerp(178, 14, k * k * 0.75 + k * 0.25), z: lerp(211, 70, a) };
  });
  shoeTag.until = T.machineGone + 1.2;
  rosa.feel(s("tags", 0.6), falls, { look: [-0.9, -0.1], tilt: -0.03 });
  rosa.feel(falls + 0.25, e("tags", 0.2), { look: [-1, 1], mood: -1, nod: 1.5 });
  put(rosa, 0, shoe, e("tags", 0.25), shoeOn, null, { lift: 16 });
  rosa.face(s("big", 0.2), -1);
  rosa.feel(s("big", 0.35), T.machineGone + 0.3, { look: [-1, -1.6], mood: -0.8, tilt: 0.05, nod: -1.6 });
  rosa.hand(1, s("big", 1.4), [20, 268], 0.5).hand(1, T.machineGone + 0.2, null, 0.5);
  rosa.face(T.machineGone + 0.4, -0.3);
  things.push(shoe, boot, shoeTag);

  /* ---------- the shed: who works here ---------- */
  zach.hand(1, s("who", 0.7), (t) => [86 + 12 * sin(t * 11), 306], 0.4).hand(1, s("who", 2.4), null, 0.5);
  zach.feel(s("who", 0.4), s("who", 3), { mood: 1, tilt: 0.03 });
  zach.face(s("who", -0.2), 0.15);
  zach.face(s("who", 3.1), -0.8);
  zach.face(s("tools", 1.5), 0.8);
  zach.face(s("tools", 5.0), 0.2);

  /** On a hook: d in front of the wall, at the same place in the picture. */
  const hung = ([x, h], d) => ({ x: x + KX * (d - 8), h: h + KZ * (d - 8), z: SHED.deep - d });
  const hammerOn = hung(HOOK.hammer, 8);
  const hammer = new Thing("hammer", [-30, 24, -46, 50, -6, 6], (pen, t, pose) => {
    pen.push(0, pose ? -8 : 0, pose ? 0.2 : -0.12);
    drawHammer(pen);
    pen.pop();
  }).lie(0, hammerOn);
  maker.show(s("who", 0));
  maker.go(s("who", 2.6), [[-700, LANE], [-520, 196], [-422, 200]], { v: 340 });
  maker.hand(0, s("who", 4.7), (t) => [-70 + 6 * sin(t * 12), 176], 0.25).hand(0, s("who", 5.6), null, 0.3);
  take(maker, 0, hammer, s("tools", 1.7), [-66, 96]);
  maker.go(s("tools", 2.15), [[-440, LANE], [-760, LANE], [-1200, 250]], { v: 330 });

  const boxOn = { x: 602, h: 88, z: 264 };
  const toolbox = new Thing("box of parts", [-34, 34, -56, 0, -16, 16], (pen, t, pose) => {
    if (pose) pen.push(0, 50);
    pen.stroke([[-22, -30], [-20, -50], [20, -50], [22, -30]], { w: 3 });
    pen.stroke([[-10, -28], [-14, -46]], { w: 4 });
    pen.stroke([[8, -28], [13, -43]], { w: 4 });
    pen.shape([[-34, -30], [34, -30], [30, 0], [-30, 0]], { w: 2.7 });
    pen.hatch([[-32, -27], [-10, -27], [-10, -2], [-29, -2]], { gap: 6, w: 1.3 });
    if (pose) pen.pop();
  }).lie(0, { x: 506, h: 0, z: 256 });
  runner.show(s("who", 0));
  runner.go(s("who", 3.6), [[700, LANE], [426, LANE], [426, 176]], { v: 330 });
  runner.face(runner.free + 0.2, 1);
  take(runner, 1, toolbox, s("tools", 2.6), [70, 78], { lift: 52, back: 0.45 });
  runner.go(s("tools", 3.4), [[500, LANE], [1330, LANE]], { v: 330 });

  dip(s("red", 0.75));
  zach.hand(1, s("red", 0.95), [74, 300], 0.5);
  turnTo(s("red", 0.95), -1.05, 0.5);
  zach.feel(s("red", 0.9), e("red", 0.2), { look: [0.8, -0.8], mood: 0.8 });

  /* ---------- the scout ---------- */
  const card = { x: CARD[0] - 17, h: CARD[1] - 8, z: CARD[2] - 6 };
  /** Straight out from the stand, so that nothing sweeps through the pot. */
  const cardOut = { ...card, h: card.h + 6, z: 184 };
  const slips = [0, 1].map((n) => {
    const t0 = n ? s("cause", 0.35) : s("pick", 0.45);
    const slip = new Thing(`job slip ${n + 1}`, [-2, 36, -36, 16, -2, 2], sheet((t) => ({ lines: 3, mark: part(t, t0, 0.45) })), { from: n ? s("tell", 1.2) : T.reveal - 0.1 }).lie(0, card);
    things.push(slip);
    return slip;
  });
  const HAND = { x: -232, h: 165, z: 205 };
  /** Zach ticks what is on the stand, takes it and hands it to whoever stands on his left. */
  const sendOff = (t, slip, who) => {
    paintAt(t, 0.45, [[CARD[0] - 14, 172, 230], [CARD[0] - 6, 162, 230], [CARD[0] + 16, 184, 230]], 0.12, 0.3);
    rest(t + 0.95);
    take(zach, 1, slip, t + 1.35, [20, 172, 56], { reach: 0.3, back: 0.25, via: cardOut });
    zach.hand(0, t + 1.35, [-2, 172, 56], 0.25);
    slip.go(t + 1.62, zach, 0);
    zach.hand(1, t + 1.62, null, 0.3);
    zach.hand(0, t + 1.62, HAND, 0.32);
    zach.face(t + 1.3, -1);
    who.hand(1, t + 1.6, HAND, 0.35);
    slip.go(t + 2.05, who, 1);
    zach.hand(0, t + 2.08, null, 0.35);
    // It goes under the hat, and the hands are free again.
    who.hand(1, t + 2.05, [10, 104], 0.25);
    who.hand(0, t + 2.05, [6, 104], 0.25);
    slip.go(t + 2.32, who, 0);
    who.hand(1, t + 2.32, null, 0.2);
    who.hand(0, t + 2.32, [-34, 146], 0.25).hand(0, t + 2.62, null, 0.3);
    slip.until = t + 2.6;
  };
  scout.show(s("tools", 2)).go(s("red", 1.2), [[-640, LANE], [-300, 196]], { v: 330 });
  sendOff(s("pick", 0.45), slips[0], scout);
  const spyOn = hung(HOOK.spyglass, 16);
  const spyUp = keys([s("read", 1.9), 0], [s("read", 2.2), 1], [s("bring", -0.5), 1], [s("bring", -0.2), 0]);
  const spyglass = new Thing("spyglass", [-40, 64, -14, 14, -14, 14], (pen, t, pose) => {
    if (!pose) return cast.spyglass(pen, -1.4);
    const d = pose.dir < 0 ? -1 : 1;
    pen.push(0, 0, 0, d, 1);
    cast.spyglass(pen, lerp(-1.35, -0.16 + 0.1 * sin(t * 2.3), spyUp(t)));
    pen.pop();
  }, { over: true }).lie(0, spyOn);
  take(scout, 1, spyglass, s("read", 0.55), [62, 82], { reach: 0.35, back: 0.3 });
  scout.go(s("read", 0.85), [[-620, LANE], [-1330, LANE]], { v: 480 });
  // Walks on past the trees, reading, and takes two pages down.
  const first = scout.free;
  scout.hand(1, first - 0.4, (t) => [-52, 128 + 2 * sin(t * 2)], 0.3);
  spyglass.keys.push({ t: first - 0.1, actor: scout, i: 1 });
  scout.go(first + 0.15, [[-1600, LANE]], { v: 350 });
  const leafA = { x: -1655, h: 176, z: 236 };
  const leafB = { x: -1905, h: 180, z: 220 };
  const pageA = new Thing("the thin page", [-2, 36, -36, 16, -2, 2], sheet({ lines: 3, thin: true }), { from: 0 }).lie(0, leafA);
  const pageB = new Thing("the good page", [-2, 36, -36, 16, -2, 2], sheet((t) => ({ lines: 6, links: true, mark: part(t, s("choose", 0.75), 0.5) })), { from: 0 }).lie(0, leafB);
  pageA.from = pageB.from = T.left + 1.6;
  take(scout, 0, pageA, scout.free + 0.15, [-44, 88], { reach: 0.3, back: 0.3 });
  scout.go(scout.free + 0.3, [[-1850, LANE]], { v: 350 });
  take(scout, 0, pageB, scout.free + 0.15, [-60, 150], { reach: 0.3, back: 0.35 });
  const both = scout.free + 0.4;
  scout.hand(1, both - 0.2, [62, 82], 0.3);
  scout.face(both + 0.1, 0.5);
  scout.feel(both, both + 2, { mood: 1, look: [-0.7, 0] });
  scout.hand(0, s("bring", 2.6), [-40, 104], 0.4);
  scout.go(s("bring", 2.75), [[-1092, LANE]], { by: s("bring", 5.6) });
  const lay = (x) => ({ x, h: TABLE.high + 17, z: 78 });
  put(scout, 0, pageB, s("bring", 6.0), lay(-1068), [-44, 146], { lift: 26 });
  scout.hand(0, s("bring", 6.35), null, 0.3);
  pageA.lie(s("bring", 6.0), lay(-1112));
  // Let go of just above the table.
  for (const page of [pageA, pageB]) {
    const { t, place } = page.keys.at(-1);
    page.keys.at(-1).place = (u) => ({ ...place, h: place.h + 26 * (1 - clamp((u - t) / 0.16) ** 2) });
  }
  scout.go(s("bring", 6.35), [[-1262, LANE]], { v: 260 });
  scout.face(scout.free + 0.05, 0.8);

  /* ---------- the critic ---------- */
  const scalesOn = { x: HOOK.scales[0], h: HOOK.scales[1], z: SHED.deep - 30 };
  const scalesAt = { x: -940, h: TABLE.high, z: 74 };
  const weighed = s("ask", 3.6);
    let tip = () => 0;
  const scales = new Thing("scales", [-68, 68, 0, 94, -14, 14], (pen, t, pose) => {
    pen.push(0, pose ? 40 : 0, pose ? 0.03 * sin(t * 9) : 0);
    cast.scales(pen, pose ? 0.12 * sin(t * 8) : tip(t));
    pen.pop();
  }).lie(0, scalesOn);
  critic.show(s("read", 2)).go(s("bring", 2), [[640, LANE], [-300, LANE], [-385, 192]], { by: s("ask", -0.45) });
  take(critic, 1, scales, s("ask", 0.2), [104, 84], { reach: 0.4, back: 0.4, lift: 40 });
  critic.go(s("ask", 0.55), [[-480, LANE], [-1075, LANE]], { v: 420 });
  critic.hand(1, critic.free - 0.4, [104, 128], 0.35);
  put(critic, 1, scales, critic.free + 0.35, scalesAt, [60, 170], { lift: 48 });
  const pans = critic.free + 0.95;
  const second = max(weighed, pans + 1.55);
  const lifted = s("advise", 1.55);
  tip = keys([pans + 0.5, 0], [pans + 0.8, 0.45], [second, 0.4], [second + 0.35, -1.3], [second + 0.6, -0.85], [second + 0.9, -1.08], [lifted, -1.05], [lifted + 0.4, 0.15], [lifted + 0.7, 0]);
  /** Where a page lies on a pan: left 0, right 1. */
  const pan = (i) => (t) => {
    const a = tip(t) * 0.3;
    const d = i ? 1 : -1;
    return { x: scalesAt.x + d * 46 * cos(a) - 17, h: scalesAt.h + 84 - d * 46 * sin(a) - 41 + 16, z: scalesAt.z };
  };
  critic.face(pans - 0.1, 0.4);
  // Down on the pages from above, never through the edge of the table.
  const above = (page) => ({ ...page.keys.findLast((k) => k.t <= pans).place(pans), h: TABLE.high + 78 });
  critic.hand(1, pans - 0.5, above(pageA), 0.3);
  take(critic, 1, pageA, pans, [54, 176], { reach: 0.2, lift: 28, back: 0.2 });
  put(critic, 1, pageA, pans + 0.5, pan(1), [40, 184], { reach: 0.25, back: 0.2 });
  critic.hand(1, pans + 0.7, above(pageB), 0.2);
  take(critic, 1, pageB, pans + 1.05, [54, 176], { reach: 0.15, lift: 28, back: 0.2 });
  put(critic, 1, pageB, second, pan(0), null, { reach: 0.25 });
  // Steps aside, so that everybody can see which page is the light one.
  critic.go(second + 0.15, [[-812, LANE]], { v: 330 });
  critic.face(critic.free, -0.7);
  critic.feel(second + 0.5, s("advise", 0), { look: [-1, 0.5], tilt: -0.03 });
  critic.hand(1, critic.free, [34, 82], 0.35);
  scout.feel(second, s("advise", 0.8), { look: [0.9, 0.2] });
  // The light one goes in the box. The critic points the way; the other page goes to Zach.
  take(critic, 0, pageA, s("advise", 0.45), [-66, 176], { reach: 0.35, back: 0.25 });
  critic.go(s("advise", 0.75), [[-808, LANE]], { v: 260 });
  critic.face(s("advise", 0.75), 0.8);
  const intoBox = critic.free + 0.4;
  const boxMouth = { x: (DROPPED.left + DROPPED.right) / 2 - 17, h: DROPPED.high + 62, z: 40 };
  critic.hand(0, intoBox - 0.42, boxMouth, 0.42).hand(0, intoBox + 0.3, null, 0.35);
  pageA.lie(intoBox, (t) => ({ ...boxMouth, h: boxMouth.h - 105 * soft((t - intoBox) / 0.45) }));
  pageA.until = intoBox + 0.46;
  critic.feel(intoBox + 0.3, intoBox + 1.2, { nod: 1.4, mood: 0.3 });
  critic.hand(1, intoBox + 0.6, (t) => [84, 132 + 3 * sin(t * 5)], 0.35).hand(1, s("choose", -0.3), null, 0.3);
  scout.go(s("advise", 0.15), [[-1122, LANE]], { v: 260 });
  take(scout, 0, pageB, lifted, [40, 118], { reach: 0.4, back: 0.3 });
  scout.go(lifted + 0.2, [[-1010, 200], [-590, 200], [-560, LANE], [-300, 196]], { by: s("choose", -0.3), ramp: 0.2 });

  /* ---------- Zach decides ---------- */
  scout.hand(0, s("choose", -0.4), HAND, 0.35);
  zach.face(s("advise", 1.5), -1);
  zach.hand(0, s("choose", -0.35), HAND, 0.35);
  pageB.go(s("choose", 0.02), zach, 0);
  scout.hand(0, s("choose", 0.05), null, 0.3);
  scout.feel(s("choose", 0.1), s("choose", 3), { mood: 0.8, look: [0.8, -0.4] });
  zach.hand(0, s("choose", 0.02), [6, 176, 56], 0.25);
  zach.hand(1, s("choose", 0.02), [10, 176, 56], 0.25);
  pageB.go(s("choose", 0.28), zach, 1);
  zach.hand(0, s("choose", 0.3), null, 0.3);
  zach.face(s("choose", 0.1), 0.6);
  put(zach, 1, pageB, s("choose", 0.52), card, null, { reach: 0.24, via: cardOut });
  // The brush again, and the first red tick that matters.
  dip(s("choose", 0.82));
  const tickPage = s("choose", 1.12);
  paintAt(tickPage, 0.45, [[CARD[0] - 14, 172, 230], [CARD[0] - 6, 162, 230], [CARD[0] + 16, 184, 230]], 0.12, 0.2);
  rest(s("choose", 2.2));
  pageB.draw = sheet((t) => ({ lines: 6, links: true, mark: part(t, tickPage, 0.45) }));
  // Takes the pot along.
  zach.hand(1, s("choose", 2.3), { ...potPlace, h: potPlace.h + 54 }, 0.25);
  pot.go(s("choose", 2.55), zach, 1);
  zach.hand(1, s("choose", 2.55), [16, 196], 0.3).hand(0, s("choose", 2.55), [4, 196], 0.3);
  pot.go(s("choose", 2.88), zach, 0);
  zach.hand(1, s("choose", 2.9), null, 0.3).hand(0, s("choose", 2.9), [-52, 112], 0.35);

  /* ---------- the test ---------- */
  const setEasel = s("small", 3.0);
  const easelFrom = { x: 358, h: 0, z: 150 };
  const easel = new Thing("web page on its easel", [-50, 50, 0, 168, -14, 14], (pen) => cast.easel(pen), { from: e("bring") }).lie(0, easelFrom);
  maker.jump(e("read", 2), 236, LANE);
  // Nobody is looking: the tools are back in their places.
  maker.hand(0, e("read", 2), null, 0.01);
  runner.hand(1, e("read", 2), null, 0.01);
  maker.face(e("read", 2), 1);
  maker.go(s("small", 0.25), [[700, LANE], [774, 192]], { by: setEasel - 0.35 });
  const carryEasel = (t) => {
    const p = maker.at(t);
    const k = soft((t - setEasel + 0.55) / 0.55);
    const up = min(soft((t - s("small", 0)) / 0.25), 1 - soft((t - setEasel + 0.12) / 0.12));
    return { x: lerp(p.x + 122, EASEL.x + 4, k), h: 14 * up, z: lerp(p.z, EASEL.z, k) };
  };
  easel.lie(s("small", 0), carryEasel);
  const gripEasel = (t) => {
    const p = easel.at(t);
    return { x: p.x - 46, h: p.h + 96, z: p.z };
  };
  maker.hand(1, s("small", -0.4), gripEasel, 0.35).hand(1, setEasel + 0.1, null, 0.35);
  maker.hand(0, s("small", -0.4), [20, 74], 0.35).hand(0, setEasel - 0.5, null, 0.35);

  zach.go(s("small", 0.45), [[-198, 200], [-190, LANE], [560, LANE], [800, 112], [1008, 168]], { v: 335 });
  // One pass mark on each jar, before anything is sent.
  const [throws, stands] = [1426, 1608];
  /** A place on the front of a jar; the brush and the hand stay before the glass. */
  const jarFace = (i, x, h) => [STOOLS[i].x + x + KX * 20, STOOLS[i].high + h + KZ * 20, 202];
  const line = (i, t) => {
    paintAt(t, 0.65, [jarFace(i, -27, 52), jarFace(i, 27, 54)], 0);
    const [jx, jy] = jarAt(i);
    marks.push({ z: 235, t, long: 0.65, draw: (pen) => pen.stroke([[jx - 32, jy - 51], [jx - 10, jy - 49], [jx + 12, jy - 51], [jx + 33, jy - 50]], { w: 6, c: 1, calm: 0.6, taper: 0.4 }) });
  };
  dip(s("mark", -0.45));
  line(0, s("mark", 0.1));
  zach.hand(1, s("mark", 0.85), [66, 176], 0.25);
  zach.go(s("mark", 0.9), [[1242, 168]], { v: 380 });
  line(1, s("mark", 2.0));
  zach.hand(1, s("mark", 2.7), [50, 186, 30], 0.25);
  zach.go(s("mark", 2.75), [[throws, LANE]], { v: 420 });

  // The runner brings three notes; Zach seals each in red and throws it himself.
  runner.jump(e("read", 2), 104, 96);
  runner.go(s("small", 2.6), [[600, LANE], [700, 116], [860, 84], [1500, 84], [stands, LANE]], { v: 390 });
  runner.face(runner.free, -1);
  const fan = (n) => [-86 + n * 3, 132 + n * 17];
  runner.hand(0, runner.free, [-86, 126], 0.3);
  const seals = [0, 1, 2].map((n) => s("send", 0.35 + n * 0.32));
  seals.forEach((t, n) => {
    const p = [stands + fan(n)[0] + 6 + KX * 20, fan(n)[1] + 4 + KZ * 20, LANE - 26];
    paintAt(t, 0.12, [p, [p[0] + 4, p[1] - 3, p[2]]], 0.05, n ? 0.2 : 0.32);
  });
  rest(s("send", 1.55));
  const notes = [2, 1, 0].map((n, k) => {
    const grab = s("send", 1.95 + k * 0.5);
    const off = grab + 0.3;
    const note = new Thing(`note ${k + 1}`, [-24, 30, -9, 14, -3, 3], (pen, t, pose) => {
      if (pose === undefined || pose.hat) {
        const u = clamp((t - off) / 1.3);
        pen.push(0, 0, t < off ? -2.9 + 0.1 * n : -0.62 + u * 0.75 + 0.06 * sin(t * 9));
      } else pen.push(0, 0, lerp(-2.9 + 0.1 * n, -0.3, soft((t - grab) / 0.25)));
      cast.dart(pen, part(t, seals[n], 0.12));
      pen.pop();
    }, { from: runner.free - 3.9 });
    note.lie(0, (t) => {
      const p = runner.pose(t);
      const [hx, hh] = p.hands[0] ?? [-57, 40];
      return { x: p.x + hx + n * 3, h: hh + 6 + n * 17, z: p.z - 2, by: runner };
    });
    take(zach, 1, note, grab, [40, 262], { reach: 0.2, back: 0.16 });
    zach.hand(1, grab + 0.17, [84, 284], 0.13);
    note.lie(off, (t) => {
      const u = t - off;
      return { x: throws + 84 + 820 * u, h: 284 + 330 * u - 60 * u * u, z: LANE + 40 * u };
    });
    note.until = off + 1.5;
    return note;
  });
  zach.hand(1, s("send", 3.4), null, 0.3);
  zach.feel(s("send", 1.9), s("send", 3.3), { look: [0.7, -0.6], mood: 0.8 });
  things.push(hammer, toolbox, spyglass, pageA, pageB, scales, easel, ...notes);

  // Answers come back: one in the first jar, enough to pass the line in the second.
  const replies = [[1, 3.6], [1, 3.9], [0, 4.2], [1, 4.4], [1, 4.65], [1, 5.0], [1, 5.3]].map(([i, d], n) => {
    const inJar = [0, 1, 2, 3, 4, 5, 6].slice(0, n).filter((m) => [1, 1, 0, 1, 1, 1, 1][m] === i).length;
    const lands = s("send", d);
    const [jx, jy] = jarAt(i);
    const to = [jx - 5 + 8 * ((inJar * 7) % 3 - 1), jy - 10 - inJar * 12];
    return {
      z: 237,
      t: lands - 1.1,
      lands,
      draw(pen, t) {
        const u = clamp((t - lands + 1.1) / 1.1);
        const top = [jx, jy - 104];
        const x = u < 0.72 ? lerp(jx + 560, top[0], 1 - (1 - u / 0.72) ** 1.6) : lerp(top[0], to[0], (u - 0.72) / 0.28);
        const y = u < 0.72 ? lerp(jy - 660, top[1], (u / 0.72) ** 1.5) : lerp(top[1], to[1], ((u - 0.72) / 0.28) ** 1.4);
        pen.push(x, y, (u < 1 ? 0.5 * sin(u * 14) * (1 - u) : 0) + (inJar % 2 ? 0.12 : -0.1));
        pen.shape([[-17, -8], [17, -8], [17, 8], [-17, 8]], { w: 2, over: 0.6 });
        pen.stroke([[-17, -8], [0, 2], [17, -8]], { w: 1.6 });
        pen.pop();
      },
    };
  });

  // Too few: he can drop it.
  zach.go(s("send", 3.95), [[1008, 168]], { v: 420 });
  zach.face(zach.free, 1);
  dip(s("stop", 1.75));
  const [cx, cy] = jarAt(0);
  const crossAt = s("stop", 2.15);
  paintAt(crossAt, 0.75, [jarFace(0, -34, 80), jarFace(0, 34, 12), jarFace(0, 34, 80), jarFace(0, -34, 12)], 0, 0.3);
  marks.push({ z: 234, t: crossAt, long: 0.75, draw: (pen, k) => cast.cross(pen, cx, cy - 44, 74, k, 1, 9) });
  zach.hand(1, crossAt + 0.8, [66, 176], 0.25);
  zach.feel(crossAt + 0.8, crossAt + 1.4, { nod: 2 });
  zach.go(crossAt + 0.85, [[1242, 168]], { v: 380 });
  const [tx, ty] = jarAt(1);
  const passAt = s("go", 0.45);
  paintAt(passAt, 0.45, [jarFace(1, -6, 170), jarFace(1, 4, 154), jarFace(1, 34, 196)], -0.25);
  marks.push({ z: 234, t: passAt, long: 0.45, draw: (pen, k) => cast.tick(pen, tx + 12, ty - 128, 58, k, 1, 9) });
  rest(passAt + 1.0);
  // On to the gate, where he waits.
  zach.go(passAt + 1.05, [[1400, 110], [2470, 40], [2560, 40]], { v: 360 });
  zach.face(zach.free, -0.7);

  /* ---------- built from the template ---------- */
  const kiosk = new Track(TEMPLATE.x, TEMPLATE.near + 40);
  Object.assign(kiosk, { id: "kiosk", stride: 60, half: 66, depth: 40, high: 205 });
  /** How far beside the app they walk with it, and beside its cart. */
  const [side, aside, afore] = [138, 152, 150];
  const back = s("small", 4.7);
  maker.go(back, [[700, LANE], [TEMPLATE.x - side, LANE], [TEMPLATE.x - side, 228]], { v: 310 });
  runner.go(s("send", 3.3), [[1570, 84], [860, 84], [700, LANE], [440, LANE]], { v: 470 });
  // Lets the door close before it goes round to the far side.
  runner.go(runner.free + 0.4, [[TEMPLATE.x + side, 172], [TEMPLATE.x + side, 228]], { v: 330 });
  runner.face(s("go", 1.1), -1);
  maker.face(maker.free, 1);
  const lift = s("go", 1.35);
  const away = lift + 0.3;
  const onCart = s("parts", 0.55);
  const shift = [[370, 172], [440, LANE], [800, LANE], [960, 46], [CART.yard, 46]];
  const carried = { by: onCart - 0.85 };
  kiosk.go(lift, [[TEMPLATE.x, 228]], { by: away });
  kiosk.go(away, shift, carried);
  maker.go(away, shift.map(([x, z], i) => [x - (i > 2 ? aside : side), z]), carried);
  runner.go(away, shift.map(([x, z], i) => [x + (i > 2 ? afore : side), z]), carried);
  // Lifted over the edge of the cart, from the side.
  const over = { by: onCart - 0.15 };
  kiosk.go(onCart - 0.8, [[CART.yard, LANE]], over);
  maker.go(onCart - 0.8, [[CART.yard - aside, LANE]], over);
  runner.go(onCart - 0.8, [[CART.yard + afore, LANE]], over);
  maker.face(away, 1);
  runner.face(away, 1);
  const kioskLift = (t) => (t < onCart - 0.8 ? 16 * soft((t - lift) / 0.3) + 34 * soft((t - onCart + 1.6) / 0.75) : lerp(50, CART.deck, soft((t - onCart + 0.12) / 0.12)));
  const hold = (d) => (t) => {
    const p = kiosk.at(t);
    return { x: p.x + d * 66, h: 74 + kioskLift(t), z: p.z - 14 };
  };
  maker.hand(1, lift - 0.4, hold(-1), 0.35).hand(1, onCart + 0.05, null, 0.35);
  maker.hand(0, lift - 0.4, (t) => [18, 66 + kioskLift(t)], 0.35).hand(0, onCart + 0.05, null, 0.35);
  runner.hand(0, lift - 0.4, hold(1), 0.35).hand(0, onCart + 0.05, null, 0.35);

  // The rest is written: an awning, a sign, a lamp.
  const add = { awning: s("parts", 2.75), sign: s("parts", 3.35), lamp: s("parts", 3.95) };
  maker.hand(1, add.awning - 0.3, (t) => [92, 214 + 4 * sin(t * 16)], 0.3).hand(1, add.awning + 0.55, null, 0.4);
  runner.hand(0, add.sign - 0.3, (t) => [-86, 214 + 4 * sin(t * 17)], 0.3).hand(0, add.lamp + 0.35, [-24, 104], 0.25);
  maker.feel(add.awning - 0.3, add.lamp, { look: [0.6, -1] });
  runner.feel(add.awning - 0.3, add.lamp, { look: [-0.6, -1] });

  // Through the checks.
  const roll = s("checks", 0.25);
  const stopAt = ARCHES[4].x - CART.half - 34;
  runner.go(roll - 0.4, [[CART.yard + afore + 34, 70], [CART.yard + afore, 40], [CART.yard - 90, 40]], { v: 330 });
  runner.hand(0, roll + 0.5, null, 0.3);
  runner.face(runner.free, 1);
  kiosk.go(roll, [[stopAt, LANE]], { by: s("checks", 5.5), ramp: 0.5 });
  maker.go(roll, [[stopAt - aside, LANE]], { by: s("checks", 5.5), ramp: 0.5 });
  const pushing = (t) => ({ x: kiosk.at(t).x - 68, h: 118, z: kiosk.at(t).z - 12 });
  maker.hand(1, roll - 0.35, pushing, 0.35).hand(0, roll - 0.35, (t) => [34, 104], 0.35);
  const broke = s("checks", 6.55);
  const mend = s("fail", 1.55);
  const lock = keys([broke, 0], [broke + 0.12, 1.15], [broke + 0.3, 0.9], [broke + 0.45, 1], [mend, 1], [mend + 0.35, 0.35], [mend + 0.5, 0.45], [mend + 0.8, 0]);
  runner.go(runner.free + 0.3, [[stopAt - 40, 40]], { by: s("fail", 0.9) });
  runner.hand(1, mend - 0.35, (t) => ({ x: stopAt + 22, h: 34 + 46 + 7 * Math.abs(sin((t - mend) * 11)), z: 104 }), 0.3).hand(1, mend + 0.9, null, 0.3);
  runner.feel(mend - 0.3, mend + 0.8, { look: [1, 0.6] });
  maker.feel(broke, mend + 0.4, { mood: -1 });
  const again = mend + 1.2;
  runner.go(mend + 0.95, [[stopAt - 230, 40]], { v: 260 });
  kiosk.go(again, [[CART.waits, LANE]], { by: s("gate", 2.1), ramp: 0.4 });
  maker.go(again, [[CART.waits - aside, LANE]], { by: s("gate", 2.1), ramp: 0.4 });
  // Along the front of the checks, never between them.
  runner.go(s("gate", 0.95), [[2102, 40]], { v: 260 });
  runner.feel(s("honest", 1), s("honest", 7), { look: [0.8, -0.4] });
  // While nothing opens, they wait: a stretch, a look at the bird, a hand to the hat.
  maker.hand(1, s("honest", 0.4), null, 0.4).hand(0, s("honest", 0.4), null, 0.4);
  runner.hand(0, s("honest", 1.3), (t) => [-74, 168 + 5 * sin(t * 9)], 0.4).hand(0, s("honest", 2.4), null, 0.45);
  maker.feel(s("honest", 2.2), s("honest", 6.6), { look: [0.7, -1], mood: 0.8 });
  maker.hand(0, s("honest", 4.4), [-30, 178], 0.5).hand(0, s("honest", 5.7), null, 0.5);
  maker.hand(1, s("honest", 7.1), pushing, 0.4).hand(0, s("honest", 7.1), (t) => [34, 104], 0.4);

  /* ---------- the gate ---------- */
  const opens = s("open", 0.55);
  zach.feel(s("gate", 1), s("open", 0), { look: [-0.6, 0.2] });
  zach.face(s("open", -0.35), 1);
  dip(s("open", 0.12));
  const [gx, gy] = gateBox();
  const gz = GATE.near - 24;
  const spot = ([px, py]) => [px - 0.45 * gz, -py - 0.42 * gz, gz];
  paintAt(opens, 0.45, [spot([gx - 14, gy + 1]), spot([gx - 4, gy + 12]), spot([gx + 17, gy - 16])], -0.2, 0.32);
  marks.push({ z: GATE.near - 17, t: opens, long: 0.45, draw: (pen, k) => cast.tick(pen, gx, gy - 1, 44, k, 1, 8) });
  rest(opens + 1.05);
  // A bird sits on the sign for as long as nobody touches it.
  const lands = s("honest", 2.6);
  const leaves = opens - 0.75;
  const birdLong = 1.6 + leaves - lands + 1.4;
  marks.push({
    z: GATE.near - 17.5, t: lands - 1.6, until: leaves + 1.4, long: birdLong,
    draw: (pen, k) => {
      const t = lands - 1.6 + k * birdLong;
      const [on, off] = [clamp((t - lands + 1.6) / 1.6), clamp((t - leaves) / 1.4)];
      const away2 = on < 1 ? (1 - on) ** 1.6 : off ** 1.5;
      const hop = max(0, sin((t - lands) * 1.7) - 0.93) * 60 * (on >= 1 && !off);
      const x = gx + 92 + away2 * (on < 1 ? 760 : 520);
      const y = gy - 30 - away2 * 430 - hop + (on < 1 ? 40 * sin(on * PI) : 0);
      cast.bird(pen, x, y, { flap: on < 1 || off ? sin(t * 26) : null, dir: on < 1 || sin((t - lands) * 0.8) > 0.2 ? -1 : 1, t });
    },
  });
  // He sees it through, then walks home.
  zach.face(opens + 1.6, -1);
  zach.go(opens + 1.7, [[1690, 40]], { v: 660 });
  kiosk.go(opens + 0.75, [[APP, LANE]], { by: opens + 2.75, ramp: 0.4 });
  maker.go(opens + 0.75, [[APP - aside, LANE]], { by: opens + 2.75, ramp: 0.4 });
  maker.hand(1, opens + 2.85, null, 0.3).hand(0, opens + 2.85, null, 0.3);
  // Both wait beside the lane, clear of the arches and of whoever comes by.
  maker.go(opens + 3.0, [[2540, LANE], [2480, 254]], { v: 330 });
  maker.face(maker.free, 0.7);
  runner.go(opens + 1.25, [[2262, 40], [2292, 110], [2335, 254]], { v: 350 });
  runner.face(runner.free, 0.7);

  /* ---------- looking after it ---------- */
  const outAt = s("down", 0.1);
  const onAt = s("well", 1.2);
  const light = (t) => {
    if (t < opens + 2.7) return 0;
    if (t < outAt) return soft((t - opens - 2.7) / 0.4);
    if (t < onAt) return t < outAt + 0.5 ? (Math.floor((t - outAt) * 14) % 2 ? 0.7 : 0.1) : 0;
    return t < onAt + 0.4 ? (Math.floor((t - onAt) * 12) % 2 ? 0.3 : 1) : 1;
  };
  const left = APP - 146;
  const right = APP + 150;
  const ahead = APP - 10;
  dog.show(s("round", 0.4));
  dog.go(s("round", 0.42), [[left, 38]], { v: 640 });
  const look = [s("round", 2.45), s("round", 3.75), s("round", 5.5), s("round", 7.0)];
  dog.feel(look[0] - 0.15, look[0] + 0.8, { nose: 1, sit: 1 });
  dog.go(look[0] + 0.85, [[ahead, 38]], { v: 330 });
  dog.feel(look[1] + 0.05, look[1] + 1.0, { nose: 0.3 });
  dog.go(look[1] + 1.05, [[right, 38]], { v: 300 });
  dog.face(dog.free, -1);
  dog.feel(look[2], look[2] + 0.75, { nose: 0.7 });
  dog.go(look[2] + 0.8, [[left, 38]], { by: look[3] + 0.3 });
  dog.face(dog.free - 0.1, 1);
  const bark = (from, to) => heard.barks.push({ from, to }) && dog.feel(from, to, { bark: (t) => max(0, sin((t - from) * 15)) * (((t - from) * 1.6) % 1 < 0.62 ? 1 : 0), nose: 0.6 }, 0.05);
  // Round again: no answer. It looks, and goes to tell Zach.
  dog.feel(s("round", 8.1), s("down", 0.4), { nose: 0.4 });
  dog.feel(s("down", 0.4), e("down", -0.1), { nose: 1, sit: 1 });
  dog.go(e("down", -0.1), [[900, 38], [700, 112], [20, 108]], { by: s("tell", 2.9), stride: 140, ramp: 0.35 });
  bark(s("tell", 2.85), s("tell", 4.1));
  dog.feel(s("tell", 4.2), s("cause", 5), { sit: 1, nose: 0.5 });
  zach.jump(s("round", 3), ...HOME);
  zach.face(s("round", 3), 0.7);
  pot.lie(s("round", 3), potPlace);
  zach.hand(0, s("round", 3), null, 0.01).hand(1, s("round", 3), null, 0.01);
  zach.feel(s("tell", 2.7), s("tell", 4), { look: [0.8, 0.9], nod: 1.2 });
  dip(s("cause", -0.06));
  fixer.show(s("round", 3)).face(s("round", 3), 1);
  sendOff(s("cause", 0.35), slips[1], fixer);
  zach.face(s("cause", 2.7), 0.8);
  fixer.go(s("cause", 2.35), [[-300, LANE], [200, LANE], [268, 192]], { v: 580 });
  const lanternOn = hung(HOOK.lantern, 20);
  const lit = (t) => clamp((t - lanternTaken - 0.1) / 0.3) * (t < s("fix", 1) ? 1 : 0);
  const lanternTaken = fixer.free + 0.2;
  const lantern = new Thing("lantern", [-20, 20, -53, 4, -18, 18], (pen, t, pose) => cast.lantern(pen, t > lanternTaken && t < onAt + 1 ? max(lit(t), 0.8) : 0, pose ? 0.1 * sin(t * 6) : 0)).lie(0, lanternOn);
  take(fixer, 1, lantern, lanternTaken, [70, 128], { reach: 0.25, back: 0.25 });
  fixer.go(lanternTaken + 0.15, [[430, LANE], [780, LANE]], { v: 560 });
  fixer.jump(fixer.free + 0.05, 2590, LANE);
  fixer.go(fixer.free, [[APP - aside - 14, LANE]], { v: 430 });
  /** Past the gate post the light comes round to our side of the app. */
  const pastGate = (from) => fixer.when(fixer.walks.at(-1), 2660 - from);
  fixer.hand(1, pastGate(2590), [60, 128, 66], 0.2);
  const there = fixer.free - 0.4;
  // The light goes in front of the app, never into it.
  fixer.hand(1, there + 0.55, (t) => ({ x: APP - 54, h: 34 + 205 - 2 + 2 * sin(t * 3), z: 84 }), 0.4);
  fixer.feel(there + 0.7, s("fix", 0), { look: [1, -0.5], mood: -0.3 });
  // It writes the fix on a new tag.
  const wrote = s("fix", 0.1);
  const newTag = new Thing("the fix", [-15, 15, -22, 22, -3, 3], (pen, t) => cast.tagShape(pen, 0, -12, 1.15, -0.06, Math.floor(1.4 + 2.6 * clamp((t - wrote) / 0.7)), t < wrote + 0.5), { from: wrote, over: true }).go(wrote, fixer, 0);
  fixer.hand(1, s("fix", -0.35), [70, 100, 66], 0.3);
  fixer.hand(0, s("fix", -0.3), [-66, 134], 0.3);
  fixer.feel(s("fix", 0), s("fix", 0.9), { look: [-0.9, 0.4] });
  fixer.jump(s("fix", 1.15), 1290, LANE);
  fixer.hand(0, s("fix", 1.1), [-66, 138], 0.05);
  fixer.go(s("fix", 1.15), [[APP - aside, LANE]], { by: s("well", 0.4), ramp: 0.2 });
  fixer.hand(1, s("fix", 1.15), [70, 104], 0.01);
  const hang = { x: APP + 31, h: 34 + 205 - 66, z: 104 };
  fixer.hand(1, pastGate(1290), [66, 92, 66], 0.2);
  newTag.until = s("well", 1.0);
  fixer.hand(0, s("well", 0.2), [24, 160, 56], 0.3).hand(0, s("well", 0.51), { ...hang, x: APP - 60, z: 98 }, 0.38).hand(0, s("well", 1.05), null, 0.35);
  fixer.feel(onAt, s("well", 4), { mood: 1, look: [0.8, -0.4] });
  // What it finds, drawn large beside the app for as long as the light is on it.
  const [noteX, noteY] = [APP + 78, -466];
  marks.push({ z: 30, t: there + 0.4, until: s("fix", 1.0), long: 1.1, draw: (pen) => cast.bigTag(pen, noteX, noteY) });
  things.push(lantern, newTag);
  for (const t of [hammer, toolbox, spyglass, scales, lantern]) t.from = T.reveal - 0.1;
  pageB.until = s("round", 3);
  // And round comes the check.
  dog.jump(s("well", 0.6), 1840, 38);
  dog.face(s("well", 0.6), 1);
  dog.go(s("well", 0.65), [[right + 20, 38]], { by: s("well", 2.75) });
  dog.face(s("well", 2.75), -1);
  dog.feel(s("well", 2.8), s("well", 3.3), { nose: 1 });
  bark(s("well", 3.1), s("well", 4.1));
  for (const who of [maker, runner]) {
    who.feel(outAt + 0.4, s("tell", 1), { look: [1, -0.1], mood: -0.8 });
    who.feel(onAt + 0.2, length, { look: [0.9, -0.2], mood: 1 });
  }
  dog.feel(s("well", 4.15), length, { sit: 1, nose: 0.7 });

  // Until then she mends on.
  const mending = [s("fail", 0), opens - 0.6];
  rosa.hand(0, mending[0] - 0.4, { x: 3312, h: COUNTER.high + 18, z: 160 }, 0.3).hand(0, mending[1], null, 0.4);
  rosa.hand(1, mending[0] - 0.4, (t) => ({ x: 3350, h: COUNTER.high + 66 + 26 * (sin(t * 0.9) > -0.35 ? Math.abs(sin(t * 6)) : 0.4), z: 165 }), 0.3).hand(1, mending[1], null, 0.4);
  rosa.hold(1, mending[0], mending[1] + 0.1, (pen) => {
    pen.push(-26, 10, -1.2, 0.7);
    drawHammer(pen);
    pen.pop();
  });
  rosa.hand(1, opens + 2.9, (t) => [78 + 9 * sin(t * 12), 258], 0.4).hand(1, opens + 4.5, null, 0.4);
  rosa.feel(opens + 2.7, outAt, { mood: 1, look: [-0.8, 0.1] });
  rosa.face(opens + 2, -0.8);
  rosa.feel(outAt + 0.3, onAt, { mood: -0.9, look: [-0.9, 0.1] });
  rosa.feel(onAt + 0.3, length, { mood: 1, look: [-0.6, -0.2] });
  rosa.hand(1, onAt + 0.4, (t) => [80 + 9 * sin(t * 12), 262], 0.4).hand(1, onAt + 2.6, null, 0.4);

  /* ---------- everybody's place in the whole drawing ---------- */
  put(scout, 1, spyglass, s("choose", 1.0), spyOn);
  spyglass.keys.sort((a, b) => a.t - b.t);
  scout.go(s("choose", 2.4), [[-560, LANE], [-590, 200], [-1010, 200], [-1100, LANE], [-1480, LANE]], { v: 300 });
  scout.face(scout.free, 0.4);
  critic.face(s("choose", 0.1), 0.4);
  hammer.lie(e("read", 2), hammerOn);
  toolbox.lie(e("read", 2), boxOn);
  zach.hand(1, s("name", -1.2), (t) => [86 + 12 * sin(t * 11), 306], 0.5).hand(1, length + 1, null);
  zach.feel(s("worth", 1), length + 1, { mood: 1 });
  zach.face(s("worth", 1), 0.2);

  /* ---------- doors, bars and the gate ---------- */
  for (const t of things) t.settle();
  const walkers = [zach, maker, runner, scout, critic, fixer, dog, Object.assign(kiosk, { seen: (t) => t > away - 1 })];
  // Somebody with a thing in hand takes up more room than somebody without.
  for (const who of walkers) {
    who.reach = (t) => {
      const wide = [who.half, who.half];
      for (const thing of things) {
        const k = thing.key(t);
        const p = k?.actor === who ? thing.at(t) : who === maker && thing === easel && t > s("small", 0) && t < setEasel ? easel.at(t) : null;
        if (!p) continue;
        const { x } = who.at(t);
        wide[0] = max(wide[0], x - p.x - thing.box[0]);
        wide[1] = max(wide[1], p.x + thing.box[1] - x);
      }
      return wide;
    };
    // A door opens for those who go through it, not for those who stand near it: 1 to the right, -1 to the left, else 0.
    who.through = (x, t) => {
      for (const { t: from, long, way } of who.walks) {
        if (t < from - 0.5 || t > from + long + 0.05) continue;
        const i = way.findIndex((p, n) => n && (p[0] - x) * (way[n - 1][0] - x) < 0);
        if (i > 0) return way[i][0] > x ? 1 : -1;
      }
      return 0;
    };
  }
  const doorZone = (x) => (way) => (way > 0 ? [x + 34, x + 158] : [x - 158, x - 34]);
  const span = { near: DOOR.near + 2, far: DOOR.far + 8 };
  const doors = [
    { id: "left door", x: SHED.left - 9, open: openings(walkers, doorZone(SHED.left - 9), length, { ...span, x: SHED.left - 9 }) },
    { id: "right door", x: SHED.right + 9, open: openings(walkers, doorZone(SHED.right + 9), length, { ...span, x: SHED.right + 9 }) },
  ];
  // The leading hand pushes the door.
  for (const d of doors) {
    for (const who of [zach, maker, runner, scout, critic, fixer]) {
      for (const w of who.walks) {
        if (w.jump) continue;
        for (let i = 1; i < w.way.length; i++) {
          const [a, b] = [w.way[i - 1][0], w.way[i][0]];
          const way = b > a ? 1 : -1;
          const meet = d.x - way * 118;
          if ((a - meet) * (b - meet) > 0 || (a - d.x) * (b - d.x) > 0) continue;
          let [lo, hi] = [who.when(w, w.sums[i - 1]), who.when(w, w.sums[i])];
          for (let n = 0; n < 20; n++) {
            const m = (lo + hi) / 2;
            if ((who.at(m).x - meet) * way < 0) lo = m;
            else hi = m;
          }
          const hand = way > 0 ? 1 : 0;
          const before = who.hands[hand].findLast((k) => k.t <= lo);
          if (who.holds.some((h) => h.i === hand && lo < h.b && lo + 0.5 > h.a) || before?.target) continue;
          who.hand(hand, lo - 0.22, (t) => {
            const k = d.open(t) * (PI / 2);
            return { x: d.x + way * (78 * sin(k) - 10), h: 126, z: DOOR.far - 78 * cos(k) };
          }, 0.22);
          who.hand(hand, lo + 0.34, null, 0.3);
        }
      }
    }
  }
  const lane = { near: 90, far: 210 };
  const bars = ARCHES.map((a, i) => {
    const f = openings([kiosk, maker, fixer].map((m) => (m === fixer ? m : Object.create(m, {}))), () => [a.x - 24, a.x + 24], length, { ...lane, before: 0.3, after: 0.35 });
    // The kiosk's first try at the last arch: the bar stays down.
    return Object.assign((t) => f(t), { spans: f.spans, i });
  });
  const gateLeaf = (t) => soft((t - opens - 0.4) / 0.6);
  /** When each check is ticked, for the app and then for the fix. */
  const passed = ARCHES.map((a, i) => {
    const cross = (m, from) => {
      for (let t = from; t < length; t += 1 / 60) if (m.at(t).x > a.x - 60) return t;
      return length;
    };
    return { app: cross(kiosk, roll), fix: cross(fixer, s("fix", 1.15)), i };
  });
  passed[4].app = mend + 0.85;
  ARCHES.forEach((_, i) => {
    const [bx, by] = tickAt(i);
    marks.push({ z: 73, t: passed[i].app, until: s("round", 4), long: 0.3, draw: (pen, k) => cast.tick(pen, bx, by, 34, k, 0, 6) });
    marks.push({ z: 73, t: passed[i].fix, long: 0.25, draw: (pen, k) => cast.tick(pen, bx, by, 34, k, 0, 6) });
  });
  const [fx, fy] = tickAt(4);
  marks.push({ z: 73, t: broke, until: mend + 0.75, long: 0.35, draw: (pen, k) => cast.cross(pen, fx, fy, 24, k, 0, 5) });

  /* ---------- the camera ---------- */
  const shots = [
    [0, 3345, 1.28], [s("tags", 0), 3335, 1.32], [s("tags", 3.2), 3318, 1.42], [e("tags", -0.6), 3290, 1.36], [s("big", 0.9), 3040, 0.76], [e("big", 0), 3030, 0.74],
    [s("look", 2.0), 70, 0.78], [s("look", 5.6), 40, 0.8], [s("who", 0.6), -70, 1.28], [s("who", 2.6), -70, 1.3], [s("who", 4.2), 0, 0.92], [s("tools", 2.0), 0, 0.94], [e("tools", -0.6), 0, 0.98],
    [s("red", 0.9), -120, 1.85], [e("red", 0.1), -130, 1.8], [s("pick", 1.6), -190, 1.6], [s("read", 0.2), -300, 1.35], [first - 0.3, -1330, 1.02], [first + 1.3, -1640, 1.05], [both + 0.1, -1840, 1.5], [s("bring", 2.5), -1830, 1.5],
    [s("bring", 5.3), -1020, 1.15], [s("ask", 0.1), -720, 1.02], [s("ask", 2.4), -985, 1.5], [e("ask", 0), -950, 1.6], [s("advise", 1.6), -900, 1.5], [s("advise", 2.2), -850, 1.35], [s("choose", -0.5), -230, 1.5], [s("choose", 0.7), -150, 1.8], [e("choose", 0.3), -150, 1.8],
    [s("small", 2.2), 640, 0.98], [s("small", 4.2), 930, 1.1], [s("mark", 0.1), 1080, 1.42], [s("mark", 2.2), 1290, 1.4], [s("send", 0.6), 1480, 1.35], [s("send", 1.7), 1520, 1.2], [s("send", 3.4), 1400, 1.08], [s("stop", 1.7), 1180, 1.3], [passAt, 1300, 1.3], [passAt + 0.6, 1300, 1.28],
    [lift + 0.1, 470, 1.05], [onCart - 1.5, 900, 1.1], [onCart + 0.5, 1195, 1.55], [e("parts", 0), 1195, 1.5], [roll + 1.5, 1560, 1.02], [s("checks", 5.4), 2100, 1.05], [s("checks", 6.3), 2150, 1.45], [mend + 1, 2150, 1.45], [s("gate", 1.4), 2490, 1.08], [s("honest", 0.6), 2610, 1.0], [s("honest", 2.4), 2640, 1.02], [e("honest", 0), 2660, 1.3],
    [opens, 2640, 1.36], [opens + 0.9, 2650, 1.28], [opens + 2.8, 2940, 1.08], [s("round", 2), 2950, 1.12], [e("round", 0), 2950, 1.16], [e("down", 0.1), 2930, 1.3], [s("tell", 0.4), 2850, 1.25], [s("tell", 1.55), 1500, 0.9], [s("tell", 2.85), -40, 1.22], [s("cause", 0.5), -110, 1.4], [s("cause", 2.3), -100, 1.3], [lanternTaken, 250, 1.35], [lanternTaken + 0.55, 520, 1.3],
    [there + 0.35, APP + 10, 1.32], [s("fix", 0.65), APP - 10, 1.3], [s("fix", 1.45), 1540, 1.1], [e("fix", 0), 2330, 1.05], [s("well", 0.7), 2895, 1.25], [s("well", 2.4), 2935, 1.16], [e("well", 0.2), 2935, 1.18], [s("worth", 3.9), 915, 0.255], [length, 915, 0.25],
  ];
  shots.forEach((k, i) => {
    if (i && k[0] <= shots[i - 1][0]) throw new Error(`camera: ${k} is not after ${shots[i - 1]}`);
  });
  const camX = glide(shots.map(([t, x]) => [t, x]));
  const camZ = glide(shots.map(([t, , z]) => [t, Math.log(z)]));
  const wide = keys([s("worth", 0), 0], [s("worth", 3.9), 1]);
  const camera = (t) => ({ x: camX(t), zoom: Math.exp(camZ(t)), y: lerp(812, 790, wide(t)) });

  return {
    length, T, L, s, e, heard, people, things, marks, replies, doors, bars, gateLeaf, camera, light, lock, add, kiosk, kioskLift, roll, passed, onCart, broke, mend, opens, look, outAt, onAt, wrote, away, lift, zach, dog, fixer, maker, runner, lantern, there,
    /** The app: what is on it, by the second. */
    app: (t) => ({ light: light(t), broken: lock(t), tagK: t > opens - 20 ? t : 0, tagBlank: t > outAt && t < s("well", 1.0), awning: part(t, add.awning, 0.55), sign: part(t, add.sign, 0.5), lamp: part(t, add.lamp, 0.4) }),
    cart: { from: lift + 0.6, long: 0.9 },
    hides: { template: 0 },
    leafPage,
  };
}

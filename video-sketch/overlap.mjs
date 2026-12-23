/**
 * Checks every frame of the film, and the moment half-way to the next, for anything that passes through anything
 * solid. People, agents, the dog, the app, its cart and whatever is carried are boxes in the drawing's own space
 * (x along the page, h up, z away from us); walls, posts, tables and trees come from place.js; door leaves, bars and
 * the gate are followed as they swing. The boxes were measured from the drawings (body, hands and feet apart, hands and
 * feet following their swing); the stills around every door and hand-over are what checks the boxes themselves.
 *
 * It also follows every mark Zach paints: he and his brush must be drawn before the surface, and the paint must end at
 * the tip of the brush, from the first touch to the last. A mark on a page, a card or a sign must lie wholly on it, with
 * a margin, for as long as it is seen.
 *
 * node overlap.mjs   exits with 1 when something overlaps that isn't on the list of meant contacts, or a mark is wrong.
 */
import { narrate } from "./narration.mjs";
import { direct } from "./stage/beats.js";
import { foot } from "./stage/cast.js";
import { crook, Pen, RED } from "./stage/ink.js";
import { CART, DOOR, GATE, LANE, solids } from "./stage/place.js";

const RATE = 60;
/** How far, in units (a person is 370 high), two boxes may touch before it counts: drawn lines are about this thick. */
const SKIN = 3;
const { abs, cos, max, min, PI, sin } = Math;
const lerp = (a, b, k) => a + (b - a) * k;

/**
 * Touching on purpose, by name. A hand on a thing it is taking or putting down, and two hands as a thing goes from one
 * to the other, are found by the story itself (`handling`); these are the rest.
 */
const MEANT = [
  ["hand", /^(maker|runner|fixer|scout|critic|zach): (left|right) hand$/, /^(left|right) door$/, "pushes the door open"],
  ["hinge", /door$/, /wall, far part$/, "the door hangs on the wall"],
  ["paint", /^brush$/, /^(pot of red|job slip|the good page|the limits card|stool \d with its jar)$/, "dips into the paint, or marks the paper or the glass"],
  ["dip", /^zach: right hand$/, /^pot of red$/, "takes the brush out of the pot, puts it back, or takes the pot along"],
  ["pan", /page$/, /^scales$/, "lies on a pan of the scales"],
  ["pan", /^(critic: (left|right)|scout: left) hand$/, /^scales$/, "lays a page on a pan or takes it off"],
  ["pages", /page$/, /page$/, "one page on the other, in one hand"],
  ["pages", /^zach: left hand$/, /^the refund page$/, "takes the report off the letter behind it"],
  ["box", /page$/, /^dropped box$/, "drops into the box"],
  ["notes", /^note/, /^note/, "a fan of notes in one hand"],
  ["easel", /^maker: (left|right) hand$/, /^web page on its easel$/, "carries it"],
  ["app", /^(maker|runner): (left|right) hand$/, /^the app$/, "carries it, builds on it or pushes it", (t) => t > film.lift - 0.5],
  ["cart", /^the app$/, /^the cart$/, "stands on it"],
  ["note", /^note \d$/, /^runner: right hand$/, "the fan of notes is in that hand"],
  ["shoe", /^Rosa's shoe$/, /^the tag that falls$/, "the tag is tied to the shoe"],
  ["shoe", /^rosa: left hand$/, /^Rosa's (shoe|boot)$/, "holds the shoe while she mends it"],
];

const { scenes } = await narrate();
const film = direct(scenes);

/** The boxes of somebody at t: [part, x0, x1, h0, h1, z0, z1]. */
function body(who, t) {
  const { x, z, speed, phase, stride } = who.at(t);
  const moving = min(1, speed / 110);
  const s = who.dir(t) < 0 ? -1 : 1;
  const box = (part, a, b, h0, h1, d) => [part, x + a, x + b, h0, h1, z - d, z + d];
  if (who.id === "watchdog") {
    const [a, b] = [-70, 96].map((v) => v * s);
    return [box("body", min(a, b), max(a, b), 0, 128, 14)];
  }
  const hanging = [0, 1].filter((i) => !((who.arm(i, t)?.grip ?? 0) >= 0.5)).map((i) => {
    // They swing as they walk; see person() and agent() in cast.js.
    const person = SHOULDER[who.id];
    const swing = moving * (person ? 34 : 20) * sin(phase * PI) * s * (i ? -1 : 1);
    const hand = (i ? 1 : -1) * (person ? 45 : 57) + swing;
    return person ? box("arm", hand - 15, hand + 15, 84, 125, 9) : box("arm", hand - 14, hand + 14, 22, 60, 9);
  });
  if (SHOULDER[who.id]) {
    const [chest, top] = who.id === "zach" ? [262, 376] : [242, 330];
    return [box("body", -44, 44, 30, chest, 22), box("head", -48, 48, chest, top, 20), ...[0, 1].map((i) => {
      const [fx] = foot(phase, i, stride, i ? 20 : -20, moving, 26);
      return box("feet", fx - (s > 0 ? 14 : 29), fx + (s > 0 ? 29 : 14), 0, 30, 14);
    }), ...hanging];
  }
  return [box("body", -48, 48, 0, 112, 24), box("hat", -60, 60, 112, 178, 24), ...hanging];
}
const SHOULDER = { zach: [35, 236], rosa: [31, 216] };
const ARM = { zach: 53, rosa: 49 };
/** The arm that reaches for something, as small boxes from the elbow to the hand. */
function arms(who, t) {
  if (who.id === "watchdog") return [];
  const place = who.at(t);
  return [0, 1].flatMap((i) => {
    const arm = who.arm(i, t, place);
    if (!arm || arm.grip < 0.5) return [];
    const [sx, sh] = SHOULDER[who.id] ?? [43, 116];
    const z = arm.at ? arm.at[2] : place.z;
    // Where the hand is, seen from its own depth.
    const hand = arm.at ? [arm.at[0] - place.x, arm.at[1]] : arm.on;
    const from = [(i ? 1 : -1) * sx, -sh];
    const long = ARM[who.id] ?? 48;
    const elbow = crook(from, [hand[0], -hand[1]], long, i);
    const name = `${i ? "right" : "left"} hand`;
    return [0, 0.25, 0.5, 0.75, 1].map((k) => {
      const [x, h, d] = [place.x + lerp(elbow[0], hand[0], k), lerp(-elbow[1], hand[1], k), lerp((place.z + z) / 2, z, k)];
      return [name, x - 5, x + 5, h - 5, h + 5, d - 4, d + 4];
    });
  });
}
/** A leaf that swings, as a row of short posts. */
const leaf = (name, x, hinge, wide, way, k, h0, h1) => {
  const a = (k * PI) / 2;
  return Array.from({ length: 16 }, (_, i) => {
    const u = ((i + 0.5) / 16) * wide;
    const [px, pz] = [x + way * u * sin(a), hinge - u * cos(a)];
    return [name, px - 4, px + 4, h0, h1, pz - 4, pz + 4];
  });
};

/** Everything at t: { id, boxes, fixed, holder }. */
const still = solids().map(({ name, box }) => ({ id: name, fixed: true, boxes: [["", ...box]] }));
function stageAt(t) {
  // The checks and the gate are drawn when the story gets to them.
  const list = still.filter(({ id }) => t > (/ arch, /.test(id) ? film.T.arches : /^gate/.test(id) ? film.T.gate : 0));
  for (const who of film.people) if (who.seen(t)) list.push({ id: who.id, who, boxes: body(who, t) }, ...group(arms(who, t), who));
  for (const thing of film.things) {
    const p = thing.at(t);
    if (!p) continue;
    // As large as it is drawn at this moment, and as deep as it says it is.
    const key = thing.key(t);
    const [x, h, z] = (key.actor && key.actor.arm(key.i, t)?.at) || [p.x, p.h, p.z];
    const pen = new Pen(1);
    thing.draw(pen, t, p.by ? p.by.pose(t) : undefined);
    const [a, b, c, d] = pen.box;
    list.push({ id: thing.id, thing, holder: p.by, boxes: [["", x + a + 2, x + c - 2, h - d + 2, h - b - 2, z + thing.box[4], z + thing.box[5]]] });
  }
  const app = film.kiosk.at(t);
  const lift = film.kioskLift(t);
  if (t > film.T.reveal) list.push({ id: "the app", boxes: [["", app.x - 65, app.x + 65, lift, lift + (film.app(t).awning ? 262 : 205), app.z - 40, app.z + 40]] });
  if (t > film.cart.from) {
    const x = t < film.roll ? CART.yard : app.x;
    list.push({ id: "the cart", boxes: [["", x - CART.half, x + CART.half, 0, CART.deck - 0.1, CART.near, CART.far]] });
  }
  if (t > film.T.shed) for (const d of film.doors) list.push({ id: d.id, leaf: true, boxes: leaf("", d.x, DOOR.far, DOOR.far - DOOR.near, d.open.way(t), d.open(t), 4, DOOR.high - 6) });
  if (t > film.T.arches) film.bars.forEach((bar, i) => {
    const h = lerp(132, 330, bar(t));
    list.push({ id: `bar ${i + 1}`, leaf: true, boxes: [["", ARCH_X(i) - 4, ARCH_X(i) + 4, h - 7, h + 7, 88, 212]] });
  });
  if (t > film.T.gate) list.push({ id: "the gate", leaf: true, boxes: leaf("", GATE.x, GATE.far - 2, GATE.far - GATE.near - 4, 1, film.gateLeaf(t), 12, 176) });
  return list;
}
const ARCH_X = (i) => 1500 + 172 * i;
function group(boxes, who) {
  const by = new Map();
  for (const b of boxes) by.set(b[0], [...(by.get(b[0]) ?? []), b]);
  return [...by].map(([name, list]) => ({ id: `${who.id}: ${name}`, hand: who, boxes: list }));
}
/** How deep two sets of boxes are in each other: the least of the three overlaps, or 0. */
function depth(a, b) {
  let deep = 0;
  for (const p of a.boxes) for (const q of b.boxes) deep = max(deep, min(min(p[2], q[2]) - max(p[1], q[1]), min(p[4], q[4]) - max(p[3], q[3]), min(p[6], q[6]) - max(p[5], q[5])));
  return deep;
}

/** A hand and the thing it takes or lets go just now, or two hands with a thing between them. */
const HANDS = 0.75;
const changes = film.things.flatMap((thing) => thing.keys.map((k, n) => ({ t: k.t, thing, who: [thing.keys[n - 1]?.actor, k.actor].filter(Boolean) })));
function handling(a, b, t) {
  const now = changes.filter((c) => abs(c.t - t) < HANDS);
  const does = (hand, o) => hand.hand && now.some((c) => c.who.includes(hand.hand) && (c.thing === o.thing || (c.who.includes(o.hand) && c.who[0] !== c.who[1])));
  return does(a, b) || does(b, a);
}
/** Whether any of the place where two things meet is in the picture. */
function inPicture(a, b, t) {
  const cam = film.camera(t);
  const [x0, x1] = [cam.x - 960 / cam.zoom, cam.x + 960 / cam.zoom];
  return a.boxes.some((p) => b.boxes.some((q) => {
    const [l, r] = [max(p[1], q[1]), min(p[2], q[2])];
    const [n, f] = [max(p[5], q[5]), min(p[6], q[6])];
    return l < r && n < f && r + 0.45 * f > x0 && l + 0.45 * n < x1;
  }));
}

const found = new Map();
const touched = new Map();
let unseen = 0;
let moments = 0;
/** Somebody who is moved to another place must be out of the picture before and after, or they seem to vanish. */
const inView = (x, z, t) => {
  const cam = film.camera(t);
  return Math.abs(x + 0.45 * z - cam.x) < 960 / cam.zoom + 90;
};
const vanished = [];
for (const who of Object.values(film.people)) for (let n = 1; n <= film.length * RATE; n++) {
  const [t0, t1] = [(n - 1) / RATE, n / RATE];
  if (t0 < who.from) continue;
  const [a, b] = [who.at(t0), who.at(t1)];
  if (Math.abs(b.x - a.x) > 60 && (inView(a.x, a.z, t0) || inView(b.x, b.z, t1))) vanished.push(`${who.id} at ${t1.toFixed(2)}: ${a.x.toFixed(0)} to ${b.x.toFixed(0)}`);
}
let pairs = 0;
for (let n = 0; n <= film.length * RATE; n++) {
  const t = n / RATE;
  const list = stageAt(t);
  moments++;
  // A broken place compares as "no overlap", so it must stop the check, not pass it.
  const broken = list.find((o) => o.boxes.some((b) => b.slice(1).some((v) => !Number.isFinite(v))));
  if (broken) throw new Error(`${broken.id} has no proper place at ${t.toFixed(2)} s`);
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const [a, b] = [list[i], list[j]];
    if (a.fixed && b.fixed) continue;
    // Somebody's own arms, and what they hold, belong to them.
    const owner = (o) => o.who ?? o.hand ?? o.holder;
    if (owner(a) && owner(a) === owner(b)) continue;
    pairs++;
    const deep = depth(a, b);
    if (deep <= SKIN) continue;
    if (!inPicture(a, b, t)) {
      unseen++;
      continue;
    }
    const key = `${a.id} | ${b.id}`;
    const into = handling(a, b, t) ? touched : found;
    const f = into.get(key) ?? { a: a.id, b: b.id, spans: [], deep: 0 };
    const last = f.spans.at(-1);
    if (last && t - last[1] < 1.5 / RATE + 0.001) last[1] = t;
    else f.spans.push([t, t]);
    f.deep = max(f.deep, deep);
    into.set(key, f);
  }
}
const why = (f) => MEANT.find(([, p, q, , when]) => (!when || f.spans.every(([a]) => when(a))) && ((p.test(f.a) && q.test(f.b)) || (p.test(f.b) && q.test(f.a))))?.[3];
const show = (f) => `${f.a} × ${f.b}: ${f.deep.toFixed(0)} deep at ${f.spans.slice(0, 6).map((s) => s.map((v) => v.toFixed(2)).join("–")).join(", ")}${f.spans.length > 6 ? ` and ${f.spans.length - 6} more` : ""}`;
const all = [...found.values()];
const meant = all.filter(why);
const wrong = all.filter((f) => !why(f));
console.log(`${moments} moments (${RATE} a second), ${pairs} pairs looked at`);
console.log(`Overlaps outside the picture: ${unseen} moments`);
console.log(`\nTaken, put down or handed over: ${touched.size}`);
for (const f of touched.values()) console.log(`  ${show(f)}`);
console.log(`\nOther meant contacts: ${meant.length}`);
for (const f of meant) console.log(`  ${show(f)}\n     ${why(f)}`);
console.log(`\nOverlaps that are not meant: ${wrong.length}`);
for (const f of wrong) console.log(`  ${show(f)}`);
console.log(`\nMoved while in the picture: ${vanished.length}`);
for (const v of vanished) console.log(`  ${v}`);

/**
 * The paint itself, from what is drawn: the red strokes of each mark, cut off where the drawing cuts them off. Its wet
 * end may be no further from the tip than the line is thick, and paint that is there stays there.
 */
const CLOSE = 5;
const astray = [];
const bad = (u, what) => astray.push(`${u.toFixed(2)}: ${what}`);
console.log(`\nPainted by hand: ${film.painted.length}`);
for (const mark of film.painted) {
  const { t, long, on, draw, reach, away, front } = mark;
  const at = (u) => {
    const pen = new Pen(1);
    draw(pen, u);
    return pen.ops.filter((op) => op.upto > 0).map(({ line, upto, w }) => {
      const last = (line.length / 2 - 1) * upto;
      const m = min(line.length / 2 - 2, Math.floor(last));
      return { w, upto, end: [0, 1].map((i) => lerp(line[2 * m + i], line[2 * m + 2 + i], last - m)) };
    });
  };
  let [far, frames, share] = [0, 0, 0];
  const until = min(away, t + long + 1);
  for (let n = Math.ceil((t - reach) * RATE); n < until * RATE; n++) {
    const u = n / RATE;
    if (!(film.drawnAt(film.zach, u) < film.drawnAt(front, u))) bad(u, "Zach is drawn behind what he paints");
    const strokes = at(u);
    if (u <= t && strokes.length) bad(u, "paint before the brush touches");
    const sum = strokes.reduce((a, s) => a + s.upto, 0);
    if (sum < share) bad(u, "paint goes away again");
    share = sum;
    const wet = strokes.at(-1);
    if (u <= t || !wet || wet.upto >= 1) continue;
    const [ox, oy] = on(u);
    const [tx, ty] = film.tipAt(u);
    const gap = Math.hypot(ox + wet.end[0] - tx, oy + wet.end[1] - ty);
    far = max(far, gap);
    frames++;
    if (gap > CLOSE) bad(u, `the paint ends ${gap.toFixed(1)} from the tip`);
  }
  if (!frames) bad(t, "no paint seen under way");
  if (at(t + long + 0.05).some((s) => s.upto < 1)) bad(t + long, "not finished when the brush leaves");
  console.log(`  ${t.toFixed(2)}–${(t + long).toFixed(2)}: ${frames} moments with wet paint, its end at most ${far.toFixed(1)} from the tip`);
}
// The brush changes from the pot to the hand, and back, only where the hand is.
for (const [out, back] of film.brushOut) {
  for (const u of [out, back - 0.001].filter((v) => v < film.length)) {
    const { x, h, z } = film.inPot(u);
    const hand = film.zach.arm(1, u)?.at;
    const gap = hand ? Math.hypot(hand[0] - x, hand[1] - h, hand[2] - z) : Infinity;
    if (gap > CLOSE) bad(u, `the hand is ${gap.toFixed(0)} from the pot when the brush leaves it or goes back`);
  }
}
/**
 * How far the paint stays inside the paper it is on: from the edge of each red line, at its full width and with the most
 * the hand wobbles, to the inner side of the outline. The largest bare shape a thing draws is its paper.
 */
const MARGIN = 3;
const WOBBLE = 1.6;
const area = (p) => abs(p.reduce((sum, [x, y], i) => sum + x * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * y, 0)) / 2;
const inside = (p, [x, y]) => p.reduce((is, [ax, ay], i) => {
  const [bx, by] = p[(i + 1) % p.length];
  return ay > y !== by > y && x < ax + ((bx - ax) * (y - ay)) / (by - ay) ? !is : is;
}, false);
const toEdge = (p, [x, y]) => min(...p.map(([ax, ay], i) => {
  const [dx, dy] = [p[(i + 1) % p.length][0] - ax, p[(i + 1) % p.length][1] - ay];
  const k = min(1, max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - ax - k * dx, y - ay - k * dy);
}));
const room = (paper, outline, strokes) => min(...strokes.flatMap(({ line, upto, w, calm }) =>
  Array.from({ length: Math.ceil((line.length / 2 - 1) * upto) + 1 }, (_, i) => {
    const spot = [line[2 * i], line[2 * i + 1]];
    return (inside(paper, spot) ? 1 : -1) * toEdge(paper, spot) - w / 2 - WOBBLE * calm - outline;
  })));
console.log(`\nHow far the paint stays inside its paper (at least ${MARGIN}):`);
const papers = new Map(film.painted.map((mark) => [mark.name, mark]));
for (const [name, { t, long, front, board, draw }] of papers) {
  if (typeof front === "number" && !board) {
    console.log(`  ${name}: free`);
    continue;
  }
  let [least, when, seen, last] = [Infinity, 0, 0, 0];
  // A thing is followed to the end of the film, wherever it is carried.
  const marks = film.painted.filter((mark) => mark.name === name);
  const until = board ? t + long + 1 : film.length;
  for (let n = Math.ceil(marks[0].t * RATE); n < until * RATE; n++) {
    const u = n / RATE;
    const pen = new Pen(1);
    if (board) draw(pen, u);
    else {
      const p = front.at(u);
      if (!p) continue;
      front.draw(pen, u, p.by ? p.by.pose(u) : undefined);
    }
    const strokes = pen.ops.filter((op) => op.c === RED && op.upto > 0);
    if (!strokes.length) continue;
    const paper = board ?? pen.ops.filter((op) => op.k === 1).map((op) => op.poly).reduce((a, b) => (area(b) > area(a) ? b : a));
    const left = room(paper, 1.5, strokes);
    seen++;
    last = u;
    if (left < least) [least, when] = [left, u];
  }
  if (!seen) bad(t, `${name}: no paint seen on it`);
  if (!(least >= MARGIN)) bad(when, `${name}: the paint is ${least.toFixed(1)} inside the edge`);
  console.log(`  ${name}: ${least.toFixed(1)} at least, over ${seen} moments up to ${last.toFixed(2)}`);
}
if (film.painted.length !== film.heard.strokes.length) astray.push("a stroke is heard that is not painted");
console.log(`\nPaint that is not at the brush or runs off its paper, or a brush behind the paper: ${astray.length}`);
for (const a of astray) console.log(`  ${a}`);
process.exit(wrong.length || vanished.length || astray.length ? 1 : 0);

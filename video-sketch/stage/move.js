/** Things that move: where they are at any second, worked out once from a list of walks, turns and hand positions. */
import { clamp, KX, KZ, lerp, soft } from "./ink.js";

const { abs, hypot, max, min, sign } = Math;

/** Distance covered after `s` of `long` seconds, as a share: a short push off, an even pace, a short stop. */
function paced(s, long, ramp) {
  const r = min(ramp, long / 2);
  const v = 1 / (long - r);
  if (s <= 0) return 0;
  if (s >= long) return 1;
  if (s < r) return (v * s * s) / (2 * r);
  if (s > long - r) return 1 - (v * (long - s) ** 2) / (2 * r);
  return v * (s - r / 2);
}

export class Track {
  constructor(x, z) {
    this.start = [x, z];
    this.end = [x, z];
    this.free = 0;
    this.walks = [];
    this.turns = [];
  }
  /** Walks from where it stands through points [x, z] from second t, at v units a second, or to arrive `by`. */
  go(t, points, { v = 300, by, stride, ramp = 0.25 } = {}) {
    if (t < this.free - 1e-6) throw new Error(`${this.id}: a walk at ${t.toFixed(2)} s starts before the last one ends (${this.free.toFixed(2)} s)`);
    const way = [this.end, ...points.map((p) => (Array.isArray(p) ? p : [p, this.end[1]]))];
    way.forEach((p, i) => {
      if (p[1] === undefined) p[1] = way[i - 1][1];
    });
    const sums = [0];
    for (let i = 1; i < way.length; i++) sums.push(sums[i - 1] + hypot(way[i][0] - way[i - 1][0], way[i][1] - way[i - 1][1]));
    const far = sums.at(-1);
    const long = by === undefined ? far / v + ramp : by - t;
    if (long <= 0) throw new Error(`${this.id}: no time to walk at ${t.toFixed(2)} s`);
    const walk = { t, long, way, sums, far, ramp, stride: stride ?? this.stride };
    this.walks.push(walk);
    way.slice(1).forEach((p, i) => {
      const d = p[0] - way[i][0];
      if (abs(d) > 0.6 * abs(p[1] - way[i][1]) && abs(d) > 5) this.turns.push([this.when(walk, sums[i]) - (i ? 0 : 0.1), sign(d)]);
    });
    this.end = way.at(-1);
    this.free = t + long;
    return this;
  }
  /** The second at which a walk has covered a distance. */
  when(walk, distance) {
    let [a, b] = [0, walk.long];
    for (let i = 0; i < 24; i++) {
      const m = (a + b) / 2;
      if (paced(m, walk.long, walk.ramp) * walk.far < distance) a = m;
      else b = m;
    }
    return walk.t + a;
  }
  /** Appears somewhere else; only for when nobody sees it. */
  jump(t, x, z) {
    this.walks.push({ t, long: 1e-6, way: [[x, z], [x, z]], sums: [0, 0], far: 0, ramp: 0, stride: 60, jump: true });
    this.end = [x, z];
    this.free = t;
    return this;
  }
  at(t) {
    let [x, z] = this.start;
    let phase = 0;
    let speed = 0;
    let stride = this.stride;
    for (const w of this.walks) {
      if (t < w.t) break;
      const d = paced(t - w.t, w.long, w.ramp) * w.far;
      let i = 1;
      while (i < w.sums.length - 1 && w.sums[i] < d) i++;
      const f = clamp((d - w.sums[i - 1]) / (w.sums[i] - w.sums[i - 1] || 1));
      x = lerp(w.way[i - 1][0], w.way[i][0], f);
      z = lerp(w.way[i - 1][1], w.way[i][1], f);
      // Steps count forwards to the right and backwards to the left, so the foot on the ground stays where it is.
      for (let j = 1; j < w.sums.length; j++) phase += (w.way[j][0] < w.way[j - 1][0] ? -1 : 1) * (clamp(d, w.sums[j - 1], w.sums[j]) - w.sums[j - 1]) / w.stride;
      stride = w.stride;
      if (t < w.t + w.long) speed = ((paced(t - w.t + 0.01, w.long, w.ramp) - paced(t - w.t - 0.01, w.long, w.ramp)) * w.far) / 0.02;
      else speed = 0;
    }
    return { x, z, phase, speed, stride };
  }
}

export class Actor extends Track {
  constructor(id, x, z, { dir = 0, stride = 62, depth = 24, half = 60, ...look } = {}) {
    super(x, z);
    Object.assign(this, { id, stride, depth, half, look });
    this.turns.push([-99, dir]);
    this.hands = [[], []];
    this.holds = [];
    this.moods = [];
    this.shown = [];
    this.adds = [];
  }
  /** In the picture from a to b; `draw` seconds to be drawn. */
  show(a, b = 999, draw = 0) {
    this.shown.push([a, b, draw]);
    return this;
  }
  face(t, d) {
    this.turns.push([t, d]);
    return this;
  }
  /** Hand i (0 on the left of the picture, 1 on the right) moves to a target in `len` seconds: [x, h] from the feet,
   *  [x, h, d] the same place in the picture but d nearer to us, { x, h, z } a place in the world, a function of time giving either, or null to hang again. */
  hand(i, t, target, len = 0.3) {
    const keys = this.hands[i];
    keys.splice(keys.findLastIndex((k) => k.t <= t) + 1, 0, { t, target, len });
    return this;
  }
  /** Something in hand i from a to b: draw(pen, t), at the hand. over: on top of the arm. */
  hold(i, a, b, draw, over = false) {
    this.holds.push({ i, a, b, draw, over });
    return this;
  }
  /** Changes to the pose for a while: { mood, look, nod, tilt, bark, sit, nose, talk }. */
  feel(a, b, pose, len = 0.25) {
    this.adds.push({ a, b, pose, len });
    return this;
  }
  visible(t) {
    return this.shown.find(([a, b]) => t >= a && t < b);
  }
  seen(t) {
    return Boolean(this.visible(t));
  }
  dir(t) {
    const turns = (this.sorted ??= [...this.turns].sort((a, b) => a[0] - b[0]));
    let sum = 0;
    for (let k = 0; k < 7; k++) {
      const s = t - 0.18 + k * 0.05;
      let d = turns[0][1];
      for (const [when, to] of turns) if (when <= s) d = to;
      sum += d;
    }
    return sum / 7;
  }
  /** A target as [x, h] on paper from the feet, plus its place in the world. */
  spot(target, t, { x, z }) {
    const p = typeof target === "function" ? target(t) : target;
    if (Array.isArray(p)) return { on: [p[0], p[1]], at: [x + p[0] + KX * (p[2] ?? 0), p[1] + KZ * (p[2] ?? 0), z - (p[2] ?? 0)] };
    return { on: [p.x - x + KX * (p.z - z), p.h + KZ * (p.z - z)], at: [p.x, p.h, p.z] };
  }
  /** Where hand i is, how firmly it reaches (0 to 1) and its place in the world; null when it hangs. */
  arm(i, t, place = this.at(t)) {
    const n = this.hands[i].findLastIndex((k) => k.t <= t);
    if (n < 0) return null;
    const now = this.hands[i][n];
    const before = this.hands[i][n - 1];
    const k = soft((t - now.t) / now.len);
    const a = before?.target && k < 1 ? this.spot(before.target, t, place) : null;
    const b = now.target ? this.spot(now.target, t, place) : null;
    if (!a && !b) return null;
    const grip = a && b ? 1 : b ? k : 1 - k;
    const mix = a && b ? k : b ? 1 : 0;
    const [p, q] = [a ?? b, b ?? a];
    return { on: p.on.map((v, j) => lerp(v, q.on[j], mix)), grip, at: grip > 0.5 ? p.at.map((v, j) => lerp(v, q.at[j], mix)) : null };
  }
  pose(t) {
    const place = this.at(t);
    const pose = { ...this.look, t, dir: this.dir(t), phase: place.phase, moving: clamp(place.speed / 110), stride: place.stride, seed: this.id.length * 1.7 + this.id.charCodeAt(0) };
    const hands = [0, 1].map((i) => this.arm(i, t, place));
    pose.hands = hands.map((h) => h?.on ?? null);
    pose.grip = hands.map((h) => h?.grip ?? 0);
    pose.spots = hands.map((h) => h?.at ?? null);
    // Blinks, every few seconds, each to its own rhythm.
    const beat = (t + pose.seed * 0.73) % 3.7;
    pose.blink = beat < 0.16 ? 1 - abs(beat - 0.08) / 0.08 : 0;
    for (const { a, b, pose: more, len } of this.adds) {
      const k = min(soft((t - a) / len), soft((b - t) / len));
      if (k <= 0) continue;
      for (const [name, value] of Object.entries(more)) {
        const v = typeof value === "function" ? value(t) : value;
        pose[name] = Array.isArray(v) ? v.map((n, j) => lerp(pose[name]?.[j] ?? 0, n, k)) : lerp(pose[name] ?? 0, v, k);
      }
    }
    const holds = this.holds.filter((h) => t >= h.a && t < h.b);
    const draw = (over) => (pen, hands) => {
      for (const h of holds) if (h.over === over) {
        pen.push(hands[h.i][0], -hands[h.i][1]);
        h.draw(pen, t, pose);
        pen.pop();
      }
    };
    pose.held = draw(false);
    pose.over = draw(true);
    return { ...pose, x: place.x, z: place.z, speed: place.speed };
  }
}

/**
 * How far a door, a bar or a gate is open at any second, 0 to 1: from the times at which any of `movers` is near it.
 * `zone(way)` gives the stretch of x that must be clear before it may move, for a mover going right (1) or left (-1).
 */
export function openings(movers, zone, length, { near, far, x = null, before = 0.35, after = 0.4 }) {
  const spans = [];
  for (const m of movers) {
    let from = null;
    let way = 1;
    for (let t = 0; t <= length + 0.02; t += 1 / 60) {
      const p = m.at(t);
      const crosses = x === null || m.through(x, t);
      if (from === null && x !== null && crosses) way = crosses;
      const [a, b] = m.reach ? m.reach(t) : [m.half, m.half];
      const [x0, x1] = zone(way);
      const inside = m.seen(t) && crosses && p.z + m.depth > near && p.z - m.depth < far && p.x + b > x0 && p.x - a < x1;
      if (inside && from === null) from = t;
      if (!inside && from !== null) {
        spans.push([from, t, way]);
        from = null;
      }
    }
    if (from !== null) spans.push([from, 1e4, way]);
  }
  spans.sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const s of spans) {
    const last = merged.at(-1);
    if (last && s[0] - last[1] < before + after + 0.25) last[1] = max(last[1], s[1]);
    else merged.push([...s]);
  }
  const f = (t) => {
    let k = 0;
    for (const [a, b] of merged) k = max(k, min(soft((t - a + before) / before), soft((b + after - t) / after)));
    return k;
  };
  f.spans = merged;
  f.way = (t) => (merged.find(([, b]) => t < b + after + 0.1) ?? [0, 0, 1])[2];
  return f;
}

/** A thing that is carried about: where it lies, who has it, or how it flies. draw(pen, t) with (0, 0) where it is held. */
export class Thing {
  constructor(id, box, draw, { z = 0, over = false, from = 0, drawn = 0, until = 999 } = {}) {
    Object.assign(this, { id, box, draw, nearer: z, over, from, drawn, until });
    this.keys = [];
  }
  /** From t on it is at a place { x, h, z } (or a function of time that gives one); null: out of sight. */
  lie(t, place) {
    this.keys.push({ t, place });
    return this;
  }
  /** From t on it is in someone's hand. */
  go(t, actor, i) {
    this.keys.push({ t, actor, i });
    return this;
  }
  key(t) {
    return t >= this.from && t < this.until ? this.keys.findLast((k) => k.t <= t) : undefined;
  }
  /** Where it is in the world. */
  at(t) {
    const k = this.key(t);
    if (!k?.actor && !k?.place) return null;
    if (k.actor) {
      const p = k.actor.at(t);
      const [hx, hh] = k.actor.arm(k.i, t, p)?.on ?? [k.i ? 57 : -57, 40];
      return { x: p.x + hx, h: hh, z: p.z, by: k.actor };
    }
    return typeof k.place === "function" ? k.place(t) : k.place;
  }
  /** Tells the people who hold it to draw it in their hands. */
  settle() {
    this.keys.forEach((k, n) => {
      if (k.actor) k.actor.hold(k.i, max(k.t, this.from), min(this.keys[n + 1]?.t ?? 999, this.until), this.draw, this.over);
    });
  }
}

/** Straight out from a hook or a shelf, or straight up from a table, before anything moves sideways; else null. */
function clearOf(actor, place, t, lift) {
  const p = typeof place === "function" ? place(t) : place;
  const { z } = actor.at(t);
  if (abs(p.z - z) < 20) return null;
  return p.z > z ? { x: p.x, h: p.h + lift, z: z + 6 } : { x: p.x, h: p.h + lift + 34, z: p.z };
}
const lifted = (place, lift) => (!lift ? place : typeof place === "function" ? (t) => ({ ...place(t), h: place(t).h + lift }) : { ...place, h: place.h + lift });
/** Reaches out, has the thing in hand at t, and draws it in to `then`. lift: how far above its foot it is held. */
export function take(actor, i, thing, t, then, { reach = 0.35, back = 0.35, lift = 0, via: out } = {}) {
  const where = thing.keys.findLast((k) => k.t <= t).place;
  const via = out ?? clearOf(actor, where, t, lift);
  actor.hand(i, t - reach, lifted(where, lift), reach);
  thing.go(t, actor, i);
  if (then === undefined) return;
  if (via) actor.hand(i, t, via, back * 0.5);
  actor.hand(i, via ? t + back * 0.5 : t, then, via ? back * 0.7 : back);
}
/** Puts it down (or up) at a place at t; the hand goes on to `then`. */
export function put(actor, i, thing, t, place, then = null, { reach = 0.35, back = 0.3, lift = 0, via: out } = {}) {
  const via = out ?? clearOf(actor, place, t, lift);
  if (via) actor.hand(i, t - reach, via, reach * 0.65);
  const long = via ? reach * 0.35 : reach;
  actor.hand(i, t - long, lifted(place, lift), long);
  thing.lie(t, place);
  actor.hand(i, t, then, back);
}

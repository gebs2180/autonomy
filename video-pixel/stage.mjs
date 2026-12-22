/**
 * The stage: what a shot is made of. Everything with a body is put on the stage as a solid with a depth, from the back
 * wall (below 0) across the path (0 to 9) to the near edge (10 and more). The picture draws solids from back to front;
 * the overlap check (overlap.mjs) reads the same list, so nothing can be drawn that was not checked.
 */
import { boards, door, doorPost, DOOR_REACH, fence, flap, gatePost, PLACE, shedBack, shedFront, sideWall, sign, WALL } from "./buildings.mjs";
import { helper, person } from "./figures.mjs";
import { develop, drawSky } from "./light.mjs";
import { clouds, EARTH, FLOOR, ground, LAND, rain, smoke, stars } from "./nature.mjs";
import * as P from "./places.mjs";
import { bake, C, GLOW, H, textWidth, W, write } from "./px.mjs";
import { HOOKS, hookAt, tool } from "./tools.mjs";

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const ease = (u) => ((u = clamp(u)), u * u * (3 - 2 * u));
/** How far t is from a to b, 0 to 1. */
export const part = (t, a, b) => clamp((t - a) / (b - a));
export const mix = (a, b, u) => a + (b - a) * u;

export class Stage {
  constructor() {
    this.solids = [];
    this.lamps = [];
    this.labels = [];
  }
  /** `z` is [back, front]; `order` settles who is drawn over whom, and is the front unless given; walkers give their `x`. */
  put(id, z, draw, { order = z[1], moves = false, x } = {}) {
    this.solids.push({ id, z, draw, order, moves, x });
  }
  light(x, y, r, power = 1, box) {
    this.lamps.push({ x, y, r, power, box });
  }
  /** Words and marks that belong to the film, not to the place. */
  label(draw) {
    this.labels.push(draw);
  }
}

/* ---------------------------------------------------------------- walking */

/**
 * A walk from knots of [time, x, lane]. Between two knots with the same place the walker stands. Each run starts and
 * stops softly.
 */
export function walk(knots, facing = 1) {
  const legs = [];
  let gone = 0;
  for (let i = 0; i + 1 < knots.length; i++) {
    const [t0, x0, z0] = knots[i];
    const [t1, x1, z1] = knots[i + 1];
    const far = Math.hypot(x1 - x0, (z1 - z0) * 0.8);
    legs.push({ t0, t1, x0, x1, z0, z1, far, gone, still: far < 0.5 });
    gone += far;
  }
  // Runs: where each one starts and ends, to close the feet there.
  legs.forEach((leg, i) => {
    let [a, b] = [i, i];
    while (a > 0 && !legs[a - 1].still && !leg.still) a--;
    while (b + 1 < legs.length && !legs[b + 1].still && !leg.still) b++;
    leg.from = legs[a].gone;
    leg.till = legs[b].gone + legs[b].far;
    leg.soft = [i === a, i === b];
  });
  const at = (t) => {
    const [first, last] = [knots[0], knots.at(-1)];
    if (t <= first[0]) return { x: first[1], z: first[2], gone: 0, spread: 0, dir: facingAt(t) };
    const leg = legs.find((l) => t < l.t1);
    if (!leg) return { x: last[1], z: last[2], gone, spread: 0, dir: facingAt(t) };
    const dur = leg.t1 - leg.t0;
    const r = Math.min(0.22, dur / 3);
    const [ra, rb] = [leg.soft[0] ? r : 0, leg.soft[1] ? r : 0];
    const v = 1 / (dur - ra / 2 - rb / 2);
    const s = t - leg.t0;
    const u = s < ra ? (v * s * s) / (2 * ra) : s > dur - rb ? 1 - (v * (dur - s) ** 2) / (2 * rb) : v * (s - ra / 2);
    const here = leg.gone + leg.far * u;
    const spread = leg.still ? 0 : clamp(Math.min(here - leg.from, leg.till - here) / 5);
    return { x: mix(leg.x0, leg.x1, u), z: mix(leg.z0, leg.z1, u), gone: here - leg.from, spread, dir: facingAt(t) };
  };
  const facingAt = (t) => {
    let dir = facing;
    for (const leg of legs) {
      if (leg.t0 > t) break;
      if (Math.abs(leg.x1 - leg.x0) > 1) dir = Math.sign(leg.x1 - leg.x0);
    }
    for (const [from, d] of at.turns) if (t >= from && !legs.some((l) => !l.still && l.t0 >= from && l.t0 <= t)) dir = d;
    return dir;
  };
  /** Turns while standing: [time, direction]. */
  at.turns = [];
  at.turn = (...turns) => {
    at.turns.push(...turns);
    return at;
  };
  at.knots = knots;
  at.legs = legs;
  return at;
}

export const feet = (z) => FLOOR + Math.round(z);
const blinking = (t, id) => ((t + id.length * 0.77) % 3.7) < 0.12;
/** Puts a walker on the stage. `pose` may add hands, eyes, hop, dir. */
export function actor(stage, id, kind, at, t, pose = {}) {
  const spot = typeof at === "function" ? at(t) : at;
  const full = { ...spot, ...pose };
  const y = feet(spot.z);
  if (kind === "zach" || kind === "rosa") stage.put(id, [spot.z - 1, spot.z + 1], (g) => person(g, kind, spot.x, y, { shut: blinking(t, id), ...full }), { moves: true, x: spot.x });
  else stage.put(id, [spot.z - 1, spot.z + 1], (g) => helper(g, kind, spot.x, y, { eyes: blinking(t, id) ? "shut" : "open", ...full }), { moves: true, x: spot.x });
  return { ...full, id, y };
}

/** Where a hand holds each tool, ahead of the feet, and how long the arm takes from hook to hold. */
export const HOLD = { lamp: [9, -14], scales: [11, -20], stick: [9, -25], glass: [9, -17], wrench: [9, -15], lantern: [10, -17] };
const REACH = 0.4;

/**
 * A walker and the tool it fetches: `take` is when the hand closes on the tool on its hook, `hang` when it lets go of
 * it again, `down` hands it over to something else. Returns the pose to give to actor(), after putting the tool on the stage.
 */
export function using(stage, id, at, t, { tool: name, take = -1, hang = Infinity, state, z = 0 }) {
  const spot = at(t);
  const y = feet(spot.z);
  const hook = hookAt(name);
  const hold = { x: spot.dir * HOLD[name][0], y: HOLD[name][1] };
  const onHook = { x: hook.x - Math.round(spot.x), y: hook.y - y };
  const rest = { x: spot.dir * 6, y: -9 };
  const between = (a, b, u) => ({ x: mix(a.x, b.x, ease(u)), y: mix(a.y, b.y, ease(u)) });
  let hand;
  let has = false;
  if (t < take - REACH) return {};
  if (t < take) hand = between(rest, onHook, part(t, take - REACH, take));
  else if (t < hang - REACH) {
    hand = between(onHook, hold, part(t, take, take + REACH));
    has = true;
  } else if (t < hang) {
    hand = between(hold, onHook, part(t, hang - REACH, hang));
    has = true;
  } else if (t < hang + REACH) hand = between(onHook, rest, part(t, hang, hang + REACH));
  else return {};
  if (has) {
    const hung = t < take + 0.08 || t > hang - 0.08;
    const [hx, hy] = [Math.round(spot.x) + Math.round(hand.x), y + Math.round(hand.y)];
    stage.put(`${name} held by ${id}`, [spot.z - 1 + z, spot.z + 1.1 + z], (g) => {
      tool(g, name, hx, hy, spot.dir, hung ? HOOKS[name].state ?? state : state);
      g.rect(hx - (spot.dir > 0 ? 0 : 1), hy, 2, 2, id === "Zach" ? C.h3 : C.s5);
    }, { moves: true });
  }
  return { hands: [hand], tool: has ? { x: spot.x + hand.x, y: y + hand.y } : null };
}

/* ---------------------------------------------------------------- doors that open by themselves */

const SWING = 0.42;
/**
 * When a door has to be open: from before the first walker comes near until the last one is clear. `near` is the
 * stretch of path [from, to] that the door sweeps or fills, with room for a body and what it carries.
 */
export function opening(paths, from, to, [t0, t1]) {
  const busy = [];
  for (let t = t0 - 1; t <= t1 + 1; t += 1 / 30) if (paths.some((at) => ((x) => x > from && x < to)(at(t).x))) busy.push(t);
  const spans = [];
  for (const t of busy) {
    if (spans.length && t - spans.at(-1)[1] < 1.2) spans.at(-1)[1] = t;
    else spans.push([t, t]);
  }
  return (t) => {
    let open = 0;
    for (const [a, b] of spans) open = Math.max(open, ease(part(t, a - SWING - 0.04, a - 0.04)) - ease(part(t, b + 0.04, b + SWING + 0.04)));
    return open;
  };
}
/** Bodies are up to 9 wide each side, and carry up to 25 ahead. */
const [OUT, IN] = [DOOR_REACH + 14, 14];
export const leftDoor = (paths, span, room = 0) => opening(paths, PLACE.shedLeft - OUT - room, PLACE.shedLeft + WALL + IN + room, span);
export const rightDoor = (paths, span, room = 0) => opening(paths, PLACE.shedRight - WALL - IN - room, PLACE.shedRight + OUT + room, span);
export const shopDoor = (paths, span) => opening(paths, PLACE.shopRight - WALL - IN - 14, PLACE.shopRight + OUT, span);

const swinging = (open) => (open > 0.985 ? [-2.4, -1.2] : [0, 10]);
function putDoor(stage, id, x, side, open, paint) {
  stage.put(id, swinging(open), (g) => door(g, x, side, open, paint), { moves: true });
}

/* ---------------------------------------------------------------- the places */

const land = LAND.map((l) => ({ ...l, img: l.make() }));
const earth = bake(1800, H, (g) => ground(g, 0, 1800));

/** Rosa's shop, cut away. */
export function putShop(stage, t, { open = 0, tagGone = false, ringing = 0, lifted = false, crate = true } = {}) {
  const S = PLACE;
  stage.put("shop wall", [-10, -3], (g) => {
    g.blit(P.shopBack, 0, 0);
    P.shopLive(g, t, tagGone);
    doorPost(g, S.shopRight - WALL, C.r0);
  });
  stage.put("shop left wall", [-3, 12], (g) => {
    g.rect(S.shopLeft, 92, WALL, FLOOR - 84, C.r1);
    g.vline(S.shopLeft, 92, FLOOR + 7, C.r0);
    g.vline(S.shopLeft + WALL - 1, 92, FLOOR + 7, C.r0);
  });
  stage.put("shop wall over the door", [-3, 12], (g) => sideWall(g, S.shopRight - WALL));
  putDoor(stage, "shop door", S.shopRight - WALL, 1, open, { paint: [C.n1, C.n3, C.n4] });
  stage.put("counter", [P.COUNTER.z0, P.COUNTER.z1], (g) => P.counter(g, { ringing, t, lifted }));
  if (crate) stage.put("big crate", [2, 9], P.bigCrate);
  stage.light(138, 112, 150, 1.25, [S.shopLeft, 91, S.shopRight, 184]);
}

export function putLane(stage) {
  stage.put("notice wall", [-4, -1.2], (g) => g.blit(P.laneBack, 0, 0));
  stage.put("street lamp", [-3, -1.2], (g) => P.lampPost(g, 366));
  stage.light(367, 92, 60, 0.7);
}

/** The yard on the left of the shed. */
export function putYard(stage, t, { slate = ["Ideas"], lid = 0 } = {}) {
  stage.put("garden fence", [-6, -4], (g) => fence(g, PLACE.gateIn + 8, 986), { order: -4 });
  stage.put("garden gate, back post", [-2, -1.2], (g) => gatePost(g, PLACE.gateIn, false));
  stage.put("garden gate, front post", [10, 12], (g) => gatePost(g, PLACE.gateIn + 3, true));
  stage.put("slate", [-3, -1.2], (g) => P.slate(g, slate));
  stage.put("stump", [-3, -1.2], P.stump);
  stage.put("compost bin", [-3, -1.2], (g) => P.compost(g, lid));
  stage.put("post box", [-3, -1.2], P.postBox);
  stage.put("easel", [-3, -1.2], P.easel, { order: -2 });
}

/**
 * The shed. `away` names the tools that are not on their hooks, `crate` says whether the template is on its shelf,
 * `front` is how far the front is lifted, `lit` how bright the lamps inside are.
 */
export function putShed(stage, t, { left = 0, right = 0, front = 1, away = [], crate = true, lit = 1, desk = lit, ringing = false, alarm = false, order } = {}) {
  const S = PLACE;
  stage.put("shed back wall", [-10, -4], (g) => {
    const sky = [];
    const w = P.WINDOW;
    for (let j = 0; j < w.h; j++) for (let i = 0; i < w.w; i++) sky.push(g.get(w.x + i, w.y + j));
    shedBack(g);
    g.blit(P.shedFittings, 0, 0);
    sky.forEach((c, n) => g.set(w.x + (n % w.w), w.y + Math.floor(n / w.w), c));
    P.windowFrame(g);
    doorPost(g, S.shedLeft);
    doorPost(g, S.shedRight - WALL);
  });
  for (const id of Object.keys(HOOKS)) if (!away.includes(id)) stage.put(`${id} on its hook`, [-1.8, -1.2], (g) => tool(g, id, hookAt(id).x, hookAt(id).y, 1, HOOKS[id].state));
  if (crate) stage.put("template on its shelf", [-3, -1.2], (g) => tool(g, "crate", P.SHELF.x, P.SHELF.y));
  stage.put("shed clock", [-3, -2], (g) => P.shedClock(g, t, alarm));
  stage.put("bell", [-2, 12], (g) => P.bell(g, t, ringing));
  stage.put("hanging lamp", [-2, 12], (g) => P.hangingLamp(g, 1056, lit > 0.3));
  stage.put("desk", [P.DESK.z0, P.DESK.z1], (g) => P.desk(g, desk > 0.3));
  stage.put("shed left wall", [-3, 12], (g) => sideWall(g, S.shedLeft));
  stage.put("shed right wall", [-3, 12], (g) => sideWall(g, S.shedRight - WALL));
  putDoor(stage, "left door", S.shedLeft, -1, left);
  putDoor(stage, "right door", S.shedRight - WALL, 1, right);
  stage.put("shed roof", [-10, 14], (g) => {
    P.doorLamp(g, S.shedLeft - 2, left > 0);
    P.doorLamp(g, S.shedRight + 2, right > 0);
    shedFront(g, t);
    smoke(g, 1147, 33, t);
  });
  stage.put("shed front", [11, 13], (g) => flap(g, front), { order: 15 });
  // A lamp over the name.
  stage.light(1090, 76, 150, 1.6, [1036, 62, 1144, 90]);
  const inside = [S.shedLeft, 88, S.shedRight, 184];
  if (front > 0.05) {
    stage.light(1056, 106, 125, 1.3 * lit, inside);
    stage.light(1168, 146, 66, 1.2 * desk, inside);
    if (front > 0.6) stage.light(1090, 178, 150, 0.45 * lit, [S.shedLeft - 60, 172, S.shedRight + 60, 184]);
  } else stage.light(1090, 130, 74, 0.7);
  if (left > 0.3) stage.light(976, 176, 40, 0.6 * lit, [930, 168, 990, 184]);
  if (right > 0.3) stage.light(1204, 176, 40, 0.6 * lit, [1190, 168, 1250, 184]);
}

export function putBench(stage, lamps = [0, 0, 0, 0, 0]) {
  stage.put("yard fence", [-6, -4], (g) => fence(g, 1216, PLACE.gateOut - 4), { order: -4 });
  stage.put("bench", [-3, -1.2], (g) => {
    g.blit(P.benchBack, 0, 0);
    P.benchLamps(g, lamps);
  });
  lamps.forEach((s, i) => s && stage.light(P.lampAt(i).x, P.lampAt(i).y + 8, 34, 0.7));
}
export function putGreen(stage, t, { open = 0, screen = "on", pull = 0, booth = true, wire = true } = {}) {
  stage.put("green gate, back post", [-2, -1.2], (g) => gatePost(g, PLACE.gateOut, false));
  stage.put("green gate, front post", [10, 12], (g) => gatePost(g, PLACE.gateOut + 1, true));
  stage.put("green gate", open > 0.985 ? [-2.4, -1.2] : [0, 9.5], (g) => P.gate(g, open), { moves: true });
  if (!booth) return;
  if (wire) stage.put("bell wire", [-9, -8], P.bellWire, { order: -3.9 });
  stage.put("booth", [-4, -1.2], (g) => g.blit(P.booth, 0, 0), { order: -3 });
  if (screen) stage.put("Rosa's app", [-3, -1.2], (g) => P.app(g, P.BOOTH.x, P.BOOTH.top - 3, screen), { order: -2 });
  stage.put("bell post", [-3, -1.2], (g) => P.ropePost(g, pull, t));
  // Small lamps over the two signs.
  stage.light(P.BOOTH.x, 88, 110, 1.5, [P.BOOTH.x - 44, 78, P.BOOTH.x + 44, 98]);
  stage.light(P.ROPE.x + 5, 108, 30, 1, [P.ROPE.x - 14, 96, P.ROPE.x + 24, 126]);
  if (screen && screen !== "dark") stage.light(P.BOOTH.x, 142, 74, 0.95);
}

/* ---------------------------------------------------------------- the picture */

/** The text under the picture. *Stars* mark the accent; letters appear quickly from the left. */
export function strip(g, text, age) {
  if (!text) return;
  const parts = text.split("*");
  const width = parts.reduce((sum, p) => sum + textWidth(p), 0);
  let x = Math.round((W - width) / 2);
  let budget = Math.floor(age * 60);
  const y = 205;
  parts.forEach((p, i) => {
    if (budget > 0) write(g, p, x, y, (i % 2 ? C.y3 : C.s5) + GLOW, { shown: budget });
    budget -= p.length;
    x += textWidth(p);
  });
}

/** The little hanging sign that says Rosa is made up. */
function invented(g, age, right = false) {
  const text = "Rosa's story is invented";
  const w = textWidth(text) + 12;
  const y = Math.round(mix(-22, 5, ease(age / 0.5)));
  g.ox = right ? w + 10 - W : 0;
  for (const x of [14, w - 6]) g.vline(x, 0, y, C.k1 + GLOW);
  g.box(5, y, w, 17, C.w6 + GLOW, C.w1 + GLOW);
  g.hline(6, w + 3, y + 1, C.s5 + GLOW);
  write(g, text, 11, y + 13, C.w0 + GLOW);
  g.ox = 0;
}

/**
 * Draws a shot at time t on the grid and returns the seen picture. A shot has cam(t), hour(t), weather and
 * build(stage, t); an inset is a close-up that fills the picture instead of the yard.
 */
export function picture(g, shot, t) {
  const stage = new Stage();
  const cam = Math.round(shot.cam?.(t) ?? 0);
  const lift = Math.round(shot.lift?.(t) ?? 0);
  const hour = shot.hour(t);
  const wet = shot.rain?.(t) ?? 0;
  shot.build(stage, t);
  stage.solids.sort((a, b) => a.order - b.order);
  g.clear();
  g.ox = cam;
  g.oy = 0;
  if (!shot.inset) {
    drawSky(g, hour, EARTH);
    const dark = shot.stars?.(t) ?? 0;
    if (dark) stars(g, t, dark);
    clouds(g, t, cam, shot.clouds?.(t) ?? 0.5, hour.from === "storm");
    g.oy = -lift;
    if (lift) for (let y = 0; y < lift; y++) for (let x = 0; x < W; x++) if (!g.px[y * W + x]) g.px[y * W + x] = C.n1;
    for (const l of land) g.blit(l.img, cam - Math.round(cam * l.share), l.y);
    if (wet) rain(g, t * 0.8 + 50, wet * 0.6, []);
    g.blit(P.greenery, 0, 0);
    for (let y = FLOOR - 12; y < H; y++) for (let x = 0; x < W; x++) if (earth.px[y * 1800 + x + cam]) g.set(x + cam, y, earth.px[y * 1800 + x + cam]);
  } else {
    drawSky(g, hour, EARTH);
  }
  for (const s of stage.solids) s.draw(g);
  if (shot.inset) {
    // The ledge and the earth close the picture off, whatever hangs below.
    for (let y = EARTH; y < H; y++) for (let x = 0; x < W; x++) g.px[y * W + x] = earth.px[(y + 5 > H - 1 ? y : y + 5) * 1800 + x];
    g.rect(0, EARTH - 2, W, 5, C.w3);
    g.rect(0, EARTH - 2, W, 1, C.w5);
    g.rect(0, EARTH + 2, W, 1, C.w0);
  }
  if (wet && !shot.inset) rain(g, t, wet, shot.dry ?? [[PLACE.shedLeft - 9, 60, PLACE.shedRight + 9, 200], [16, 0, 256, 200], [P.BOOTH.x - 40, 96, P.BOOTH.x + 40, 200]]);
  const lamps = stage.lamps.map((l) => ({ ...l, x: l.x - cam, y: l.y + lift, box: l.box && [l.box[0] - cam, l.box[1] + lift, l.box[2] - cam, l.box[3] + lift] }));
  g.ox = 0;
  g.oy = 0;
  for (const draw of stage.labels) {
    g.ox = cam;
    draw(g);
    g.ox = 0;
  }
  if (shot.rosa) invented(g, Math.min(t - (shot.rosaFrom ?? shot.from), (shot.rosaTill ?? Infinity) + 0.5 - t), shot.rosaRight);
  return { pixels: develop(g, hour, lamps, shot.flash?.(t) ?? 0), stage, cam };
}
export { boards };

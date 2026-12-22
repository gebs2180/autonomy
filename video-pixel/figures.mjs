/**
 * The people and the helpers. A figure is drawn on its own small grid, given a dark outline, and copied into the
 * picture, so it stands out from any background.
 */
import { C, GLOW, Grid } from "./px.mjs";

const PAD = 40;
const SIZE = 100;
const own = new Grid(SIZE, SIZE);
const INK = C.k1;

/** Copies the small grid to the picture with a one-pixel outline round everything drawn. */
export function outlined(grid, x, y, draw, ink = INK) {
  own.clear();
  own.ox = -PAD;
  own.oy = -(SIZE - 20);
  draw(own);
  const { px } = own;
  for (let j = 1; j < SIZE - 1; j++)
    for (let i = 1; i < SIZE - 1; i++) {
      const at = j * SIZE + i;
      if (px[at]) grid.set(x + i - PAD, y + j - (SIZE - 20), px[at]);
      else if (ink && (px[at - 1] || px[at + 1] || px[at - SIZE] || px[at + SIZE])) grid.set(x + i - PAD, y + j - (SIZE - 20), ink);
    }
}

/**
 * Where the feet are for a walker that has gone `gone` pixels, each step `step` long: a planted foot stays where it is
 * on the ground while the body moves over it. `spread` 0 to 1 closes the feet as the walker comes to a stop.
 */
function gait(gone, step, lift, spread) {
  const foot = (turn) => {
    const u = ((turn % 1) + 1) % 1;
    if (u < 0.5) return { x: step * (0.5 - u * 2), y: 0 };
    const s = (u - 0.5) * 2;
    return { x: step * (-0.5 + (s * s * (3 - 2 * s))), y: Math.sin(s * Math.PI) * lift };
  };
  const turn = gone / (2 * step);
  const [a, b] = [foot(turn), foot(turn + 0.5)];
  const bob = Math.abs(Math.sin(turn * 2 * Math.PI)) > 0.6 ? 1 : 0;
  return { a: { x: a.x * spread, y: a.y * spread }, b: { x: b.x * spread, y: b.y * spread }, bob: spread > 0.4 ? bob : 0 };
}

function limb(g, x0, y0, x1, y1, c, bend = 0, t = 2) {
  const mx = (x0 + x1) / 2 + bend;
  const my = (y0 + y1) / 2 + Math.abs(bend) * 0.4;
  g.line(x0, y0, mx, my, c, t);
  g.line(mx, my, x1, y1, c, t);
}

/** The kinds of helper: body dark, body, body light, trim. */
const KINDS = {
  scout: { body: [C.t0, C.t1, C.t2, C.t3], boot: C.w1, boots: C.w3, leg: C.t0 },
  critic: { body: [C.p0, C.p1, C.p2, C.p3], boot: C.k0, boots: C.k3, leg: C.p0 },
  builder: { body: [C.y0, C.y1, C.y2, C.y3], boot: C.w1, boots: C.w2, leg: C.y0 },
  mate: { body: [C.r1, C.y0, C.y1, C.y2], boot: C.k2, boots: C.k3, leg: C.r1 },
  checker: { body: [C.g0, C.g2, C.g3, C.g4], boot: C.w1, boots: C.w3, leg: C.g0 },
  ops: { body: [C.n2, C.n3, C.n4, C.n5], boot: C.k2, boots: C.k3, leg: C.n2 },
};

/**
 * A helper standing with its boots on y. `pose` has dir (1 right, -1 left), gone, spread, hands (near and far, as
 * places relative to the feet), eyes (open, shut, happy, wide, down, up) and hop.
 */
export function helper(grid, kind, x, y, pose = {}) {
  const { dir = 1, gone = 0, spread = 0, hands = [], eyes = "open", hop = 0, glance = 0 } = pose;
  const { body, boot, boots, leg } = KINDS[kind];
  const step = gait(gone, 8, 3, spread);
  outlined(grid, Math.round(x), Math.round(y), (g) => {
    const up = Math.round(hop) + step.bob;
    const by = -6 - up; // the underside of the body
    const rest = [{ x: dir * 6 + step.b.x * dir * 0.45, y: by - 1 }, { x: -dir * 5 + step.a.x * dir * 0.45, y: by - 1 }];
    const [near, far] = [hands[0] ?? rest[0], hands[1] ?? rest[1]];
    // Far arm and leg first.
    limb(g, -dir * 4, by - 7, far.x, far.y, body[0], hands[1] ? 0 : -dir * 1);
    g.rect(far.x - (dir > 0 ? 0 : 0), far.y, 2, 2, body[1]);
    for (const [foot, side] of [[step.b, 1], [step.a, -1]]) {
      const fx = foot.x * dir + side * dir * 2.4 - 1;
      const fy = -Math.round(foot.y) - Math.round(hop);
      g.line(side * dir * 2.6 - 1, by - 1, fx, fy - 3, leg, 2);
      g.rect(fx - (dir > 0 ? 0 : 1), fy - 2, 4, 2, side > 0 ? boots : boot);
      g.set(Math.round(fx) + (dir > 0 ? 3 : -1), fy - 2, 0);
    }
    // Body: a rounded tin with a dark face.
    const top = by - 16;
    for (let j = 0; j < 16; j++) {
      const inset = j === 0 ? 2 : j === 1 || j === 15 ? 1 : 0;
      for (let i = -7 + inset; i < 7 - inset; i++) {
        const lit = -dir * 0 + i; // the light is always from the upper left
        let c = lit < -4 || j < 2 ? body[2] : lit > 3 || j > 12 ? body[0] : body[1];
        if (j === 11) c = body[0];
        if (j === 12 && lit < 3) c = body[2];
        g.set(i, top + j, c);
      }
    }
    g.set(-5, top + 1, body[3]);
    g.rect(-4, top + 1, 2, 1, body[3]);
    const fx = dir > 0 ? -4 : -6;
    g.rect(fx, top + 3, 10, 7, C.k1);
    g.set(fx, top + 3, body[1]);
    g.set(fx + 9, top + 3, body[1]);
    g.set(fx, top + 9, body[0]);
    g.set(fx + 9, top + 9, body[0]);
    const ex = fx + 2 + (dir > 0 ? 1 : 0) + glance;
    for (const i of [ex, ex + 4]) face(g, i, top + 5, eyes, kind === "critic" ? C.y4 : C.s5);
    if (kind === "critic") {
      for (const i of [ex, ex + 4]) {
        g.hline(i - 1, i + 2, top + 3, C.y0);
        g.hline(i - 1, i + 2, top + 8, C.y0);
        g.vline(i - 1, top + 4, top + 7, C.y0);
        g.vline(i + 2, top + 4, top + 7, C.y0);
      }
      g.rect(-2, top + 11, 2, 3, C.r2);
      g.rect(1, top + 11, 2, 3, C.r2);
      g.rect(0, top + 12, 1, 1, C.r3);
      // Two tufts of hair over the ears, like a tired professor.
      g.rect(-9, top + 1, 2, 3, C.s4);
      g.rect(7, top + 1, 2, 3, C.s3);
      g.rect(-3, top - 1, 6, 1, C.s4);
      g.rect(-1, top - 2, 3, 1, C.s4);
    }
    if (kind === "scout") {
      g.rect(-6, top - 3, 12, 3, C.w4);
      g.rect(-5, top - 5, 10, 2, C.w5);
      g.rect(-6, top - 1, 12, 1, C.w2);
      g.rect(dir > 0 ? 4 : -9, top - 1, 5, 2, C.w3);
      g.line(-dir * 5, top + 3, dir * 5, top + 13, C.w2);
      g.rect(-dir * 8 - 1, top + 10, 5, 5, C.w4);
      g.rect(-dir * 8 - 1, top + 10, 5, 2, C.w3);
    }
    if (kind === "builder") {
      g.rect(-7, top - 1, 14, 2, C.s5);
      g.rect(-6, top - 3, 12, 2, C.s5);
      g.rect(-4, top - 5, 8, 2, C.s5);
      g.rect(-1, top - 6, 3, 6, C.s4);
      g.rect(2, top - 3, 4, 2, C.s4);
      g.rect(dir > 0 ? 7 : -9, top, 2, 1, C.s4);
    }
    if (kind === "mate") {
      g.rect(-6, top - 2, 12, 3, C.n3);
      g.rect(-5, top - 4, 9, 2, C.n4);
      g.rect(dir > 0 ? 5 : -9, top - 1, 4, 2, C.n2);
      g.rect(-1, top - 5, 2, 1, C.n5);
    }
    if (kind === "checker") {
      // A sailor's rain hat, long at the back, and a raincoat with a white collar.
      g.rect(-4, top - 5, 8, 1, C.g4);
      g.rect(-5, top - 4, 10, 3, C.g3);
      g.rect(3, top - 4, 2, 3, C.g2);
      g.rect(-6, top - 1, 12, 1, C.y2);
      g.rect(-8, top, 16, 2, C.g3);
      g.rect(-dir * 8 - 1, top + 1, 3, 2, C.g2);
      g.rect(-7, top + 10, 14, 2, C.s4);
      g.rect(-1, top + 12, 2, 3, C.y2);
    }
    if (kind === "ops") {
      // A headset over a flat cap of its own colour, and a red neckerchief.
      g.rect(-6, top - 2, 12, 2, C.s4);
      g.rect(-4, top - 4, 8, 2, C.s5);
      g.rect(dir > 0 ? -8 : 6, top + 3, 3, 6, C.r2);
      g.rect(dir > 0 ? -8 : 7, top + 3, 1, 6, C.r3);
      g.vline(dir > 0 ? -7 : 6, top - 1, top + 2, C.k2);
      g.line(dir * -6, top + 9, dir * 2, top + 11, C.k2);
      g.rect(dir * 2, top + 10, 2, 2, C.r3);
      g.rect(-6, top + 13, 12, 1, C.w3);
      g.rect(-1, top + 13, 2, 1, C.y3);
    }
    // Near arm over the body.
    limb(g, dir * 5 - 1, by - 7, near.x, near.y, body[2], hands[0] ? 0 : dir * 1);
    g.rect(near.x, near.y, 2, 2, body[3]);
  });
}
function face(g, x, y, eyes, c) {
  c += GLOW;
  if (eyes === "shut") g.rect(x, y + 1, 2, 1, C.s3);
  else if (eyes === "happy") {
    g.rect(x, y, 2, 1, c);
    g.set(x - 1, y + 1, c);
    g.set(x + 2, y + 1, c);
  } else if (eyes === "wide") g.rect(x, y - 1, 2, 4, c);
  else if (eyes === "down") g.rect(x, y + 1, 2, 2, c);
  else if (eyes === "up") g.rect(x, y - 1, 2, 2, c);
  else g.rect(x, y, 2, 3, c);
}

const ZACH = {
  head: [
    "...hh.hhh...",
    "..hhHhhhhhh.",
    ".hhHHhhhhhhh",
    ".hhhhhhhhhhh",
    ".hhhhhhffhfh",
    ".hhhfffffff.",
    ".hhfffKffKf.",
    ".hFfffKffKff",
    "..Fffffffff.",
    "..bfffMMMf..",
    "..bbffffbb..",
    "...bbbbbb...",
  ],
  key: { h: C.w2, H: C.w3, f: C.h3, F: C.h2, K: C.k0, M: C.h1, b: C.h2 },
};
const ROSA = {
  head: [
    "...ss.......",
    "..sSSs......",
    "..ssssSSSs..",
    ".ssSSSSSSSs.",
    ".sSSSSSSSSSs",
    ".sSSffffffS.",
    ".sSffYYfYYf.",
    ".sfffYKfYKf.",
    "..ffffffffff",
    "..FffffMMf..",
    "..FFffffff..",
    "....FFFF....",
  ],
  key: { s: C.s3, S: C.s4, f: C.h1, F: C.h0, K: C.k0, M: C.r3, Y: C.y3 },
};

/** Zach or Rosa. The same pose as a helper, plus lean (pixels the head goes forward) and mouth. */
export function person(grid, who, x, y, pose = {}) {
  const { dir = 1, gone = 0, spread = 0, hands = [], lean = 0, nod = 0, shut = false, bend = 0 } = pose;
  const zach = who === "zach";
  const step = gait(gone, 13, 4, spread);
  const shirt = zach ? [C.r0, C.r1, C.r2] : [C.y0, C.y1, C.y2];
  const legs = zach ? [C.k1, C.n1, C.n2] : [C.k1, C.p0, C.p1];
  const skin = zach ? C.h3 : C.h1;
  outlined(grid, Math.round(x), Math.round(y), (g) => {
    const up = -step.bob;
    const hip = -13 + up + bend;
    const rest = [{ x: dir * 4 + step.b.x * dir * 0.4, y: hip - 1 }, { x: -dir * 4 + step.a.x * dir * 0.4, y: hip - 1 }];
    const [near, far] = [hands[0] ?? rest[0], hands[1] ?? rest[1]];
    const sy = hip - 13; // shoulders
    limb(g, lean * 0.6 - dir * 1 - 1, sy + 3, far.x, far.y, shirt[0], hands[1] ? 0 : -dir * 1.5, 3);
    g.rect(far.x, far.y, 3, 3, skin);
    for (const [foot, side] of [[step.b, 1], [step.a, -1]]) {
      const fx = foot.x * dir + side * dir * 2 - 1;
      const fy = -Math.round(foot.y);
      const knee = (foot.x * dir) / 2 + dir * (foot.y > 0 ? 2.5 : 0.6) + side * dir * 1.5 - 1;
      const c = side > 0 ? legs[2] : legs[1];
      g.line(side * dir * 1.5 - 1, hip, knee, (hip + fy) / 2 - 1, c, 3);
      g.line(knee, (hip + fy) / 2 - 1, fx, fy - 4, c, 3);
      g.rect(dir > 0 ? fx : fx - 2, fy - 3, 5, 3, zach ? C.w2 : C.k2);
      g.rect(dir > 0 ? fx : fx - 2, fy - 1, 5, 1, C.w0);
    }
    // Body.
    for (let j = 0; j < 15; j++) {
      const shift = Math.round(lean * (1 - j / 15) * 0.7);
      const half = j < 2 ? 4 : 5;
      for (let i = -half; i < half; i++) {
        let c = i < -2 ? shirt[2] : i > 2 ? shirt[0] : shirt[1];
        const front = dir * i;
        if (zach && j > 3 && front > -3) c = front > 3 ? C.n1 : i < 1 ? C.n3 : C.n2; // the apron
        if (zach && j > 3 && j < 6 && front > -3 && front < 0) c = C.n4;
        if (zach && j === 9 && front > -2 && front < 3) c = C.n1;
        if (!zach && front > 0 && front < 3) c = C.s5; // blouse under the cardigan
        if (!zach && front === 0) c = shirt[0];
        g.set(i + shift, sy + j, c);
      }
    }
    if (zach) g.line(-dir * 2 + lean * 0.6, sy + 4, dir * 1 + lean * 0.6, sy, C.n3);
    const { head, key } = zach ? ZACH : ROSA;
    const hx = Math.round(lean) + (dir > 0 ? -5 : -7);
    const hy = sy - 12 + Math.round(nod);
    g.rect(-1 + lean * 0.8, sy - 2, 3, 3, zach ? C.h2 : C.h0);
    g.art(head, shut ? { ...key, K: zach ? C.h1 : C.h0 } : key, hx, hy, dir < 0);
    if (zach) {
      const ear = dir > 0 ? hx + 3 : hx + 8;
      g.rect(ear, hy + 7, 1, 2, C.h1);
      g.line(ear - dir * 2, hy + 5, ear + dir * 3, hy + 3, C.y2); // pencil
    }
    limb(g, lean * 0.6 + dir * 3 - 1, sy + 3, near.x, near.y, shirt[2], hands[0] ? 0 : dir * 1.5, 3);
    g.rect(near.x, near.y, 3, 3, skin);
  });
}

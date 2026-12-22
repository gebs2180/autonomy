/**
 * The close-ups. Each fills the picture above the earth strip, at the same pixel size as everything else: a close-up is
 * drawn larger, never enlarged. Each function puts its parts on the stage from back to front, so the overlap check
 * reads the close-ups as well.
 */
import { boards, scribble } from "./buildings.mjs";
import { leaves } from "./nature.mjs";
import { bake, bayer, C, GLOW, H, rand, textWidth, W, write } from "./px.mjs";

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (u) => ((u = clamp(u)), u * u * (3 - 2 * u));
const mix = (a, b, u) => Math.round(a + (b - a) * ease(u));
const FOOT = 182;

/** Puts parts on the stage in the order they are named, each in front of the last. */
const layers = (stage) => {
  let n = 100;
  return (id, z, draw, moves = false) => stage.put(id, z, draw, { order: n++, moves });
};

/** A block with cut corners, lit from the upper left. */
function block(g, x, y, w, h, [dark, mid, light], cut = 3) {
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const [a, b] = [Math.min(i, w - 1 - i), Math.min(j, h - 1 - j)];
      if (a + b < cut) continue;
      const edge = a + b === cut || a === 0 || b === 0;
      const shade = i > w - 7 + bayer(i, j) * 4 || j > h - 7 + bayer(i, j) * 4;
      const lit = i < 5 + bayer(i, j) * 3 || j < 4 + bayer(i, j) * 2;
      g.set(x + i, y + j, edge ? C.k1 : shade ? dark : lit ? light : mid);
    }
}
const MITT = [C.s3, C.s4, C.s5];
/** A sleeve from the shoulder to a mitt. */
function arm(g, [x0, y0], [x1, y1], [dark, mid, light], w = 12) {
  g.line(x0, y0, x1, y1, C.k1, w + 2);
  g.line(x0, y0, x1, y1, mid, w);
  g.line(x0, y0 + 3, x1, y1 + 3, dark, w - 7);
  g.line(x0, y0 - 3, x1, y1 - 3, light, w - 9);
  block(g, x1 - 9, y1 - 9, 18, 18, MITT, 5);
}
export function tick(g, x, y, c = C.g3) {
  g.line(x, y + 4, x + 3, y + 7, c, 2);
  g.line(x + 3, y + 7, x + 10, y, c, 2);
}
export function cross(g, x, y, c = C.r2) {
  g.line(x, y, x + 8, y + 8, c, 2);
  g.line(x + 8, y, x, y + 8, c, 2);
}

/* ---------------------------------------------------------------- the wall of notices */

const wall = bake(W, H, (g) => {
  boards(g, 0, 0, W, FOOT, [C.w2, C.w4, C.w5, C.w6], { wide: 200, seed: 40, nails: false });
  for (let y = 0; y < FOOT; y++) for (let x = 0; x < W; x++) if (rand(x, y, 41) < 0.06) g.set(x, y, C.w3);
  g.rect(0, 0, W, 9, C.w2);
  g.rect(0, 9, W, 1, C.w0);
  const sheets = [
    { x: 14, w: 108, head: "FORUM", c: C.t1, say: ["\"Is my clock", "ready yet?\""] },
    { x: 138, w: 108, head: "REVIEWS", c: C.r1, say: ["\"Rang 3 times", "to find out.\""] },
    { x: 262, w: 108, head: "TRADE NEWS", c: C.n2, say: ["Small shops,", "busy phones"] },
  ];
  sheets.forEach(({ x, w, head, c, say }, i) => {
    const y = 26 + (i % 2) * 7;
    g.rect(x + 3, y + 3, w, 122, C.w2);
    g.rect(x, y, w, 122, C.s5);
    g.vline(x + w - 1, y, y + 121, C.s3);
    g.hline(x, x + w - 1, y + 121, C.s3);
    g.rect(x, y, w, 20, c);
    write(g, head, x + w / 2, y + 15, C.s5, { align: 0.5 });
    g.disc(x + w / 2, y - 1, 3, C.r2);
    g.set(x + w / 2 - 1, y - 2, C.r3);
    say.forEach((line, n) => write(g, line, x + 8, y + 40 + n * 15, C.k1));
    if (i === 1)
      for (let s = 0; s < 5; s++) {
        const [sx, sy] = [x + 15 + s * 17, y + 69];
        const on = s < 2 ? C.y1 : C.s4;
        g.poly([[sx, sy - 6], [sx + 2, sy - 2], [sx + 7, sy - 1], [sx + 3, sy + 2], [sx + 5, sy + 7], [sx, sy + 4], [sx - 5, sy + 7], [sx - 3, sy + 2], [sx - 7, sy - 1], [sx - 2, sy - 2]], on);
      }
    scribble(g, x + 9, y + (i === 1 ? 86 : 70), w - 18, i === 1 ? 6 : 9, C.s3, i + 4, 5);
  });
});
/** Rosa's tag, caught on the forum sheet. */
function bigTag(g, x, y) {
  g.poly([[x, y + 6], [x + 6, y], [x + 26, y], [x + 32, y + 6], [x + 32, y + 40], [x, y + 40]], C.y4);
  g.vline(x + 32, y + 6, y + 40, C.y2);
  g.hline(x, x + 32, y + 40, C.y2);
  g.disc(x + 16, y + 6, 2, C.r2);
  g.line(x + 16, y + 4, x + 24, y - 9, C.w1);
  g.ring(x + 16, y + 21, 8, C.r1, 2);
  g.line(x + 16, y + 21, x + 16, y + 16, C.k1);
  g.line(x + 16, y + 21, x + 20, y + 21, C.k1);
  g.hline(x + 5, x + 27, y + 34, C.k3);
}
export function notices(stage, { sheet = 0, links = 0 }) {
  const put = layers(stage);
  put("wall of notices", [-9, -6], (g) => {
    g.blit(wall, 0, 0);
    bigTag(g, 84, 99);
  });
  if (sheet > 0) put("idea sheet", [2, 3], (g) => ideaSheet(g, sheet, links), true);
}
function ideaSheet(g, sheet, links) {
  const [w, h] = [236, 112];
  const [x, y] = [74, mix(FOOT + 6, 64, sheet)];
  g.rect(x + 4, y + 4, w, h + 60, C.w1);
  g.box(x, y, w, h + 60, C.y4, C.w1);
  g.rect(x + 1, y + 1, w - 2, 21, C.t1);
  write(g, "One problem, written up", x + 12, y + 16, C.s5);
  write(g, "\"Is my clock ready yet?\"", x + 12, y + 41, C.k0);
  g.hline(x + 12, x + w - 13, y + 49, C.y2);
  const rows = ["Links to where it was said", "Dates for every one"];
  rows.forEach((row, i) => {
    if (links > i) tick(g, x + 13, y + 57 + i * 22, C.g2);
    write(g, row, x + 32, y + 66 + i * 22, links > i ? C.k0 : C.s3);
  });
}

/* ---------------------------------------------------------------- the critic and the scales */

const garden = bake(W, H, (g) => {
  for (let i = 0; i < 9; i++) leaves(g, i * 50 - 6, 128 + rand(i, 50) * 14, 40, 34, [C.g0, C.g1, C.g1, C.g2, C.g3], 50 + i, 9);
  g.rect(0, 146, W, H - 146, C.g1);
  for (let y = 142; y < 184; y++) for (let x = 0; x < W; x++) if (rand(x, y, 51) < 0.3) g.set(x, y, rand(x, y, 52) < 0.5 ? C.g0 : C.g2);
});
function bigEye(g, x, y, c, shut, look = 0) {
  if (shut) g.rect(x - 4, y + 2, 9, 2, C.s3);
  else {
    g.rect(x - 4 + look, y - 6, 8, 13, c + GLOW);
    g.rect(x - 2 + look, y - 5, 2, 3, C.s5 + GLOW);
  }
}
function bigCritic(g, x, y, { shut = false, look = 0, nod = 0 } = {}) {
  y += nod;
  const body = [C.p0, C.p1, C.p2];
  // Arms go behind the body, down to the post of the scales.
  block(g, x - 50, y - 92, 100, 130, body, 14);
  for (let i = 0; i < 3; i++) g.hline(x - 34 + i, x - 14 - i * 3, y - 86 + i, C.p3);
  // Tufts of white hair and the last few on top.
  for (const side of [-1, 1]) for (const [dx, dy, r] of [[51, -80, 7], [55, -71, 6], [50, -65, 6]]) {
    g.disc(x + side * dx, y + dy, r + 1, C.k1);
    g.disc(x + side * dx, y + dy, r, side < 0 ? C.s5 : C.s4);
  }
  for (const [dx, h] of [[-8, 5], [-2, 8], [4, 6]]) g.line(x + dx, y - 92, x + dx + 3, y - 92 - h, C.s4, 2);
  // Face.
  block(g, x - 36, y - 74, 76, 50, [C.k1, C.k1, C.k1], 8);
  for (const dx of [-16, 20]) {
    bigEye(g, x + dx, y - 49, C.y4, shut, look);
    g.ring(x + dx, y - 49, 15, C.y1, 3);
    g.ring(x + dx, y - 49, 15, C.y3, 1);
  }
  g.rect(x - 1, y - 51, 6, 3, C.y1);
  // Bow tie.
  g.poly([[x - 16, y - 18], [x - 2, y - 11], [x - 2, y - 7], [x - 16, y]], C.r2);
  g.poly([[x + 18, y - 18], [x + 4, y - 11], [x + 4, y - 7], [x + 18, y]], C.r1);
  g.rect(x - 3, y - 13, 8, 9, C.r3);
}
const WORDS = ["real?", "pay?", "build?", "safe?"];
/** `stones` is how many of the four questions are weighed; the fraction is the next one in the critic's mitt. */
export function weighing(stage, { stones = 0, shut = false, nod = 0, lean = 1 }) {
  const put = layers(stage);
  put("critic's garden", [-9, -8], (g) => g.blit(garden, 0, 0));
  // The beam tips as a stone comes to rest, not before.
  const SET = 0.68;
  const down = (i) => ease((stones - i - SET) / 0.2);
  const load = down(0) + down(1) + down(2) + down(3);
  const tilt = Math.round(-14 + (load / 4) * 26 * lean);
  const [cx, cy] = [262, 58];
  const ends = [[cx - 62, cy + tilt], [cx + 62, cy - tilt]];
  const [left, right] = ends.map(([, y]) => y + 66);
  put("big critic", [-5, -3], (g) => bigCritic(g, 74, 144, { shut, look: 2, nod }), true);
  put("strings of the scales", [-2.5, -2], (g) => {
    for (const [ax, ay] of ends) for (const side of [-47, 47]) g.line(ax, ay + 4, ax + side, ay + 66, C.y0);
  }, true);
  put("post of the scales", [-1, 1], (g) => {
    g.rect(cx - 5, cy - 2, 10, FOOT - cy, C.k1);
    g.rect(cx - 4, cy - 1, 8, FOOT - cy, C.y1);
    g.rect(cx - 4, cy - 1, 3, FOOT - cy, C.y2);
    g.rect(cx - 30, FOOT - 9, 60, 9, C.k1);
    g.rect(cx - 29, FOOT - 8, 58, 8, C.y1);
    g.hline(cx - 29, cx + 28, FOOT - 8, C.y3);
  });
  put("beam of the scales", [1.1, 1.4], (g) => {
    for (const [ax, ay] of ends) {
      for (let d = -3; d <= 3; d++) g.line(cx, cy + d, ax, ay + d, Math.abs(d) === 3 ? C.k1 : d < 0 ? C.y3 : C.y1);
      g.disc(ax, ay, 4, C.k1);
      g.disc(ax, ay, 3, C.y3);
    }
    g.disc(cx, cy, 8, C.k1);
    g.disc(cx, cy, 7, C.y2);
    g.disc(cx - 1, cy - 1, 4, C.y3);
  }, true);
  ends.forEach(([ax], i) => put(`${i ? "right" : "left"} pan`, [1.1, 1.4], (g) => {
    const y = i ? right : left;
    for (let j = 0; j < 8; j++) g.hline(ax - 52 + j * 3, ax + 52 - j * 3, y + j, j === 0 ? C.y3 : j === 7 ? C.k1 : j < 4 ? C.y2 : C.y1);
  }, true));
  // The mark it has to beat.
  put("weight marked enough", [1.1, 1.4], (g) => {
    const x = ends[1][0];
    g.box(x - 28, right - 27, 56, 27, C.s1, C.k1);
    g.rect(x - 27, right - 26, 54, 2, C.s3);
    write(g, "enough", x, right - 10, C.s5, { align: 0.5 });
  }, true);
  // One stone for each question: up beside the pan, across under the beam, and down.
  const home = [100, 146];
  const rest = [home[0] - 6, home[1] + 10];
  let mitt = rest;
  WORDS.forEach((word, i) => {
    const u = clamp(stones - i);
    if (u <= 0) return;
    const [sx, sy] = [ends[0][0] + (i % 2 ? 1 : -45), left - 17 - (i >> 1) * 17];
    const high = sy - 20;
    const p = (a, b) => ease((u - a) / (b - a));
    const [x, y] = u >= SET ? [sx, sy] : [Math.round(home[0] + (sx - home[0]) * p(0.22, 0.55)), Math.round(u < 0.4 ? home[1] + (high - home[1]) * p(0, 0.22) : high + (sy - high) * p(0.55, SET))];
    if (u < 1) {
      mitt = [x - 4, y + 11];
      if (u > SET + 0.04) {
        const [q, r] = [p(SET + 0.04, 0.88), p(0.86, 1)];
        mitt = [Math.round(x - 4 + (rest[0] - x + 4) * q), Math.round(y + 11 + (rest[1] - y - 11) * r)];
      }
    }
    put(`stone ${word}`, [1.1, 1.4], (g) => {
      block(g, x, y, 44, 17, [[C.t0, C.t1, C.t2], [C.n1, C.n2, C.n3], [C.g1, C.g2, C.g3], [C.r0, C.r1, C.r2]][i], 3);
      write(g, word, x + 22, y + 13, C.s5, { align: 0.5 });
    }, true);
  });
  put("critic's arm", [2, 3], (g) => {
    arm(g, [34, 122], [40, 160], [C.p0, C.p1, C.p2]);
    arm(g, [110, 122], mitt, [C.p0, C.p1, C.p2]);
  }, true);
}

/* ---------------------------------------------------------------- the template */

const crateInside = bake(W, H, (g) => {
  boards(g, 0, 0, W, FOOT, [C.w0, C.w1, C.w2, C.w2], { wide: 16, seed: 60 });
  const [x, y, w, h] = [20, 14, 344, 162];
  g.rect(x, y, w, h, C.k1);
  boards(g, x + 1, y + 1, w - 2, h - 2, [C.w2, C.w4, C.w4, C.w5], { wide: 500, seed: 61, nails: false });
  for (const [a, b, c, d] of [[x, y, w, 9], [x, y + h - 9, w, 9], [x, y, 9, h], [x + w - 9, y, 9, h]]) {
    g.box(a, b, c, d, C.w5, C.w1);
    g.hline(a + 1, a + c - 2, b + 1, C.w6);
  }
  for (let i = 0; i < 4; i++) {
    const bx = x + 15 + i * 80;
    g.box(bx, y + 17, 74, 128, C.w1, C.w0);
    g.rect(bx + 1, y + 18, 72, 5, C.w0);
    g.rect(bx + 1, y + 118, 72, 26, C.w2);
    g.hline(bx + 1, bx + 72, y + 118, C.w4);
  }
});
const PARTS = [
  { name: "Sign-in", c: [C.n1, C.n2, C.n3], draw(g, x, y) {
    g.ring(x, y - 10, 11, C.s4, 4);
    g.box(x - 16, y - 8, 32, 27, C.y2, C.k1);
    g.rect(x - 15, y - 7, 30, 3, C.y3);
    g.disc(x, y + 3, 4, C.k1);
    g.rect(x - 1, y + 3, 3, 10, C.k1);
  } },
  { name: "Database", c: [C.t0, C.t1, C.t2], draw(g, x, y) {
    for (let i = 2; i >= 0; i--) {
      const at = y - 13 + i * 12;
      g.oval(x, at + 9, 20, 6, C.k1);
      g.rect(x - 20, at, 41, 9, C.k1);
      g.oval(x, at + 8, 19, 5, C.s2);
      g.rect(x - 19, at, 39, 8, C.s2);
      g.rect(x - 19, at, 9, 8, C.s4);
      g.oval(x, at, 19, 5, C.s4);
      g.rect(x + 11, at + 5, 3, 3, C.g4);
    }
  } },
  { name: "Payments", c: [C.p0, C.p1, C.p2], draw(g, x, y) {
    block(g, x - 25, y - 16, 50, 33, [C.r1, C.r2, C.r3], 3);
    g.rect(x - 24, y - 9, 48, 6, C.k2);
    g.rect(x - 19, y + 4, 11, 7, C.y3);
    g.hline(x + 2, x + 18, y + 8, C.s5);
  } },
  { name: "The rest", c: [C.y0, C.y0, C.y1], draw(g, x, y) {
    g.box(x - 24, y - 21, 48, 40, C.s5, C.k1);
    g.rect(x - 23, y - 20, 46, 8, C.n3);
    g.ring(x - 10, y + 1, 8, C.y1, 2);
    g.line(x - 10, y + 1, x - 10, y - 4, C.k1);
    g.line(x - 10, y + 1, x - 7, y + 2, C.k1);
    scribble(g, x + 4, y - 6, 16, 3, C.s2, 5);
    g.rect(x - 18, y + 11, 36, 5, C.g3);
  } },
];
/** `shown` counts the parts named so far; the fourth is carried in by a builder's glove. */
export function template(stage, { shown = 0, rest = 0, beat = -1 }) {
  const put = layers(stage);
  put("inside of the template", [-9, -6], (g) => g.blit(crateInside, 0, 0));
  put("parts of the template", [1, 3], (g) => parts(g, shown, rest, beat), true);
}
function parts(g, shown, rest, beat) {
  if (beat >= 0 && rest === 0) {
    // The space for the rest: a dashed outline that walks round.
    const [x, y, w, h] = [291, 58, 42, 48];
    const around = 2 * (w + h);
    for (let i = 0; i < around; i++) {
      if ((i + Math.floor(beat * 12)) % 8 > 3) continue;
      const [px, py] = i < w ? [i, 0] : i < w + h ? [w, i - w] : i < 2 * w + h ? [2 * w + h - i, h] : [0, around - i];
      g.rect(x + px, y + py, 2, 2, C.y3);
    }
  }
  PARTS.forEach((part, i) => {
    const bx = 35 + i * 80;
    const cx = bx + 37;
    const u = i < 3 ? 1 : ease(rest);
    const lit = i < 3 ? shown > i : rest >= 1;
    if (i === 3 && rest > 0) {
      const x = cx + Math.round((1 - u) * 130);
      part.draw(g, x, 80);
      // The glove holds the lower right corner of the page.
      block(g, x + 14, 92, 26, 20, [C.y0, C.y1, C.y3], 5);
      block(g, x + 12, 88, 9, 12, [C.y0, C.y1, C.y3], 3);
      boardsArm(g, x + 38, 96);
    } else if (i < 3) part.draw(g, cx, 80);
    if (lit) {
      g.rect(bx + 1, 133, 72, 25, part.c[1]);
      g.hline(bx + 1, bx + 72, 133, part.c[2]);
      write(g, part.name, cx, i === 2 ? 144 : 150, C.s5, { align: 0.5 });
      if (i === 2) write(g, "test mode", cx, 156, C.y3, { align: 0.5 });
    }
  });
}
function boardsArm(g, x, y) {
  g.rect(x, y - 3, W - x + 2, 17, C.k1);
  g.rect(x, y - 2, W - x + 2, 15, C.y1);
  g.rect(x, y - 2, W - x + 2, 4, C.y2);
  g.rect(x, y - 3, 6, 17, C.y3);
}

/* ---------------------------------------------------------------- the five checks */

const lampRail = bake(W, H, (g) => {
  boards(g, 0, 0, W, FOOT, [C.w0, C.w1, C.w2, C.w2], { wide: 21, seed: 70 });
  g.rect(0, 12, W, 8, C.w4);
  g.hline(0, W - 1, 12, C.w6);
  g.hline(0, W - 1, 19, C.w0);
});
const bulbAt = (i) => 41 + i * 75.5;
/** state per lamp 0 off, 1 green, 2 red; `at` 0 to 1 moves the pointer through the app. */
export function checks(stage, options) {
  layers(stage)("lamps and app, close", [-9, -6], (g) => lampsAndApp(g, options), true);
}
function lampsAndApp(g, { state, pointer = 0, title = "" }) {
  g.blit(lampRail, 0, 0);
  ["types", "style", "tests", "build", "browser"].forEach((word, i) => {
    const x = Math.round(bulbAt(i));
    const s = state[i];
    g.rect(x - 1, 20, 3, 12, C.k0);
    g.rect(x - 8, 30, 17, 6, C.k1);
    g.rect(x - 7, 31, 15, 2, C.s1);
    const [dark, mid, light] = s === 1 ? [C.g2, C.g3, C.g4] : s === 2 ? [C.r1, C.r2, C.r3] : [C.s0, C.s0, C.s1];
    const on = s ? GLOW : 0;
    g.disc(x, 50, 16, C.k1);
    g.disc(x, 50, 15, dark + on);
    g.disc(x - 1, 49, 12, mid + on);
    g.disc(x - 3, 46, 6, light + on);
    if (s === 1) tick(g, x - 6, 47, C.s5 + GLOW);
    if (s === 2) cross(g, x - 5, 46, C.s5 + GLOW);
    g.box(x - 33, 70, 66, 19, s === 1 ? C.g1 : s === 2 ? C.r1 : C.k2, C.k0);
    g.hline(x - 32, x + 31, 71, s === 1 ? C.g3 : s === 2 ? C.r2 : C.k3);
    write(g, word, x, 84, C.s5 + on, { align: 0.5 });
  });
  // The app, open in a browser on the bench.
  const [x, y, w, h] = [82, 98, 220, 84];
  g.box(x, y, w, h + 6, C.s5 + GLOW, C.k0);
  g.rect(x + 1, y + 1, w - 2, 13, C.s3 + GLOW);
  for (const [i, c] of [[0, C.r2], [1, C.y2], [2, C.g3]]) g.disc(x + 9 + i * 9, y + 7, 2, c + GLOW);
  g.rect(x + 40, y + 4, 130, 8, C.s5 + GLOW);
  g.rect(x + 1, y + 14, w - 2, 15, C.n3 + GLOW);
  write(g, title || "Rosa's Clocks", x + 9, y + 26, C.s5 + GLOW);
  g.ring(x + 35, y + 55, 17, C.y1 + GLOW, 3);
  g.line(x + 35, y + 55, x + 35, y + 43, C.k1 + GLOW, 2);
  g.line(x + 35, y + 55, x + 43, y + 59, C.k1 + GLOW, 2);
  write(g, "Is mine ready?", x + 66, y + 45, C.k1 + GLOW);
  const pressed = pointer > 0.55 && pointer < 0.72;
  const done = pointer >= 0.72;
  const bad = state[4] === 2;
  const c = done ? (bad ? C.r1 : C.g2) : C.n2;
  g.box(x + 66, y + 53 + (pressed ? 1 : 0), 96, 21, c + GLOW, C.k1 + GLOW);
  if (!pressed) g.hline(x + 67, x + 160, y + 54, (done ? (bad ? C.r2 : C.g3) : C.n3) + GLOW);
  write(g, done ? (bad ? "Oops" : "Ready!") : "Look it up", x + 114, y + 68 + (pressed ? 1 : 0), C.s5 + GLOW, { align: 0.5 });
  if (pointer > 0) {
    const px = mix(x + 196, x + 136, pointer / 0.5);
    const py = mix(y + 34, y + 64, pointer / 0.5);
    const rows = ["k", "kk", "kwk", "kwwk", "kwwwk", "kwwwwk", "kwwwwwk", "kwwwwwwk", "kwwwwkkk", "kwkwwk", "kk.kwwk", "k..kwwk", "....kk"];
    g.art(rows, { k: C.k0 + GLOW, w: C.s5 + GLOW }, px, py);
  }
}

/* ---------------------------------------------------------------- what Zach writes down */

const slateBack = bake(W, H, (g) => {
  boards(g, 0, 0, W, FOOT, [C.w1, C.w3, C.w3, C.w4], { wide: 14, seed: 80 });
  g.box(14, 8, 356, 170, C.w5, C.w0);
  g.hline(15, 368, 9, C.w6);
  g.box(22, 16, 340, 154, C.t0, C.w1);
  for (let i = 0; i < 700; i++) g.set(24 + rand(i, 1, 81) * 336, 18 + rand(i, 2, 81) * 150, C.g0);
  for (let i = 0; i < 9; i++) {
    const [x, y] = [30 + rand(i, 3, 81) * 270, 24 + rand(i, 4, 81) * 130];
    for (let k = 0; k < 60; k++) if (rand(i, k, 82) < 0.35) g.set(x + k, y + Math.sin(k / 14) * 4, C.t1);
  }
});
function chalkHand(g, x, y, pencil) {
  // Zach's hand, with the tip of the chalk or the pencil at x, y and the sleeve going off to the lower right.
  if (pencil) {
    g.line(x + 1, y + 1, x + 18, y + 18, C.k1, 7);
    g.line(x + 5, y + 5, x + 18, y + 18, C.y2, 5);
    g.line(x + 3, y + 3, x + 5, y + 5, C.h3, 3);
    g.rect(x, y, 3, 3, C.k1);
    [x, y] = [x + 8, y + 8];
  } else {
    g.line(x, y, x + 7, y + 7, C.k1, 5);
    g.line(x + 1, y + 1, x + 8, y + 8, C.s5, 3);
  }
  g.poly([[x + 24, y + 30], [x + 44, y + 22], [x + 212, y + 218], [x + 166, y + 230]], C.k1);
  g.poly([[x + 26, y + 31], [x + 43, y + 24], [x + 210, y + 218], [x + 168, y + 228]], C.r1);
  g.poly([[x + 38, y + 26], [x + 43, y + 24], [x + 210, y + 218], [x + 198, y + 222]], C.r2);
  for (const [dx, dy, r] of [[19, 19, 12], [11, 11, 6], [10, 19, 6], [15, 27, 6]]) g.disc(x + dx, y + dy, r + 1, C.k1);
  g.disc(x + 19, y + 19, 12, C.h2);
  g.disc(x + 17, y + 17, 9, C.h3);
  for (const [dx, dy] of [[11, 11], [10, 19], [15, 27]]) {
    g.disc(x + dx, y + dy, 5, C.h3);
    g.line(x + dx + 2, y + dy + 5, x + dx + 9, y + dy + 5, C.h1);
  }
}
const paperBack = bake(W, H, (g) => {
  boards(g, 0, 0, W, FOOT, [C.w2, C.w4, C.w4, C.w5], { wide: 200, seed: 83, nails: false });
  g.box(27, 13, 306, 168, C.w1, C.w1);
  g.box(24, 10, 306, 168, C.s5, C.k1);
  g.rect(25, 11, 304, 2, C.s4);
  for (const y of [90, 118, 146]) g.hline(40, 313, y, C.s3);
  g.vline(35, 11, 176, C.r3);
});
/** `lines` are {text, y, c, from, till}; the hand follows whichever is being written, in chalk or on paper. */
export function writing(stage, t, lines, { paper = false } = {}) {
  const put = layers(stage);
  put(paper ? "big sheet" : "big slate", [-9, -6], (g) => g.blit(paper ? paperBack : slateBack, 0, 0));
  let hand = [250, 190];
  let last = null;
  for (const line of lines) {
    const u = clamp((t - line.from) / (line.till - line.from));
    if (u <= 0) break;
    const shown = Math.ceil(u * line.text.length);
    const x = line.x ?? 40;
    put("chalk writing", [-6, -5], (g) => write(g, line.text, x, line.y, line.c ?? (paper ? C.k1 : C.s5), { shown, name: line.name }));
    const at = x + textWidth(line.text.slice(0, shown), line.name);
    const here = [at, line.y - 6 + Math.round(Math.sin(t * 34) * 3)];
    hand = u < 1 ? here : [at, line.y - 6];
    last = { line, hand };
  }
  if (last && t > last.line.till) {
    // Moves on to the next line, or away when there is none.
    const next = lines[lines.indexOf(last.line) + 1];
    const to = next ? [next.x ?? 40, next.y - 6] : [330, 200];
    const u = next ? (t - last.line.till) / Math.max(0.2, next.from - last.line.till) : (t - last.line.till) / 0.7;
    hand = [mix(last.hand[0], to[0], u), mix(last.hand[1], to[1], u)];
  } else if (!last) hand = [mix(300, lines[0].x ?? 40, (t - lines[0].from + 0.5) / 0.5), mix(190, lines[0].y - 6, (t - lines[0].from + 0.5) / 0.5)];
  put(paper ? "Zach's hand with the pencil" : "Zach's hand with the chalk", [2, 3], (g) => chalkHand(g, ...hand, paper), true);
}

/* ---------------------------------------------------------------- the checker's list */

function bigChecker(g, x, y, { shut = false, eyes = C.s5, look = 0 } = {}) {
  for (let j = 34; j < 150; j++) {
    const half = 52 + (j - 34) * 0.18;
    for (let i = -Math.round(half); i <= half; i++) {
      const [px, py] = [x + i, y - 130 + j];
      const edge = Math.abs(i) > half - 1;
      const u = i / half;
      const d = bayer(px, py) * 0.3;
      g.set(px, py, edge ? C.k1 : u + d > 0.72 ? C.g1 : u + d < -0.45 ? C.g3 : C.g2);
    }
  }
  block(g, x - 34, y - 86, 70, 46, [C.k1, C.k1, C.k1], 10);
  for (const dx of [-14, 18]) bigEye(g, x + dx, y - 63, eyes, shut, look);
  // The rain hat: a round crown, a band, and a brim that is longer at the back.
  for (let j = 0; j < 27; j++) {
    const half = 42 * Math.sqrt(1 - ((26 - j) / 28) ** 2);
    for (let i = -Math.round(half); i <= half; i++) {
      const [px, py] = [x + i, y - 126 + j];
      const u = i / 42 + bayer(px, py) * 0.3;
      g.set(px, py, Math.abs(i) > half - 1 || j === 0 ? C.k1 : j > 20 ? (j === 21 ? C.y3 : C.y2) : u > 0.62 ? C.g2 : u < -0.3 ? C.g4 : C.g3);
    }
  }
  block(g, x - 58, y - 100, 116, 13, [C.g1, C.g3, C.g4], 5);
  // The collar and a button.
  block(g, x - 52, y - 34, 106, 10, [C.s2, C.s4, C.s5], 3);
  g.rect(x - 5, y - 18, 12, 12, C.k1);
  g.rect(x - 4, y - 17, 10, 10, C.y2);
  g.rect(x - 4, y - 17, 10, 2, C.y3);
}
function bigLantern(g, x, y, lit = true) {
  g.ring(x, y - 40, 11, C.s2, 2);
  block(g, x - 17, y - 34, 34, 10, [C.g0, C.g1, C.g2], 3);
  g.rect(x - 14, y - 24, 28, 34, C.k1);
  g.rect(x - 12, y - 24, 24, 33, lit ? C.y2 + GLOW : C.k2);
  if (lit) {
    g.oval(x, y - 7, 9, 14, C.y3 + GLOW);
    g.oval(x, y - 4, 5, 9, C.y4 + GLOW);
  }
  for (const dx of [-14, 12]) g.rect(x + dx, y - 24, 3, 34, C.g1);
  block(g, x - 17, y + 9, 34, 9, [C.g0, C.g1, C.g2], 3);
}
const QUESTIONS = ["Does it answer?", "Private pages locked?", "Latest version live?", "Can it send email?"];
const BUSHES = (g) => {
  for (let i = 0; i < 9; i++) leaves(g, i * 50 - 6, 134 + rand(i, 90) * 14, 40, 34, [C.g0, C.g0, C.g1, C.g1, C.g2], 90 + i, 9);
  g.rect(0, 150, W, 34, C.g1);
};
/** `sway` lets the lantern swing a little in the checker's mitt. */
export function checklist(stage, { ticks = 0, shut = false, sway = 0 }) {
  const put = layers(stage);
  put("bushes", [-9, -8], BUSHES);
  put("big checker", [-5, -3], (g) => bigChecker(g, 60, 164, { shut, look: 3 }), true);
  put("big lantern", [-2, -1], (g) => bigLantern(g, 137 + sway, 146), true);
  put("checker's arm", [-0.9, 0], (g) => arm(g, [104, 122], [137, 105], [C.g1, C.g2, C.g3]), true);
  put("the checker's list", [2, 4], (g) => list(g, ticks));
}
function list(g, ticks) {
  const [x, y, w] = [164, 16, 210];
  g.box(x, y, w, 176, C.w3, C.w0);
  g.hline(x + 1, x + w - 2, y + 1, C.w5);
  g.rect(x + 9, y + 12, w - 18, 170, C.y4);
  g.rect(x + w - 10, y + 12, 1, 170, C.y2);
  g.box(x + w / 2 - 22, y - 5, 44, 14, C.s3, C.k1);
  g.hline(x + w / 2 - 20, x + w / 2 + 20, y - 3, C.s5);
  write(g, "Rosa's app", x + 20, y + 32, C.r1);
  g.hline(x + 20, x + w - 22, y + 37, C.y2);
  QUESTIONS.forEach((q, i) => {
    const at = y + 48 + i * 27;
    g.box(x + 19, at, 17, 17, C.s5, C.k1);
    if (ticks > i) tick(g, x + 21, at + 3, C.g2);
    write(g, q, x + 43, at + 13, C.k0);
  });
}

/* ---------------------------------------------------------------- the magnifying glass on the last change */

const CODE = [
  [0, [[24, "p"], [40, "b"]]], [1, [[14, "o"], [58, "w"], [18, "g"]]], [1, [[30, "b"], [44, "w"]]], [2, [[22, "o"], [36, "g"]]],
  [2, [[18, "p"], [52, "w"]]], [1, [[10, "w"]]], [1, [[34, "b"], [26, "o"], [30, "w"]]], [0, [[8, "w"]]],
];
const INKS = { p: C.p3, b: C.n4, o: C.y1, w: C.s4, g: C.g4 };
/** `lens` is where the glass is, `found` 0 to 1 how sure it is, `fixed` whether the line is mended. */
export function lineByLine(stage, { lens, found = 0, fixed = false }) {
  const put = layers(stage);
  put("the last change", [-9, -6], (g) => lastChange(g, found, fixed));
  if (lens) put("big magnifying glass", [2, 3], (g) => bigGlass(g, ...lens, found && !fixed && lens[1] < 114 ? "[0]" : ""), true);
}
function lastChange(g, found, fixed) {
  boards(g, 0, 0, W, FOOT, [C.w0, C.w1, C.w2, C.w2], { wide: 27, seed: 100 });
  const [x, y] = [28, 14];
  g.box(x, y, 328, 180, C.k1, C.k0);
  g.rect(x + 1, y + 1, 326, 19, C.n1);
  g.box(x + 8, y + 4, 92, 17, C.k1, C.n3);
  write(g, "Last change", x + 15, y + 17, C.s5);
  const row = (n) => y + 30 + n * 16;
  CODE.forEach(([deep, words], n) => {
    let at = x + 34 + deep * 18;
    write(g, String(n + 1), x + 10, row(n) + 7, C.k3, { name: "small" });
    if (n === 4 || (n === 7 && found > 0)) return; // line 8 makes room for the note
    for (const [w, c] of words) {
      g.rect(at, row(n), w, 5, INKS[c]);
      at += w + 7;
    }
  });
  const bad = row(4);
  if (found > 0) {
    g.rect(x + 1, bad - 7, 326, 18, fixed ? C.g1 : C.r0);
    g.rect(x + 1, bad - 7, 4, 18, fixed ? C.g4 : C.r2);
  }
  if (fixed) {
    g.box(x + 34, y + 141, 150, 19, C.n3, C.n4);
    tick(g, x + 41, y + 146, C.g4);
    write(g, "Fix by: ops agent", x + 59, y + 154, C.s5);
  }
  write(g, "5", x + 10, bad + 7, C.s4, { name: "text" });
  // It works until somebody has no clocks at all: the kind of fault that five checks can miss.
  write(g, fixed ? "show(clocks[0]?.name)" : "show(clocks[0].name)", x + 72, bad + 7, found > 0 ? C.s5 : C.s3);
  if (found > 0 && !fixed) {
    g.box(x + 10, y + 145, 172, 19, C.r0, C.r2);
    write(g, "Breaks on an empty list", x + 18, y + 158, C.s5);
  }
  const from = x + 72 + textWidth("show(clocks");
  if (found > 0 && !fixed) for (let i = 0; i < textWidth("[0]"); i++) g.set(from + i, bad + 10 + (i % 4 < 2 ? 0 : 1), C.r3);
}
/** A brighter disc over the page, a brass rim and a red handle. */
function bigGlass(g, lx, ly, word) {
  const R = 44;
  for (let j = -R; j <= R; j++)
    for (let i = -R; i <= R; i++) {
      if (i * i + j * j > R * R) continue;
      const c = g.get(lx + i, ly + j) & 127;
      if (c === C.k1) g.set(lx + i, ly + j, C.n1);
      if ((i + j === -34 || i + j === -35 || i + j === -39) && i < -4 && j < -4) g.set(lx + i, ly + j, C.n4);
    }
  if (word) {
    // The part that breaks, large in the glass.
    for (let j = -19; j <= 18; j++) for (let i = -R; i <= R; i++) if (i * i + j * j <= R * R) g.set(lx + i, ly + j, C.r0);
    write(g, word, lx + 1, ly + 8, C.s5, { align: 0.5, name: "title" });
  }
  g.line(lx + 33, ly + 33, lx + 79, ly + 79, C.k1, 11);
  g.line(lx + 34, ly + 34, lx + 78, ly + 78, C.r1, 9);
  g.line(lx + 36, ly + 33, lx + 78, ly + 75, C.r2, 4);
  g.ring(lx, ly, R + 4, C.k1, 6);
  g.ring(lx, ly, R + 3, C.y1, 4);
  g.ring(lx, ly, R + 3, C.y3, 1);
}

/**
 * The shed, the fences and gates, Rosa's shop, the wall of notices and the booth. World places are in PLACE.
 * Doors in side walls are seen edge on: shut, a door is a thin upright strip; open, it stands out flat behind the path.
 */
import { bayer, C, GLOW, rand, textWidth, write } from "./px.mjs";
import { FLOOR } from "./nature.mjs";

export const PLACE = {
  shopLeft: 22, shopRight: 250, // Rosa's walls
  wallLeft: 386, wallRight: 592, // the wall of notices
  gateIn: 610, // the garden gate
  shedLeft: 990, shedRight: 1190, // the shed's outer edges
  gateOut: 1428, // the gate to the green
  booth: 1530,
};
export const EAVES = 90;
export const WALL = 5; // how thick a side wall is
const DOOR = 47; // how high a doorway is
const S = PLACE;

/** Upright boards with grain, knots, nails and a lit edge. */
export function boards(grid, x, y, w, h, ramp, { wide = 9, seed = 1, nails = true } = {}) {
  const [gap, dark, mid, light] = ramp;
  for (let i = 0; i < w; i++) {
    const board = Math.floor(i / wide);
    const at = i % wide;
    const tone = rand(board, 1, seed);
    for (let j = 0; j < h; j++) {
      let c = tone < 0.3 ? dark : mid;
      const grain = rand(Math.floor(i * 1.0), Math.floor((j + rand(i, board, seed) * 20) / 7), seed + 5);
      if (grain < 0.16) c = tone < 0.3 ? gap : dark;
      else if (grain > 0.92) c = light;
      if (at === 0) c = gap;
      if (at === 1 && grain > 0.35) c = light;
      grid.set(x + i, y + j, c);
    }
    if (nails && at === Math.floor(wide / 2)) {
      grid.set(x + i, y + 2, gap);
      grid.set(x + i, y + h - 3, gap);
    }
    if (at === 4 && rand(board, 7, seed) < 0.45) {
      const j = 6 + Math.floor(rand(board, 8, seed) * (h - 14));
      grid.rect(x + i - 1, y + j, 3, 2, dark);
      grid.set(x + i, y + j, gap);
    }
  }
}

/** Lying boards, as on a floor or a beam. */
export function planks(grid, x, y, w, h, ramp, seed = 1) {
  const [gap, dark, mid, light] = ramp;
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const row = Math.floor(j / 4);
      const grain = rand(Math.floor((i + row * 13) / 9), j, seed);
      let c = grain < 0.2 ? dark : grain > 0.86 ? light : mid;
      if (j % 4 === 3) c = dark;
      if ((i + row * 23) % 46 === 0) c = gap;
      grid.set(x + i, y + j, c);
    }
}

const INSIDE = [C.w1, C.w2, C.w2, C.w3];

/** Where the painted name goes, and the shed's own lettering: 5 by 7 letters with thick strokes, drawn twice as big. */
const LETTERS = {
  A: ["01110", "11011", "11011", "11111", "11011", "11011", "11011"],
  U: ["11011", "11011", "11011", "11011", "11011", "11111", "01110"],
  T: ["111111", "111111", "001100", "001100", "001100", "001100", "001100"],
  O: ["01110", "11111", "11011", "11011", "11011", "11111", "01110"],
  S: ["01111", "11011", "11100", "01110", "00111", "11011", "11110"],
  H: ["11011", "11011", "11011", "11111", "11011", "11011", "11011"],
  E: ["11111", "11000", "11000", "11110", "11000", "11000", "11111"],
  D: ["11110", "11011", "11011", "11011", "11011", "11011", "11110"],
};
export const nameWidth = (size) => [..."AUTOSHED"].reduce((sum, l) => sum + (LETTERS[l][0].length + 1) * size, -size);
/** The name in the shed's own letters. `split` is the colour of SHED. */
export function name(grid, cx, y, size, c, { split = c, shadow = 0 } = {}) {
  let x = Math.round(cx - nameWidth(size) / 2);
  [..."AUTOSHED"].forEach((letter, n) => {
    const rows = LETTERS[letter];
    for (const pass of shadow ? [1, 0] : [0])
      rows.forEach((row, j) => [...row].forEach((on, i) => {
        if (on === "1") grid.rect(x + i * size + pass * Math.ceil(size / 2), y + j * size + pass * Math.ceil(size / 2), size, size, pass ? shadow : n > 3 ? split : c);
      }));
    x += (rows[0].length + 1) * size;
  });
}

/** The shed without its tools, doors and front: back wall, roof, gable with the name, floor. */
export function shedBack(grid) {
  const x0 = S.shedLeft + WALL;
  const w = S.shedRight - S.shedLeft - WALL * 2;
  boards(grid, x0, EAVES, w, FLOOR - EAVES - 3, INSIDE, { wide: 11, seed: 3 });
  // Shadow under the roof and in the corners.
  for (let y = EAVES; y < FLOOR - 3; y++)
    for (let x = x0; x < x0 + w; x++) {
      const dim = Math.max(0, 1 - (y - EAVES) / 13) + Math.max(0, 1 - (x - x0) / 9) * 0.6 + Math.max(0, 1 - (x0 + w - 1 - x) / 9) * 0.6;
      if (dim > bayer(x, y) + 0.12) grid.set(x, y, C.w1);
    }
  planks(grid, x0, FLOOR - 3, w, 11, [C.w1, C.w3, C.w4, C.w5], 4);
  grid.rect(x0, FLOOR - 4, w, 1, C.w1);
}

/** Gable, roof edge, pipe, weathervane, footing. Drawn over the inside, under nothing. */
export function shedFront(grid, t = 0) {
  const mid = (S.shedLeft + S.shedRight) / 2;
  const half = (S.shedRight - S.shedLeft) / 2 + 9;
  const peak = 38;
  // Stove pipe behind the roof.
  grid.rect(mid + 52, 38, 7, 26, C.s1);
  grid.vline(mid + 53, 38, 63, C.s2);
  grid.rect(mid + 50, 35, 11, 3, C.s0);
  grid.rect(mid + 50, 35, 11, 1, C.s2);
  // Gable boards.
  for (let y = peak; y < EAVES; y++) {
    const reach = Math.floor(((y - peak) / (EAVES - peak)) * half);
    for (let x = mid - reach; x < mid + reach; x++) {
      const i = x - S.shedLeft + 400;
      const board = Math.floor(y / 7);
      const grain = rand(Math.floor(i / 12 + board * 3), y, 12);
      let c = rand(board, 4) < 0.35 ? C.w3 : C.w3;
      if (grain < 0.18) c = C.w2;
      if (grain > 0.9) c = C.w4;
      if (y % 7 === 0) c = C.w1;
      if (y % 7 === 1) c = grain > 0.25 ? C.w4 : C.w3;
      if (y > EAVES - 3) c = C.w1;
      grid.set(x, y, c);
    }
  }
  // Roof: two thick slopes of shingles seen edge on, with a lighter top.
  for (let i = 0; i <= half + 3; i++) {
    const y = peak - 6 + Math.round((i / half) * (EAVES - peak));
    for (const side of [-1, 1]) {
      const x = side < 0 ? mid - 1 - i : mid + i;
      for (let j = 0; j < 8; j++) {
        const tile = (i % 9) === 0 && j > 1 && j < 7;
        grid.set(x, y + j, j === 0 ? C.r3 : j === 1 ? C.r2 : tile ? C.r0 : j === 7 ? C.r0 : side < 0 ? (j < 5 ? C.r2 : C.r1) : C.r1);
      }
    }
  }
  // Weathervane: a small clock hand of an arrow.
  const sway = Math.round(Math.sin(t * 0.7) * 1.2);
  grid.vline(mid - 1, 18, 31, C.s1);
  grid.hline(mid - 9 + sway, mid + 7 + sway, 21, C.s1);
  grid.line(mid + 7 + sway, 21, mid + 4 + sway, 18, C.s1);
  grid.line(mid + 7 + sway, 21, mid + 4 + sway, 24, C.s1);
  grid.rect(mid - 11 + sway, 19, 4, 5, C.s1);
  // The name board, on two chains' worth of nails.
  const nw = nameWidth(2) + 14;
  grid.box(mid - nw / 2, 65, nw, 21, C.t1, C.t0);
  grid.hline(mid - nw / 2 + 1, mid + nw / 2 - 2, 66, C.t2);
  name(grid, mid, 69, 2, C.s5, { split: C.y2, shadow: C.t0 });
  for (const x of [mid - nw / 2 + 2, mid + nw / 2 - 4]) grid.set(x, 75, C.y3);
}

/** A side wall is solid from the eaves to the top of its doorway, all the way to the front; below, only a back post. */
export function sideWall(grid, x) {
  for (let i = 0; i < WALL; i++)
    for (let y = EAVES; y < FLOOR - DOOR + 4; y++) grid.set(x + i, y, i === 0 || i === WALL - 1 ? C.w1 : i === 1 ? C.w4 : C.w3);
  grid.rect(x - 1, FLOOR - DOOR + 2, WALL + 2, 3, C.w4);
  grid.rect(x - 1, FLOOR - DOOR + 4, WALL + 2, 1, C.w1);
}
/** The part of a doorway behind the people going through it. */
export function doorPost(grid, x, dark = C.w1) {
  grid.rect(x, FLOOR - DOOR + 5, WALL, DOOR - 5, dark);
  grid.rect(x + 1, FLOOR - DOOR + 5, 2, DOOR - 5, C.w2);
  grid.rect(x, FLOOR, WALL, 8, C.w3);
  grid.rect(x, FLOOR, WALL, 1, C.w4);
}

export const DOOR_REACH = 25;
/** A door hung on the back post of the wall at x, swinging out to `side` (-1 left, 1 right). `open` is 0 to 1. */
export function door(grid, x, side, open, { paint = [C.t0, C.t1, C.t2], top = FLOOR - DOOR + 5 } = {}) {
  const wide = Math.max(3, Math.round(Math.sin((open * Math.PI) / 2) * DOOR_REACH));
  const near = Math.round((1 - open) * 7); // the free edge is nearer the viewer until the door lies flat
  const hinge = side > 0 ? x + (open < 0.02 ? 1 : WALL) : x + (open < 0.02 ? 1 : -1);
  for (let i = 0; i < wide; i++) {
    const share = i / wide;
    const drop = Math.round(near * share);
    const px = hinge + side * i;
    for (let y = top - (drop >> 2); y < FLOOR + drop; y++) {
      const board = Math.floor(share * 4) !== Math.floor(((i - 1) / wide) * 4);
      let c = open < 0.02 ? (i === 1 ? paint[2] : paint[1]) : board ? paint[0] : paint[1];
      if (open >= 0.02) {
        const v = (y - top) / (FLOOR - top);
        if (v < 0.03 || v > 0.965 || i === 0 || i === wide - 1) c = paint[0];
        else if (Math.abs(v - 0.2) < 0.045 || Math.abs(v - 0.8) < 0.045) c = paint[2];
        else if (wide > 12 && v > 0.32 && v < 0.55 && share > 0.28 && share < 0.74) c = Math.abs(share - 0.5) < 0.04 || Math.abs(v - 0.435) < 0.02 ? paint[0] : C.y3; // a small pane
      }
      grid.set(px, y, c);
    }
  }
  if (open > 0.3) grid.rect(hinge + side * (wide - 4) - (side < 0 ? 1 : 0), top + 24, 2, 2, C.y2);
}

/** The shed's front: a planked flap with a lit window, hung from the eaves. `open` 0 is shut, 1 is lifted flat as an awning. */
export function flap(grid, open, glow = 1) {
  const x0 = S.shedLeft - 1;
  const w = S.shedRight - S.shedLeft + 2;
  const full = FLOOR - EAVES + 6;
  if (open < 0.995) {
    const h = Math.max(1, Math.round(full * Math.cos((open * Math.PI) / 2)));
    for (let j = 0; j < h; j++) {
      const v = Math.floor((j / h) * full);
      for (let i = 0; i < w; i++) grid.set(x0 + i, EAVES + j, flapAt(i, v, w, full, glow));
    }
  }
  // The awning's front edge grows as it lifts.
  const lip = Math.round(9 * Math.sin((open * Math.PI) / 2));
  for (let j = 0; j < lip; j++)
    for (let i = -Math.round(j / 2); i < w + Math.round(j / 2); i++) {
      const stripe = Math.floor((i + 400) / 10) % 2;
      grid.set(x0 + i, EAVES - 1 + j, j === lip - 1 ? C.w1 : stripe ? (j < 2 ? C.w5 : C.w4) : j < 2 ? C.w4 : C.w3);
    }
}
function flapAt(i, v, w, h, glow) {
  const board = Math.floor(i / 10);
  const at = i % 10;
  const grain = rand(i, Math.floor((v + rand(i, board) * 20) / 8), 61);
  let c = rand(board, 62) < 0.4 ? C.w3 : C.w3;
  if (grain < 0.16) c = C.w2;
  if (grain > 0.93) c = C.w4;
  if (at === 0) c = C.w1;
  if (at === 1 && grain > 0.3) c = C.w4;
  if (v < 3 || v > h - 4) c = v < 1 || v > h - 2 ? C.w1 : C.w2;
  // The lit window with its cross bars, shutters and flower box.
  const [wx, wy, ww, wh] = [w / 2 - 27, 18, 54, 36];
  const [a, b] = [i - wx, v - wy];
  if (a >= -16 && a < ww + 16 && b >= -1 && b < wh + 1 && (a < -2 || a >= ww + 2)) c = a === -16 || a === ww + 15 || b < 0 || b >= wh ? C.t0 : b % 4 === 0 ? C.t0 : C.t1;
  if (a >= -2 && a < ww + 2 && b >= -2 && b < wh + 2) {
    c = C.w5;
    if (a >= 0 && a < ww && b >= 0 && b < wh) {
      const bar = Math.abs(a - ww / 2) < 1.5 || Math.abs(b - wh / 2) < 1;
      const near = 1 - Math.hypot((a - ww / 2) / ww, (b - wh * 0.4) / wh) * 1.25;
      const shade = near + bayer(i, v) * 0.3;
      c = bar ? C.w4 : glow ? (shade > 0.86 ? C.y4 : shade > 0.45 ? C.y3 : C.y2) + GLOW : C.n2;
    }
  }
  if (a >= -4 && a < ww + 4 && b >= wh + 2 && b < wh + 8) c = b === wh + 2 ? C.w5 : b === wh + 7 ? C.w2 : C.w4;
  if (a >= -3 && a < ww + 3 && b >= wh - 4 && b < wh + 2 && rand(i, v, 63) < 0.62 - (wh - b) * 0.04) c = rand(i >> 1, v >> 1, 64) < 0.3 ? C.r3 : rand(i, v, 65) < 0.5 ? C.g3 : C.g2;
  return c;
}

/** A picket fence behind the path. */
export function fence(grid, x0, x1) {
  for (const y of [FLOOR - 21, FLOOR - 11]) {
    grid.rect(x0, y, x1 - x0, 2, C.s4);
    grid.rect(x0, y + 2, x1 - x0, 1, C.s2);
  }
  for (let x = x0; x + 4 < x1; x += 8) {
    for (let y = FLOOR - 26; y < FLOOR - 5; y++) {
      const tip = FLOOR - 26 - y + 2;
      for (let i = Math.max(0, tip); i < 5 - Math.max(0, tip); i++) grid.set(x + i, y, i === 4 ? C.s2 : i === 0 ? C.s5 : C.s4);
    }
  }
}

/** Two gate posts: one behind the path, one in front of it, with a small arch between; walkers pass between them. */
export function gatePost(grid, x, front) {
  const top = front ? FLOOR - 26 : FLOOR - 56;
  const foot = front ? FLOOR + 9 : FLOOR - 1;
  grid.rect(x, top, 5, foot - top, C.s4);
  grid.vline(x, top, foot - 1, C.s5);
  grid.rect(x + 3, top, 2, foot - top, C.s2);
  grid.rect(x - 1, top - 2, 7, 2, C.s5);
  grid.rect(x - 1, top, 7, 1, C.s2);
}

/** A notice pinned to something. */
export function paper(grid, x, y, w, h, { fill = C.s5, edge = C.s3, pin = C.r2 } = {}) {
  grid.rect(x, y, w, h, fill);
  grid.hline(x, x + w - 1, y + h - 1, edge);
  grid.vline(x + w - 1, y, y + h - 1, edge);
  if (pin) grid.rect(x + (w >> 1) - 1, y + 1, 2, 2, pin);
}
export const scribble = (grid, x, y, w, rows, c, seed = 1, gap = 3) => {
  for (let j = 0; j < rows; j++) grid.hline(x, x + w - 1 - Math.floor(rand(j, seed, 71) * w * 0.45), y + j * gap, c);
};

/** A hanging sign, words centred. */
export function sign(grid, cx, y, text, { fill = C.w5, edge = C.w2, ink = C.w0, name = "small", pad = 5 } = {}) {
  const w = textWidth(text, name) + pad * 2;
  const h = name === "small" ? 13 : 17;
  grid.box(cx - w / 2, y, w, h, fill, edge);
  grid.hline(cx - w / 2 + 1, cx + w / 2 - 2, y + 1, C.w6);
  write(grid, text, cx, y + h - 3, ink, { name, align: 0.5 });
}

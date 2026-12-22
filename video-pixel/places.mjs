/** What stands in each place: Rosa's shop, the lane, the yard, the inside of the shed, the bench and the green. */
import { boards, doorPost, EAVES, nameWidth, paper, PLACE, planks, scribble, sideWall, sign, WALL } from "./buildings.mjs";
import { outlined } from "./figures.mjs";
import { flower, FLOOR, leaves, trunk, tuft } from "./nature.mjs";
import { bake, bayer, C, GLOW, rand, textWidth, write } from "./px.mjs";
import { BOARD, HOOKS, outline } from "./tools.mjs";

const S = PLACE;

function bricks(grid, x, y, w, h, [gap, dark, mid, light], seed = 1) {
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      const row = Math.floor(j / 5);
      const at = i + (row % 2 ? 5 : 0);
      const tone = rand(Math.floor(at / 10), row, seed);
      let c = tone < 0.25 ? dark : tone > 0.9 ? light : mid;
      if (j % 5 === 4 || at % 10 === 9) c = gap;
      else if (j % 5 === 0 && tone > 0.4) c = light;
      grid.set(x + i, y + j, c);
    }
}

/* ---------------------------------------------------------------- Rosa's shop */

const CLOCKS = [
  // x, y of the middle, size, case colours
  { x: 52, y: 108, r: 8, k: "w" }, { x: 80, y: 106, r: 7, k: "t" }, { x: 197, y: 110, r: 9, k: "w" },
  { x: 176, y: 105, r: 6, k: "r" }, { x: 222, y: 104, r: 6, k: "p" }, { x: 104, y: 110, r: 8, k: "w" },
];
const LOW = [{ x: 62, y: 142, r: 6, k: "r" }, { x: 80, y: 141, r: 7, k: "w" }, { x: 98, y: 142, r: 6, k: "t" }];
/** The tag Rosa takes off, and the wind takes from her. */
const TAG = { x: 197, y: 136 };

const CASE = { w: [C.w1, C.w3, C.w5], t: [C.t0, C.t1, C.t2], r: [C.r0, C.r1, C.r2], p: [C.p0, C.p1, C.p2] };
function clockFace(grid, x, y, r, k, t, seed, { swing = true } = {}) {
  const [a, b, c] = CASE[k];
  if (swing) {
    const s = Math.sin(t * 3.4 + seed * 1.7) * 3;
    grid.line(x, y + r, x + s, y + r + 9, C.y1);
    grid.disc(x + s, y + r + 10, 1.6, C.y2);
  }
  grid.disc(x, y, r + 1, a);
  grid.disc(x, y, r, b);
  grid.disc(x - 1, y - 1, r - 1, c);
  grid.disc(x, y, r - 2, C.s5);
  for (const [i, j] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) grid.set(x + i * (r - 3), y + j * (r - 3), C.k1);
  const m = t * 0.35 + seed;
  grid.line(x, y, x + Math.sin(m) * (r - 3), y - Math.cos(m) * (r - 3), C.k1);
  grid.line(x, y, x + Math.sin(m / 3 + seed * 2) * (r - 5), y - Math.cos(m / 3 + seed * 2) * (r - 5), C.r1);
}
export function tag(grid, x, y, lean = 0) {
  grid.line(x, y - 4, x, y - 1, C.s4);
  grid.rect(x - 3 + lean, y, 7, 9, C.y4);
  grid.rect(x - 3 + lean, y + 8, 7, 1, C.y2);
  grid.vline(x + 3 + lean, y, y + 8, C.y3);
  grid.set(x + lean, y + 1, C.r2);
  grid.hline(x - 2 + lean, x + 2 + lean, y + 3, C.k3);
  grid.hline(x - 2 + lean, x + 1 + lean, y + 5, C.k3);
}

export const COUNTER = { x: 112, w: 52, z0: 4, z1: 6 };
export const shopBack = (() => {
  const [x0, x1] = [S.shopLeft, S.shopRight];
  return bake(420, 216, (g) => {
    // Wallpaper, a picture rail and panelling.
    for (let y = EAVES; y < FLOOR - 3; y++)
      for (let x = x0 + WALL; x < x1 - WALL; x++) {
        const stripe = Math.floor(x / 7) % 2;
        let c = stripe ? C.d1 : C.p1;
        if (((x % 14) === 10 && y % 12 === 5) || ((x % 14) === 3 && y % 12 === 11)) c = C.d2;
        if (y > 146) c = x % 13 === 0 ? C.w1 : x % 13 === 1 ? C.w3 : C.w2;
        if (y === 146 || y === 145) c = C.w4;
        if (y === 147) c = C.w1;
        if (1 - (y - EAVES) / 9 > bayer(x, y)) c = C.p0;
        g.set(x, y, c);
      }
    planks(g, x0 + WALL, FLOOR - 3, x1 - x0 - WALL * 2, 11, [C.w0, C.w2, C.w3, C.w4], 9);
    g.rect(x0 + WALL, FLOOR - 4, x1 - x0 - WALL * 2, 1, C.w0);
    // A tall clock by the left wall.
    g.box(32, 112, 15, 57, C.w2, C.w0);
    g.rect(33, 113, 2, 55, C.w3);
    g.rect(31, 109, 17, 4, C.w3);
    g.rect(35, 129, 9, 32, C.w1);
    // A low shelf for the clocks that wait.
    g.rect(52, 150, 56, 3, C.w4);
    g.rect(52, 153, 56, 1, C.w1);
    for (const x of [55, 103]) g.rect(x, 154, 2, 16, C.w2);
    // A row of boxes under it.
    for (const [x, w, c] of [[60, 12, C.t1], [74, 14, C.y1], [90, 11, C.r1]]) {
      g.rect(x, 161, w, 9, c);
      g.rect(x, 161, w, 1, C.y3);
    }
    // Outside of the upper floor.
    bricks(g, x0 - 2, 22, x1 - x0 + 4, EAVES - 22, [C.r0, C.r1, C.r1, C.r2], 2);
    g.rect(x0 - 6, 17, x1 - x0 + 12, 6, C.s3);
    g.rect(x0 - 6, 17, x1 - x0 + 12, 1, C.s5);
    g.rect(x0 - 6, 22, x1 - x0 + 12, 1, C.s1);
    for (const x of [44, 204]) {
      g.box(x, 30, 26, 27, C.n1, C.s4);
      g.rect(x + 12, 30, 2, 27, C.s4);
      g.rect(x + 1, 43, 24, 1, C.s4);
      g.line(x + 3, 40, x + 9, 32, C.n4);
      g.rect(x - 2, 57, 30, 3, C.s4);
      g.rect(x - 2, 59, 30, 1, C.s2);
      for (let i = 0; i < 26; i++) if (rand(i, x) < 0.8) g.rect(x + i, 54 + (rand(i, x + 1) * 3), 1, 3, rand(i, x + 2) < 0.3 ? C.r3 : C.g3);
    }
    // The sign over the shop.
    g.box(74, 63, 126, 22, C.n2, C.w1);
    g.hline(75, 198, 64, C.n4);
    write(g, "ROSA'S CLOCKS", 137, 79, C.y3, { align: 0.5, shadow: C.n0 });
    g.rect(x0 - 3, EAVES - 3, x1 - x0 + 6, 4, C.s3);
    g.rect(x0 - 3, EAVES - 3, x1 - x0 + 6, 1, C.s5);
    g.rect(x0 - 3, EAVES + 1, x1 - x0 + 6, 1, C.s1);
    // Left wall, whole; the right one has the door.
    g.rect(x0, EAVES + 2, WALL, FLOOR - EAVES + 6, C.r1);
    g.vline(x0, EAVES + 2, FLOOR + 7, C.r0);
    g.vline(x0 + WALL - 1, EAVES + 2, FLOOR + 7, C.r0);
    // Lamp over the counter.
    g.vline(138, EAVES + 2, 99, C.k1);
    g.poly([[131, 104], [135, 99], [142, 99], [146, 104]], C.t1);
    g.rect(136, 105, 5, 2, C.y4 + GLOW);
  });
})();

export function shopLive(grid, t, tagGone) {
  CLOCKS.forEach((c, i) => {
    clockFace(grid, c.x, c.y, c.r, c.k, t, i);
    if (i !== 2) tag(grid, c.x + c.r - 1, c.y + c.r + 4 + (i % 2) * 3);
  });
  LOW.forEach((c, i) => {
    clockFace(grid, c.x, c.y, c.r, c.k, t, i + 7, { swing: false });
    tag(grid, c.x + c.r - 1, c.y + 5);
  });
  if (!tagGone) tag(grid, TAG.x + 8, TAG.y - 10);
  clockFace(grid, 39, 120, 6, "w", t, 12, { swing: false });
  const s = Math.sin(t * 2.2) * 2;
  grid.line(39, 130, 39 + s, 151, C.y1);
  grid.disc(39 + s, 152, 2.4, C.y2);
}
export function counter(grid, { ringing = 0, t = 0, lifted = false } = {}) {
  const { x, w } = COUNTER;
  const y = FLOOR + 5;
  boards(grid, x + 1, y - 17, w - 2, 17, [C.w0, C.w2, C.w3, C.w4], { wide: 8, seed: 6, nails: false });
  grid.rect(x - 2, y - 20, w + 4, 3, C.w5);
  grid.rect(x - 2, y - 18, w + 4, 1, C.w2);
  grid.rect(x + 1, y - 17, w - 2, 1, C.w0);
  // A clock taken to pieces, a cog, a screwdriver.
  grid.rect(x + 14, y - 22, 9, 2, C.s4);
  grid.disc(x + 18, y - 24, 3, C.y1);
  grid.disc(x + 18, y - 24, 1, C.w1);
  grid.rect(x + 5, y - 21, 5, 1, C.r2);
  grid.rect(x + 1, y - 22, 3, 2, C.y2);
  // The phone.
  const hop = ringing && Math.floor(t * 16) % 2 ? 1 : 0;
  grid.rect(x + 38, y - 24 - hop, 11, 4, C.r1);
  grid.rect(x + 40, y - 26 - hop, 7, 2, C.r1);
  grid.rect(x + 42, y - 24 - hop, 3, 2, C.s5);
  if (!lifted) {
    grid.rect(x + 37, y - 28 - hop * 2, 13, 2, C.r2);
    grid.rect(x + 37, y - 27 - hop * 2, 3, 2, C.r2);
    grid.rect(x + 47, y - 27 - hop * 2, 3, 2, C.r2);
  }
}

/** A crate of software for big shops, taller than any door. */
const CRATE = { x: 288, w: 74, h: 78 };
export function bigCrate(grid) {
  const { x, w, h } = CRATE;
  const y = FLOOR + 8 - h;
  boards(grid, x, y, w, h, [C.w1, C.w3, C.w4, C.w5], { wide: 12, seed: 8 });
  for (const [bx, by, bw, bh] of [[x, y, w, 6], [x, y + h - 7, w, 7], [x, y, 6, h], [x + w - 6, y, 6, h]]) {
    grid.rect(bx, by, bw, bh, C.w5);
    grid.rect(bx, by, bw, 1, C.w6);
    grid.rect(bx, by + bh - 1, bw, 1, C.w2);
    grid.rect(bx, by, 1, bh, C.w6);
    grid.rect(bx + bw - 1, by, 1, bh, C.w2);
  }
  grid.box(x + 8, y + 8, w - 16, 60, C.s5, C.s2);
  write(grid, "BIG", x + w / 2, y + 22, C.k1, { align: 0.5 });
  write(grid, "SHOP", x + w / 2, y + 35, C.k1, { align: 0.5 });
  write(grid, "SUITE", x + w / 2, y + 48, C.k1, { align: 0.5 });
  write(grid, "$$$$", x + w / 2, y + 63, C.r1, { align: 0.5 });
}

/* ---------------------------------------------------------------- the lane */

export const laneBack = (() => {
  const [x0, x1] = [S.wallLeft, S.wallRight];
  return bake(720, 216, (g) => {
    // The wall of notices, with a tiled top.
    bricks(g, x0, 104, x1 - x0, FLOOR - 104, [C.s1, C.w3, C.w4, C.w5], 5);
    for (let x = x0 - 4; x < x1 + 4; x++)
      for (let j = 0; j < 7; j++) g.set(x, 98 + j, j === 0 ? C.s4 : (x - x0 + 400) % 9 === 0 ? C.s0 : j > 5 ? C.s0 : j < 3 ? C.s2 : C.s1);
    for (const [x, w, text, c] of [[x0 + 8, 58, "FORUM", C.t1], [x0 + 74, 60, "REVIEWS", C.r1], [x0 + 142, 58, "NEWS", C.n2]]) {
      g.box(x, 122, w, 43, C.w5, C.w2);
      g.rect(x + 1, 123, w - 2, 1, C.w3);
      sign(g, x + w / 2, 108, text, { fill: c, edge: C.k1, ink: C.s5, pad: 4 });
      for (let i = 0; i < 6; i++) {
        const px = x + 4 + (i % 3) * 17 + Math.floor(rand(i, x) * 3);
        const py = 126 + Math.floor(i / 3) * 19 + Math.floor(rand(i, x + 1) * 3);
        paper(g, px, py, 13, 15, { fill: i % 4 === 1 ? C.y4 : i % 4 === 2 ? C.n6 : C.s5 });
        scribble(g, px + 2, py + 5, 9, 3, C.s2, i + x);
      }
    }
    for (let i = 0; i < 26; i++) tuft(g, x0 + rand(i, 3) * (x1 - x0), FLOOR - 4 + rand(i, 4) * 2, i);
    leaves(g, x0 + 4, 100, 9, 9, [C.g0, C.g1, C.g2, C.g3], 5, 4);
    leaves(g, x1 - 2, 108, 8, 16, [C.g0, C.g1, C.g2, C.g3], 6, 4);
    // Arch over the garden gate, from the back post.
  });
})();
export const TAG_PLACE = { x: S.wallLeft + 139, y: 128 }; // where the wind leaves Rosa's tag

export function lampPost(grid, x) {
  grid.rect(x, 96, 3, FLOOR - 99, C.k2);
  grid.vline(x, 96, FLOOR - 4, C.k3);
  grid.rect(x - 2, FLOOR - 8, 7, 5, C.k2);
  grid.poly([[x - 4, 84], [x + 6, 84], [x + 4, 95], [x - 2, 95]], C.y3 + GLOW);
  grid.rect(x - 5, 82, 13, 3, C.k2);
  grid.rect(x - 1, 79, 5, 3, C.k2);
  grid.rect(x - 2, 95, 7, 2, C.k2);
}

/** Trees and bushes that stand behind the path. */
export const greenery = (() => bake(1760, 216, (g) => {
  const tree = (x, y, r, seed, ramp = [C.g0, C.g1, C.g2, C.g3, C.g4]) => {
    trunk(g, x - 4, y, FLOOR - 4, 9);
    g.line(x, y + 14, x - 14, y - 4, C.w2, 3);
    g.line(x, y + 10, x + 13, y - 6, C.w2, 3);
    leaves(g, x, y - r * 0.45, r * 1.25, r * 0.85, ramp, seed, 7);
  };
  tree(372, 96, 40, 3);
  tree(646, 92, 40, 4, [C.w1, C.r1, C.y0, C.y1, C.y2]);
  tree(1470, 88, 44, 7);
  tree(1660, 96, 42, 9, [C.g0, C.t0, C.g2, C.g3, C.g4]);
  for (const [x, rx, ry, s] of [[930, 26, 13, 11], [1412, 14, 12, 13], [1610, 30, 14, 14], [6, 16, 14, 15], [712, 30, 11, 16]])
    leaves(g, x, FLOOR - 6 - ry, rx, ry, [C.g0, C.g1, C.g2, C.g3], s, 5);
  for (let i = 0; i < 80; i++) {
    const x = 620 + rand(i, 1, 8) * 1130;
    if (x > 960 && x < 1222) continue;
    if (rand(i, 2, 8) < 0.45) tuft(g, x, FLOOR - 4, i);
    else flower(g, x, FLOOR - 4 - rand(i, 4, 8) * 2, [C.r3, C.p4, C.y3, C.s5, C.d2][i % 5], 4 + (i % 4));
  }
}))();

/* ---------------------------------------------------------------- the yard */

const SLATE = { x: 628, y: 110, w: 88, h: 50 };
export function slate(grid, [head, ...lines]) {
  const { x, y, w, h } = SLATE;
  for (const px of [x + 8, x + w - 11]) grid.rect(px, y + h, 3, FLOOR - 1 - y - h, C.w2);
  grid.box(x - 2, y - 2, w + 4, h + 4, C.w4, C.w1);
  grid.hline(x - 1, x + w, y - 1, C.w5);
  grid.rect(x, y, w, h, C.t0);
  write(grid, head, x + w / 2 + 0.5, y + 13, C.s5, { align: 0.5 });
  grid.hline(x + 8, x + w - 9, y + 16, C.t2);
  lines.forEach(({ text, c, shown }, i) => write(grid, text, x + 5, y + 30 + i * 15, c, { shown }));
}

const STUMP = { x: 736, top: FLOOR - 13 };
export function stump(grid) {
  const { x, top } = STUMP;
  for (let j = 0; j < 14; j++) {
    const flare = j > 10 ? j - 10 : 0;
    for (let i = -11 - flare; i <= 11 + flare; i++) grid.set(x + i, top + j, (i + 40) % 5 === 0 ? C.w1 : i < -5 ? C.w3 : C.w2);
  }
  grid.oval(x, top, 12, 3, C.w5);
  grid.ring(x, top, 1, C.w3);
  grid.hline(x - 7, x + 7, top + 1, C.w4);
}

const COMPOST = { x: 796, w: 28 };
/** The compost bin; the lid lies against the back edge and lifts from there. */
export function compost(grid, open) {
  const { x, w } = COMPOST;
  const y = FLOOR - 24;
  boards(grid, x, y, w, 24, [C.w0, C.g0, C.g1, C.g2], { wide: 40, seed: 2, nails: false });
  for (let j = 0; j < 24; j += 6) {
    grid.rect(x, y + j, w, 1, C.g0);
    grid.rect(x, y + j + 1, w, 1, C.g3);
  }
  for (const i of [0, w - 3]) grid.rect(x + i, y, 3, 25, C.g2);
  const up = Math.round(open * 12);
  if (up < 2) {
    grid.rect(x - 2, y - 3, w + 4, 3, C.g3);
    grid.rect(x - 2, y - 1, w + 4, 1, C.g0);
  } else {
    grid.box(x - 1, y - up, w + 2, up, C.g2, C.g0);
    grid.hline(x, x + w - 1, y - up + 1, C.g3);
    for (let i = 0; i < w - 2; i++) grid.set(x + 1 + i, y - (rand(i, 3) < 0.5 ? 1 : 0), rand(i, 4) < 0.5 ? C.w2 : C.g2);
  }
}

const POST = { x: 846 };
export function postBox(grid) {
  const { x } = POST;
  grid.rect(x - 2, FLOOR - 16, 4, 16, C.w2);
  grid.rect(x - 2, FLOOR - 16, 1, 16, C.w4);
  grid.box(x - 9, FLOOR - 34, 18, 18, C.n3, C.k1);
  grid.rect(x - 7, FLOOR - 36, 14, 2, C.n4);
  grid.rect(x - 8, FLOOR - 33, 16, 2, C.n4);
  grid.rect(x - 5, FLOOR - 28, 10, 2, C.k0); // the slot
  grid.rect(x - 4, FLOOR - 23, 8, 5, C.s5);
  grid.line(x - 4, FLOOR - 23, x, FLOOR - 20, C.s2);
  grid.line(x + 3, FLOOR - 23, x, FLOOR - 20, C.s2);
}

export const EASEL = { x: 886, y: FLOOR - 16 }; // the ledge the page stands on
export function easel(grid) {
  const { x, y } = EASEL;
  grid.line(x, y - 32, x - 15, FLOOR + 1, C.w3, 2);
  grid.line(x, y - 32, x + 13, FLOOR + 1, C.w3, 2);
  grid.rect(x - 19, y, 38, 3, C.w4);
  grid.rect(x - 19, y + 2, 38, 1, C.w1);
}
/** Rosa's page as a card: held or stood by the middle of its bottom edge. */
export function page(grid, x, y) {
  outlined(grid, x, y, (g) => {
    g.rect(-17, -27, 34, 27, C.s5);
    g.rect(-17, -27, 34, 5, C.n3);
    for (const [i, c] of [[-15, C.r2], [-12, C.y2], [-9, C.g3]]) g.rect(i, -25, 2, 2, c);
    g.ring(-9, -14, 4, C.y1);
    g.line(-9, -14, -9, -16, C.k1);
    g.line(-9, -14, -7, -14, C.k1);
    g.rect(-2, -19, 16, 2, C.k2);
    g.rect(-2, -15, 12, 1, C.s2);
    g.rect(-2, -12, 14, 1, C.s2);
    g.rect(-9, -7, 18, 5, C.g3);
    g.hline(-6, 5, -5, C.s5);
  });
}
/** A sheet of Zach's: the limits for a test, or a report with every line ticked. Held by its lower edge. */
export function note(grid, x, y, ticked = false) {
  outlined(grid, x, y, (g) => {
    g.rect(-6, -16, 12, 16, C.s5);
    g.rect(-6, -1, 12, 1, C.s3);
    g.rect(-4, -14, 8, 2, ticked ? C.n3 : C.r2);
    for (const j of [-10, -7, -4]) {
      if (ticked) {
        g.set(-4, j, C.g3);
        g.set(-3, j + 1, C.g3);
        g.set(-2, j - 1, C.g3);
        g.hline(0, 3, j, C.k3);
      } else g.hline(-4, j === -7 ? 1 : 3, j, C.k3);
    }
  });
}
/** A card with an idea on it, held by its lower edge. */
export function card(grid, x, y, face = "clock") {
  outlined(grid, x, y, (g) => {
    g.rect(-7, -17, 14, 17, C.y4);
    g.rect(-7, -1, 14, 1, C.y2);
    if (face === "clock") {
      g.ring(0, -10, 4, C.r1);
      g.line(0, -10, 0, -12, C.k1);
      g.line(0, -10, 2, -10, C.k1);
      g.hline(-4, 3, -4, C.k3);
    } else {
      g.hline(-4, 3, -14, C.k3);
      g.hline(-4, 1, -11, C.k3);
      g.hline(-4, 2, -8, C.k3);
      if (face === "bulb") g.rect(-3, -5, 6, 2, C.r2);
    }
  });
}
export function envelope(grid, x, y) {
  outlined(grid, x, y, (g) => {
    g.rect(-5, -7, 10, 7, C.s5);
    g.line(-5, -7, -1, -4, C.s2);
    g.line(4, -7, 0, -4, C.s2);
    g.rect(-1, -4, 2, 2, C.r2);
  });
}

/* ---------------------------------------------------------------- inside the shed */

export const SHELF = { x: 1121, y: FLOOR - 24 }; // the template crate stands here
export const DESK = { x: 1139, w: 37, z0: 4, z1: 6 };
const BELL = { x: 1133, y: 103 };
export const shedFittings = (() => bake(1200, 216, (g) => {
  // The board: a frame, painted wood and an outline for every tool.
  const { x, y, w, h } = BOARD;
  g.box(x - 3, y - 3, w + 6, h + 6, C.w2, C.w0);
  g.hline(x - 2, x + w + 1, y - 2, C.w3);
  boards(g, x, y, w, h, [C.w2, C.w3, C.w3, C.w4], { wide: 60, seed: 14, nails: false });
  for (const [id, hook] of Object.entries(HOOKS)) {
    outline(g, id, x + hook.x, y + hook.y + 3);
    g.rect(x + hook.x - 1, y + (id === "stick" ? 1 : hook.y - 4), 2, 2, C.s3);
  }
  // Jars and books on a high shelf.
  g.rect(1002, 108, 104, 2, C.w4);
  g.rect(1002, 110, 104, 1, C.w0);
  let at = 1005;
  const spines = [C.r1, C.t1, C.y1, C.n3, C.p1, C.g2, C.w5, C.r2];
  for (let i = 0; at < 1050; i++) {
    const wide = 2 + Math.floor(rand(i, 1, 15) * 3);
    const tall = 8 + Math.floor(rand(i, 2, 15) * 5);
    g.rect(at, 108 - tall, wide, tall, spines[i % 8]);
    g.vline(at, 108 - tall, 107, C.w1);
    g.set(at + 1, 108 - tall + 2, C.y3);
    at += wide + (i % 5 === 4 ? 3 : 0);
  }
  for (const [jx, c] of [[1056, C.y1], [1065, C.t2], [1074, C.r2]]) {
    g.rect(jx, 100, 7, 8, C.n5);
    g.rect(jx, 103, 7, 5, c);
    g.rect(jx, 99, 7, 2, C.w4);
    g.vline(jx + 1, 101, 106, C.s5);
  }
  leaves(g, 1092, 101, 6, 4, [C.g1, C.g2, C.g3, C.g4], 8, 3);
  g.poly([[1088, 103], [1097, 103], [1095, 108], [1090, 108]], C.y0);
  // The shelf for the template.
  g.rect(SHELF.x - 13, SHELF.y, 27, 3, C.w4);
  g.rect(SHELF.x - 13, SHELF.y + 2, 27, 1, C.w0);
  for (const i of [-10, 9]) g.line(SHELF.x + i, SHELF.y + 3, SHELF.x + i, SHELF.y + 8, C.w1);
  // A calendar over the desk.
  paper(g, 1170, 122, 11, 13, { pin: C.r2 });
  scribble(g, 1172, 127, 7, 3, C.s2, 3);
}))();
/** The hole for the window over the desk is left open to the sky behind. */
export const WINDOW = { x: 1143, y: 103, w: 24, h: 22 };
export function windowFrame(grid) {
  const { x, y, w, h } = WINDOW;
  for (const [a, b, c, d] of [[x - 2, y - 2, w + 4, 2], [x - 2, y + h, w + 4, 2], [x - 2, y, 2, h], [x + w, y, 2, h], [x + w / 2 - 1, y, 1, h], [x, y + h / 2, w, 1]]) grid.rect(a, b, c, d, C.w4);
  grid.hline(x - 2, x + w + 1, y - 2, C.w5);
  grid.hline(x - 3, x + w + 2, y + h + 2, C.w1);
}
/** The little clock that sends the scout out. Its two bells shake while it goes off. */
export const CLOCK = { x: 1013, y: 101 };
export function shedClock(grid, t, going) {
  const x = CLOCK.x + (going ? Math.round(Math.sin(t * 40)) : 0);
  const { y } = CLOCK;
  for (const i of [-4, 4]) {
    grid.disc(x + i, y - 7, 2.4, C.k1);
    grid.disc(x + i, y - 7, 1.5, C.y3);
  }
  grid.disc(x, y, 7, C.k1);
  grid.disc(x, y, 6, C.r2);
  grid.disc(x, y, 4.6, C.s5);
  grid.line(x, y, x, y - 3, C.k1);
  grid.line(x, y, x + 2, y + 1, C.k1);
  for (const i of [-4, 3]) grid.rect(x + i, y + 6, 2, 1, C.k1);
  if (going) for (const s of [-1, 1]) for (const [a, b] of [[10, -4], [11, 0], [10, 4]]) grid.line(x + s * a, y + b, x + s * (a + 2), y + b * 1.4, C.y4 + GLOW);
}
export function bell(grid, t, ringing) {
  const s = ringing ? Math.sin(t * 24) * 2.5 : 0;
  const { x, y } = BELL;
  grid.vline(x, EAVES, y - 5, C.k1);
  grid.poly([[x - 1 + s * 0.2, y - 5], [x + 1 + s * 0.2, y - 5], [x + 4 + s, y + 3], [x - 4 + s, y + 3]], C.y1);
  grid.line(x - 1 + s * 0.2, y - 4, x - 3 + s, y + 2, C.y3);
  grid.rect(x - 5 + s, y + 3, 11, 1, C.y2);
  grid.rect(x - s, y + 4, 2, 2, C.y0);
}
export function desk(grid, lit) {
  const { x, w } = DESK;
  const y = FLOOR + 5;
  grid.rect(x - 1, y - 18, w + 2, 3, C.w5);
  grid.rect(x - 1, y - 16, w + 2, 1, C.w1);
  grid.rect(x + 1, y - 15, w - 2, 15, C.w3);
  grid.rect(x + 1, y - 15, w - 2, 1, C.w0);
  for (const i of [3, 22]) {
    grid.box(x + i, y - 13, 12, 5, C.w4, C.w1);
    grid.box(x + i, y - 7, 12, 5, C.w4, C.w1);
    grid.rect(x + i + 5, y - 11, 2, 1, C.y2);
    grid.rect(x + i + 5, y - 5, 2, 1, C.y2);
  }
  grid.rect(x + 3, y - 20, 9, 2, C.s5);
  grid.rect(x + 4, y - 21, 8, 1, C.y4);
  // A mug and the lamp.
  grid.rect(x + 15, y - 22, 4, 4, C.t2);
  grid.set(x + 19, y - 21, C.t2);
  grid.rect(x + 28, y - 19, 6, 1, C.g1);
  grid.line(x + 31, y - 20, x + 33, y - 28, C.g1);
  grid.line(x + 33, y - 28, x + 28, y - 32, C.g1);
  grid.poly([[x + 24, y - 28], [x + 27, y - 33], [x + 31, y - 31], [x + 30, y - 27]], C.g2);
  if (lit) grid.rect(x + 24, y - 28, 5, 1, C.y4 + GLOW);
}
export function hangingLamp(grid, x, lit) {
  grid.vline(x, EAVES, 96, C.k0);
  grid.poly([[x - 6, 101], [x - 2, 96], [x + 2, 96], [x + 6, 101]], C.g1);
  grid.hline(x - 6, x + 6, 101, C.g3);
  grid.rect(x - 2, 102, 5, 2, lit ? C.y4 + GLOW : C.s2);
}
/** The small lamp over each door that lights when the shed opens it. */
export function doorLamp(grid, x, on) {
  grid.rect(x - 2, 121, 4, 2, C.k1);
  grid.rect(x - 2, 123, 4, 4, on ? C.t3 + GLOW : C.t0);
  if (on) grid.rect(x - 1, 124, 2, 2, C.y4 + GLOW);
}

/* ---------------------------------------------------------------- the bench and its five lamps */

export const BENCH = { x: 1252, w: 150, top: FLOOR - 19 };
export const lampAt = (i) => ({ x: BENCH.x + 17 + i * 29, y: 116 });
export const benchBack = (() => bake(1440, 216, (g) => {
  const { x, w, top } = BENCH;
  for (const px of [x + 1, x + w - 4]) {
    g.rect(px, 98, 3, FLOOR - 100, C.w2);
    g.vline(px, 98, FLOOR - 3, C.w4);
  }
  g.rect(x - 6, 95, w + 12, 4, C.w4);
  g.rect(x - 6, 95, w + 12, 1, C.w6);
  g.rect(x - 6, 98, w + 12, 1, C.w1);
  g.rect(x, top, w, 4, C.w5);
  g.rect(x, top, w, 1, C.w6);
  g.rect(x, top + 3, w, 1, C.w1);
  for (const px of [x + 5, x + w - 11, x + w / 2 - 3]) {
    g.rect(px, top + 4, 6, FLOOR - 1 - top - 4, C.w3);
    g.vline(px + 5, top + 4, FLOOR - 2, C.w1);
  }
  g.rect(x + 6, FLOOR - 7, w - 12, 2, C.w2);
  // A pot of brushes, a vice, wood under the bench.
  g.rect(x + w - 16, top - 7, 7, 7, C.n3);
  for (const [i, c] of [[0, C.r2], [2, C.y2], [5, C.g3]]) g.vline(x + w - 15 + i, top - 13, top - 8, c);
  for (let i = 0; i < 4; i++) g.rect(x + 34 + i * 2, FLOOR - 9 - i * 2, 26 - i * 4, 2, i % 2 ? C.w5 : C.w4);
}))();
/** state per lamp: 0 off, 1 green, 2 red. */
export function benchLamps(grid, state) {
  state.forEach((s, i) => {
    const { x, y } = lampAt(i);
    grid.vline(x, 99, y - 6, C.k1);
    grid.rect(x - 3, y - 7, 7, 3, C.k2);
    grid.disc(x, y, 4, C.k1);
    grid.disc(x, y, 3, s === 1 ? C.g4 + GLOW : s === 2 ? C.r2 + GLOW : C.s1);
    grid.set(x - 1, y - 1, s ? C.y4 + GLOW : C.s3);
  });
}
/** The app as it is built: a screen in a wooden frame, standing by the middle of its bottom edge. `how` is dark, on or half. */
export function app(grid, x, y, how = "on") {
  outlined(grid, x, y, (g) => {
    g.rect(-22, -34, 44, 34, C.w4);
    g.rect(-22, -34, 44, 1, C.w6);
    g.rect(-22, -1, 44, 1, C.w2);
    const lit = how !== "dark";
    const put = (c) => (lit ? c + GLOW : C.k1);
    g.rect(-19, -31, 38, 28, lit ? C.s5 + GLOW : C.k0);
    if (!lit) {
      g.line(-14, -8, -4, -28, C.k1);
      g.line(-10, -8, 0, -28, C.k1);
      return;
    }
    g.rect(-19, -31, 38, 6, put(C.n3));
    g.rect(-17, -29, 12, 2, put(C.n6));
    g.ring(-11, -16, 5, put(C.y1));
    g.line(-11, -16, -11, -19, put(C.k1));
    g.line(-11, -16, -9, -15, put(C.k1));
    if (how === "half") {
      g.rect(-2, -21, 8, 2, put(C.s3));
      return;
    }
    g.rect(-2, -21, 18, 3, put(C.k2));
    g.rect(-2, -16, 13, 1, put(C.s2));
    g.rect(-2, -13, 15, 1, put(C.s2));
    g.rect(-16, -8, 32, 4, put(C.g3));
    g.line(-3, -6, -1, -5, put(C.s5));
    g.line(-1, -5, 3, -8, put(C.s5));
  });
}

/* ---------------------------------------------------------------- the gate to the green, and the booth */

const GATE_REACH = 26;
/** A picket gate, hinged on its back post, opening towards the green. */
export function gate(grid, open) {
  const x = S.gateOut + 1;
  const wide = Math.max(3, Math.round(Math.sin((open * Math.PI) / 2) * GATE_REACH));
  const near = Math.round((1 - open) * 8);
  for (let i = 0; i < wide; i++) {
    const drop = Math.round((near * i) / wide);
    const px = open < 0.02 ? x + i : x + 4 + i;
    const slat = open < 0.02 ? 1 : Math.floor((i / wide) * 12) % 2;
    for (let y = FLOOR - 32; y < FLOOR - 2 + (open < 0.02 ? 8 : drop); y++) {
      const v = (y - (FLOOR - 32)) / 30;
      const bar = (v > 0.18 && v < 0.27) || (v > 0.7 && v < 0.8);
      if (bar || slat) grid.set(px, y, bar ? C.s5 : i % 3 === 2 ? C.s2 : C.s4);
    }
  }
}
export const BOOTH = { x: 1560, top: FLOOR - 16 };
export const ROPE = { x: 1488 };
export const booth = (() => bake(1660, 216, (g) => {
  const { x, top } = BOOTH;
  // A little stall with a striped awning; the app stands on its counter.
  for (const i of [-34, 31]) {
    g.rect(x + i, 104, 3, FLOOR - 104, C.w3);
    g.vline(x + i, 104, FLOOR - 1, C.w5);
  }
  boards(g, x - 31, 112, 62, top - 112, [C.t0, C.t0, C.t1, C.t1], { wide: 9, seed: 21, nails: false });
  boards(g, x - 34, top, 68, FLOOR - top, [C.w1, C.w3, C.w4, C.w5], { wide: 9, seed: 22 });
  g.rect(x - 37, top - 2, 74, 3, C.w5);
  g.rect(x - 37, top, 74, 1, C.w1);
  for (let j = 0; j < 15; j++)
    for (let i = -36 - (j >> 1); i < 36 + (j >> 1); i++) {
      const stripe = Math.floor((i + 200) / 9) % 2;
      const scallop = j > 11 && (Math.abs(((i + 200) % 9) - 4) > 15 - j + 1);
      if (!scallop) g.set(x + i, 99 + j, stripe ? (j < 2 ? C.r3 : C.r2) : j < 2 ? C.s5 : C.s4);
    }
  sign(g, x, 81, "ROSA'S APP", { fill: C.n2, edge: C.k1, ink: C.y3, name: "text", pad: 6 });
  for (const i of [-22, 21]) g.vline(x + i, 97, 99, C.w2);
}))();
/** The bell post beside the booth. `pull` is how far down the rope is. The wire runs back to the shed. */
export function ropePost(grid, pull, t = 0) {
  const { x } = ROPE;
  grid.rect(x - 1, 112, 3, FLOOR - 113, C.w2);
  grid.vline(x - 1, 112, FLOOR - 2, C.w4);
  grid.rect(x - 1, 112, 12, 2, C.w4);
  grid.line(x + 9, 114, x + 9, 136 + pull, C.s3);
  // The bell swings while the rope is pulled, with two marks on each side for its sound.
  const s = pull > 0 ? Math.sin(t * 24) * 2.5 : 0;
  grid.poly([[x + 8 + s * 0.2, 114], [x + 10 + s * 0.2, 114], [x + 13 + s, 122], [x + 5 + s, 122]], C.y1);
  grid.line(x + 8 + s * 0.2, 115, x + 6 + s, 121, C.y3);
  grid.rect(x + 4 + s, 122, 11, 1, C.y2);
  grid.rect(x + 9 - s, 123, 2, 2, C.y0);
  if (pull > 0)
    for (const [side, from] of [[-1, x + 1], [1, x + 17]])
      for (const n of [0, 1]) {
        const far = n * 4 + Math.floor(t * 10) % 3;
        for (let j = -2 - n; j <= 2 + n; j++) grid.set(from + side * (far + (Math.abs(j) > 1 + n ? -1 : 0)), 119 + j, C.y3 + GLOW);
      }
  grid.rect(x + 8, 136 + pull, 3, 5, C.r2);
  grid.rect(x + 8, 136 + pull, 3, 1, C.r3);
  sign(grid, x, 98, "RING", { fill: C.r1 + GLOW, edge: C.k1, ink: C.s5 + GLOW, pad: 3 });
}
export function bellWire(grid) {
  const posts = [[1194, 100], [1330, 94], [1431, 118], [ROPE.x, 113]];
  for (let i = 0; i + 1 < posts.length; i++) {
    const [[x0, y0], [x1, y1]] = [posts[i], posts[i + 1]];
    for (let x = x0; x <= x1; x++) {
      const u = (x - x0) / (x1 - x0);
      grid.set(x, y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * 5, C.k1);
    }
  }
}

export { doorPost, nameWidth, sideWall, textWidth };

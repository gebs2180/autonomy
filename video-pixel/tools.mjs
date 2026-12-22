/**
 * The tools that live on the board, and the things people carry. Each is drawn from the place a hand holds it, and
 * `hung` says where that place is when the tool is on its hook.
 */
import { outlined } from "./figures.mjs";
import { C, GLOW, Grid, write } from "./px.mjs";

const turned = (rows) => [...rows[0]].map((_, i) => rows.map((row) => row[i]).join(""));
const TORCH = ["...kk...", "...rR...", "...rR...", "...rR...", "...rR...", "..kkkk..", "..aAAb..", ".aAAAbb.", ".aAAAbb.", ".kkkkkk.", "..eeee.."];
const torchKey = (lit) => ({ k: C.k3, r: C.r2, R: C.r1, a: C.s4, A: C.s3, b: C.s2, e: lit ? C.y4 + GLOW : C.y3 });

/** Each `draw(g, dir, state)` has the hand at 0, 0. */
const ART = {
  lamp(g, dir, { aim = "ahead", lit = true } = {}) {
    if (aim === "down") g.art(TORCH, torchKey(lit), -4, -1);
    else g.art(turned(TORCH), torchKey(lit), dir > 0 ? -3 : -8, -4, dir < 0);
  },
  scales(g, dir, { tilt = 0 } = {}) {
    // Held at the top of its post. Tilt is how many pixels the left pan is down.
    g.rect(-1, 0, 2, 17, C.y1);
    g.vline(-1, 0, 16, C.y2);
    g.rect(-5, 16, 10, 2, C.y1);
    g.rect(-4, 15, 8, 1, C.y2);
    const [l, r] = [Math.round(tilt), -Math.round(tilt)];
    g.line(-9, l, 0, 0, C.y2);
    g.line(0, 0, 9, r, C.y2);
    g.rect(-1, -2, 2, 2, C.y3);
    for (const [x, d] of [[-9, l], [9, r]]) {
      g.line(x, d, x - 4, d + 7, C.y0);
      g.line(x, d, x + 4, d + 7, C.y0);
      g.hline(x - 5, x + 5, d + 8, C.y3);
      g.hline(x - 4, x + 4, d + 9, C.y1);
      g.hline(x - 2, x + 2, d + 10, C.y0);
    }
  },
  stick(g, dir, { ribbon = 0 } = {}) {
    for (let y = 0; y < 36; y++) {
      g.rect(-2, y - 14, 5, 1, C.w6);
      g.set(2, y - 14, C.w4);
      if (y % 4 === 1) g.hline(-2, y % 8 === 1 ? 1 : 0, y - 14, C.w1);
    }
    g.rect(-2, -14, 5, 1, C.y2);
    if (ribbon) {
      g.rect(-3, ribbon - 14, 7, 3, C.r2);
      g.hline(-3, 3, ribbon - 14, C.r3);
    }
  },
  glass(g) {
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) if (x * x + y * y < 20) g.set(x, y - 7, (x + y === -3 || x + y === -2) && x < 0 ? C.s5 : C.n6);
    g.ring(0, -7, 5, C.y1, 1);
    g.rect(-1, -2, 2, 2, C.y2);
    g.rect(-1, 0, 2, 7, C.r1);
    g.vline(-1, 0, 6, C.r2);
  },
  wrench(g) {
    g.rect(-1, -6, 3, 14, C.s3);
    g.vline(-1, -6, 7, C.s4);
    g.rect(-3, -11, 2, 5, C.s4);
    g.rect(2, -11, 2, 5, C.s3);
    g.rect(-3, -7, 7, 2, C.s4);
    g.rect(-2, 8, 5, 3, C.s3);
    g.set(0, 9, C.k2);
  },
  lantern(g, dir, { lit = true } = {}) {
    g.line(-3, 3, 0, 0, C.s2);
    g.line(3, 3, 0, 0, C.s2);
    g.rect(-4, 3, 9, 2, C.g2);
    g.rect(-3, 5, 7, 7, lit ? C.y3 + GLOW : C.y1);
    if (lit) g.rect(-1, 6, 3, 5, C.y4 + GLOW);
    g.vline(-4, 5, 11, C.g1);
    g.vline(4, 5, 11, C.g1);
    g.rect(-4, 12, 9, 2, C.g2);
  },
  crate(g) {
    // Held under its middle.
    g.rect(-14, -20, 28, 20, C.w4);
    for (let y = -20; y < 0; y += 5) g.hline(-14, 13, y + 4, C.w2);
    for (const x of [-14, 11]) g.rect(x, -20, 3, 20, C.w5);
    g.hline(-14, 13, -20, C.w6);
    g.rect(-9, -15, 18, 10, C.w6);
    write(g, "KIT", 0, -6, C.r1, { name: "small", align: 0.5 });
  },
};
/** Where on the board each hook is, from the left end of the board, and the hand's place below it. */
export const HOOKS = {
  lamp: { x: 11, y: 13, state: { aim: "down", lit: false } },
  scales: { x: 32, y: 13 },
  stick: { x: 52, y: 15 },
  glass: { x: 64, y: 19 },
  wrench: { x: 77, y: 19 },
  lantern: { x: 91, y: 14, state: { lit: false } },
};
export const BOARD = { x: 1004, y: 124, w: 102, h: 42 };

export function tool(grid, id, x, y, dir = 1, state) {
  outlined(grid, Math.round(x), Math.round(y), (g) => ART[id](g, dir, state));
}
/** The painted shape a tool leaves on the board while it is away. */
const shapes = {};
export function outline(grid, id, x, y) {
  shapes[id] ??= (() => {
    const own = new Grid(60, 60);
    own.ox = -30;
    own.oy = -30;
    ART[id](own, 1, HOOKS[id].state);
    return own;
  })();
  const { px } = shapes[id];
  for (let j = 1; j < 59; j++)
    for (let i = 1; i < 59; i++) {
      const at = j * 60 + i;
      const near = px[at - 1] || px[at + 1] || px[at - 60] || px[at + 60];
      if (px[at]) grid.set(x + i - 30, y + j - 30, C.w3);
      else if (near) grid.set(x + i - 30, y + j - 30, C.w6);
    }
}
export const hookAt = (id) => ({ x: BOARD.x + HOOKS[id].x, y: BOARD.y + HOOKS[id].y + 3 });

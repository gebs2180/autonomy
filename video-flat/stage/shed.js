/**
 * The shed and its yard. One world, used by day and by night: x is 0 at the middle of the doors, y is 0 at the foot
 * of the front wall, and depth is 0 at that wall, less than 0 inside and more in the yard. Whatever stands nearer is
 * drawn later and a little lower.
 */
import { at, box, C, clamp, deep, disc, ease, fill, line, mix, paint, poly, solid, stroke, text, tint, widthOf, alpha } from "./draw.js";
import * as props from "./props.js";

/** Pixels down the screen for one step of depth. */
export const STEP = 45;
export const HALF = 480;
export const WALL = 430;
export const PEAK = 760;
export const DOOR = 222;
export const HEAD = 374;
export const WINDOW = { x: 0, y: -585, r: 50 };

export const outline = [[-HALF, 0], [-HALF, -WALL], [0, -PEAK], [HALF, -WALL], [HALF, 0]];

/** Where each tool hangs or stands on the back wall, and how it is drawn there. */
export const PLACE = {
  lens: { x: -165, y: -232, r: 0, draw: (flat) => props.lens(flat) },
  lantern: { x: -82, y: -318, r: 0, draw: (flat) => props.lantern(undefined, flat) },
  wrench: { x: -4, y: -262, r: 0, draw: (flat) => props.wrench(flat) },
  punch: { x: 56, y: -285, r: 0.35, s: 0.42, draw: (flat) => props.punch(0, "both", flat) },
  pole: { x: 183, y: -56, r: 0, draw: (flat) => props.pole(0.62, flat, 262) },
  scales: { x: -150, y: -84, r: 0, s: 0.95, draw: (flat) => props.scales(0, flat) },
  crate: { x: 40, y: -58, r: 0, s: 1, draw: (flat) => props.crate(flat) },
  part: { x: -64, y: -84, r: 0, draw: (flat) => props.part(flat) },
};
const BACK = -1.3;

function inside({ gone = [], lit = 1, swayAt }) {
  const wall = tint(C.night, C.navy, lit);
  fill(box(-HALF, -WALL, HALF * 2, WALL, 0), wall);
  fill(box(-HALF, -60, HALF * 2, 60), tint(C.night, "#1B2A8F", lit));
  const paintColor = tint("#0E0A2C", C.ink, lit);
  fill(box(-215, -84, 190, 10, 5), paintColor);
  for (const [name, p] of Object.entries(PLACE)) {
    at(p.x, p.y, { r: p.r, s: p.s ?? 1 }, () => p.draw(paintColor));
    if (name === "punch") text("Zach's", 96, -222, 26, tint(wall, C.paper, 0.75), { align: "center", weight: 700 });
    if (gone.includes(name) || name === "punch") continue;
    deep(BACK, BACK + 0.12, () => solid(`${name} on the wall`, () => at(p.x, p.y, { r: p.r + (swayAt?.[name] ?? 0), s: (p.s ?? 1) * 0.93 }, () => p.draw(null))));
  }
}

/** The front wall, all one piece round the opening. `built` 0 to 1 brings the details in. */
function front({ color = C.tomato, built = 1, glow = 0, clock = 0.9, clockGlow = 0, sign = 1, face }) {
  const k = (from, to) => ease.back(clamp((built - from) / (to - from)));
  solid("shed wall", () => {
    fill(poly([[-HALF, 0], [-HALF, -WALL], [0, -PEAK], [HALF, -WALL], [HALF, 0], [DOOR, 0], [DOOR, -HEAD], [-DOOR, -HEAD], [-DOOR, 0]]), color);
    paint(() => {
      const show = clamp(built * 2);
      alpha(show, () => {
        for (const x of [-420, -360, -300, 300, 360, 420]) stroke(line([x, -4], [x, -PEAK + (Math.abs(x) * (PEAK - WALL)) / HALF + 42]), tint(color, C.dark, 0.22), 5);
      });
      const wide = 560 * clamp(k(0.1, 0.5), 0, 1.1);
      if (wide > 8) {
        const drop = ((PEAK - WALL) / HALF) * wide;
        stroke(poly([[-wide, -PEAK - 14 + drop], [0, -PEAK - 14], [wide, -PEAK - 14 + drop]], false), tint(color, C.dark, 0.75), 46);
      }
      at(WINDOW.x, WINDOW.y, {}, () => {
        fill(disc(0, 0, WINDOW.r + 13 * clamp(built * 3)), C.paper);
        fill(disc(0, 0, WINDOW.r), tint(face ?? C.sky, clockGlow < 0 ? C.tomato : C.gold, Math.abs(clockGlow)));
        alpha(k(0.4, 0.8), () => {
          const a = clock * Math.PI * 2;
          stroke(line([0, 0], [Math.sin(a) * 34, -Math.cos(a) * 34]), C.ink, 8);
          stroke(line([0, 0], [Math.sin(a / 12) * 22, -Math.cos(a / 12) * 22]), C.ink, 9);
          fill(disc(0, 0, 7), C.ink);
        });
      });
      const s = k(0.55, 1) * sign;
      if (s > 0.01) {
        at(0, -453, { s }, () => {
          const w = widthOf("Autoshed", 82) + 56;
          fill(box(-w / 2, -47, w, 94, 18), C.ink);
          text("Autoshed", 0, 27, 82, C.paper, { align: "center" });
        });
      }
      if (glow) alpha(glow, () => stroke(poly([[-DOOR, 0], [-DOOR, -HEAD], [DOOR, -HEAD], [DOOR, 0]], false), C.gold, 8));
    });
  });
}

/** Two sliding doors on a rail; `open` 0 is shut and 1 leaves the whole opening clear. */
function doors({ open = 0, color = C.tomato, built = 1 }) {
  const dark = tint(color, C.dark, 0.62);
  const k = clamp(built * 1.6 - 0.2);
  if (k <= 0) return void fill(box(-DOOR, -HEAD, DOOR * 2, HEAD), color);
  deep(0.06, 0.14, () => {
    paint(() => {
      if (open < 0.004) stroke(line([0, -HEAD - 4], [0, -4]), dark, 8);
      stroke(line([-470, -HEAD - 12], [470, -HEAD - 12]), C.ink, 11);
    });
    for (const s of [-1, 1]) {
      at(s * 240 * open, 0, {}, () =>
        solid(s < 0 ? "left door" : "right door", () => {
          const x = s < 0 ? -227 : 1;
          fill(box(x, -HEAD - 8, 226, HEAD + 6, 4), tint(color, dark, k));
          paint(() => {
            const [a, b] = [x + 17, x + 209];
            alpha(k, () => {
              for (const y of [-HEAD + 10, -HEAD / 2, -20]) stroke(line([a, y], [mix(a, b, k), y]), C.paper, 15);
              stroke(line([s < 0 ? a : b, -HEAD / 2 + 8], [s < 0 ? b : a, -28]), C.paper, 15);
              stroke(line([s < 0 ? b : a, -HEAD + 18], [s < 0 ? a : b, -HEAD / 2 - 8]), C.paper, 15);
              for (const wx of [x + 45, x + 181]) fill(disc(wx, -HEAD - 12, 12), C.ink);
            });
          });
        }),
      );
    }
  });
}

/**
 * The whole yard. `things` are {z, draw} in any order; they are drawn from the back of the shed to the front of the
 * yard, with the wall and the doors at their own depth.
 */
export function yard({ ground = "#8FD3A8", hill = null, open = 0, built = 1, color = C.tomato, things = [], ...rest }) {
  if (hill) {
    fill(disc(-1500, 260, 900, 620), hill);
    fill(disc(1250, 330, 1100, 640), hill);
  }
  fill(box(-6000, -34, 12000, 3000), ground);
  if (built >= 1) deep(BACK - 0.1, BACK, () => inside(rest));
  const sorted = [...things].sort((a, b) => a.z - b.z);
  for (const thing of sorted) if (thing.z < 0) thing.draw();
  deep(-0.05, 0.05, () => front({ color, built, ...rest }));
  doors({ open, color, built });
  for (const thing of sorted) if (thing.z >= 0) thing.draw();
}

/** Someone at the end of a path, ready for `yard`. Their shadow lies on the ground under them. */
export function put(draw, t, w, { s = 1, shadow = "rgba(26,20,70,0.16)", wide = 62 } = {}) {
  return {
    z: w.z,
    draw: () =>
      at(w.x, w.z * STEP, { s }, () => {
        paint(() => fill(disc(0, 2, wide, 11), shadow));
        deep(w.z - 0.13, w.z + 0.13, () => draw(t, w));
      }),
  };
}
/** A thing that stands or hangs at a place. */
export function thing(name, x, z, y, draw, { s = 1, r = 0, sx, sy, thick = 0.1, shadow = 0, bare = false } = {}) {
  return {
    z,
    draw: () => {
      if (shadow) paint(() => fill(disc(x, z * STEP + 2, shadow, 11), "rgba(26,20,70,0.16)"));
      at(x, z * STEP + y, { s, r, ...(sx === undefined ? {} : { sx, sy: sy ?? s }) }, () => deep(z - thick, z + thick, () => (bare ? draw() : solid(name, draw))));
    },
  };
}

/** The things people carry, and the things that stand about. Tools have their grip at (0, 0) unless they stand. */
import { alpha, arc, at, box, C, clamp, clip, curve, disc, fill, line, mix, paint, picture, poly, solid, stroke, svg, text } from "./draw.js";

/** A tag, point up, hole near the point: (0, 0) is the hole. The shed is this shape too. */
export const tagPoints = (w, h, point) => [[-w / 2, h], [-w / 2, point], [0, 0], [w / 2, point], [w / 2, h]].map(([x, y]) => [x, y - point * 0.62]);
export function tag(name, { words = [], color = C.paper, w = 92, h = 150, hole = C.amber, string = 0, inkColor = C.ink } = {}) {
  solid(name, () => {
    if (string) stroke(curve(0, 0, 8, -string * 0.5, 0, -string), C.ink, 4);
    const p = poly(tagPoints(w, h, h * 0.27));
    fill(p, color);
    stroke(p, color, 10);
    paint(() => {
      fill(disc(0, 0, w * 0.1), hole);
      words.forEach((word, i) => text(word, 0, h * (0.4 + i * 0.24), i ? h * 0.19 : h * 0.23, i ? C.brick : inkColor, { align: "center", weight: 800 }));
    });
  });
}

export function hanger() {
  stroke(svg("M0 34 v-14 q14 -4 12 -16 q-3 -12 -14 -8"), C.ink, 6);
  stroke(line([-62, 62], [0, 34], [62, 62]), C.ink, 7);
}
/** Clothes on hangers; `blank` 0 to 1 drains the colour out of a coat whose tag is lost. */
export function coat(name, kind, color, dark, { blank = 0, flat = C.amber } = {}) {
  solid(name, () => {
    hanger();
    const shapes = {
      coat: "M-24 40 L-78 66 L-104 250 L-72 258 L-64 160 V336 H64 V160 L72 258 L104 250 L78 66 L24 40 L0 70z",
      dress: "M-22 42 L-60 62 L-72 128 L-46 136 L-40 176 L-92 330 Q0 352 92 330 L40 176 L46 136 L72 128 L60 62 L22 42 Q0 74 -22 42z",
      jacket: "M-24 40 L-80 66 L-102 236 L-70 244 L-62 156 V262 H62 V156 L70 244 L102 236 L80 66 L24 40 L0 70z",
    };
    const body = svg(shapes[kind]);
    fill(body, color);
    paint(() => {
      if (kind === "dress") {
        fill(box(-42, 166, 84, 16), dark);
        for (const x of [-34, 0, 34]) stroke(line([x * 0.7, 196], [x * 1.4, 326]), dark, 5);
      } else {
        fill(poly([[-24, 40], [-44, 52], [-8, 150], [0, 70]]), dark);
        fill(poly([[24, 40], [44, 52], [8, 150], [0, 70]]), dark);
        stroke(line([0, 150], [0, kind === "coat" ? 334 : 260]), dark, 5);
        for (const y of kind === "coat" ? [180, 224, 268] : [176, 216]) fill(disc(13, y, 6), dark);
      }
      if (blank > 0) {
        alpha(blank, () => {
          fill(body, flat);
          text("?", 0, 232, 170, C.ink, { align: "center", weight: 900 });
        });
      }
    });
  });
}

/** Ruth's app, invented: a page with a coat and a tag that can't come off. (0, 0) is the middle of its foot. */
export function app(name, { on = 1, code = 1, parts = 1, crooked = 0, w = 330, h = 250, version = 0, error = 0, dim = C.night } = {}) {
  solid(name, () => {
    fill(box(-w / 2, -h, w, h, 22), C.ink);
    fill(box(-w / 2 + 10, -h + 40, w - 20, h - 50, 12), on > 0.5 ? C.paper : dim);
    paint(() => {
      for (const [i, c] of [C.tomato, C.gold, C.mint].entries()) fill(disc(-w / 2 + 28 + i * 24, -h + 21, 7), on > 0.5 ? c : "#4A4380");
      if (version) text(`v${version}`, w / 2 - 20, -h + 30, 24, C.paper, { align: "right", weight: 700 });
      if (on <= 0.5) {
        const y = -h / 2 - 14;
        for (const s of [-1, 1]) {
          stroke(line([s * 44 - 14, y - 34], [s * 44 + 14, y - 6]), "#6E66A8", 9);
          stroke(line([s * 44 + 14, y - 34], [s * 44 - 14, y - 6]), "#6E66A8", 9);
        }
        stroke(curve(-34, y + 52, 0, y + 24, 34, y + 52), "#6E66A8", 9);
        return;
      }
      const row = (k, fn) => k > 0 && alpha(k, fn);
      const c = (from, to) => clamp((code - from) / (to - from));
      row(c(0, 0.2), () => {
        at(-w / 2 + 82, -h + 58, { s: 0.42 }, () => picture(() => coat("picture", "coat", C.mint, C.leaf)));
      });
      row(c(0.2, 0.35), () => at(-w / 2 + 116, -h + 128 - (1 - c(0.2, 0.35)) * 30, { r: 0.12 }, () => picture(() => tag("picture tag", { w: 44, h: 62, color: C.gold, hole: C.paper }))));
      row(c(0.35, 0.6), () => text("Ines", 0, -h + 92, 42, C.ink, { weight: 800 }));
      row(c(0.55, 0.75), () => text("Due Monday", 0, -h + 126, 24, C.brick, { weight: 700 }));
      row(c(0.7, 1), () => fill(box(0, -h + 144, 120 * c(0.7, 1), 34, 17), C.mint));
      row(c(0.8, 1), () => text("Ready", 60, -h + 169, 22, C.ink, { align: "center", weight: 800 }));
      if (error) {
        fill(box(-w / 2 + 10, -h + 40, w - 20, h - 50, 12), C.tomato);
        text("!", 0, -h / 2 + 70, 150, C.paper, { align: "center", weight: 900 });
      }
    });
    // The three fitted parts along the foot: sign-in, database, payments.
    if (parts) [-1, 0, 1].forEach((i) => at(i * 84, -10, { r: i === 1 ? crooked : 0 }, () => paint(() => module(["key", "data", "card"][i + 1], 0.8))));
  });
}
/** One of the template's fitted parts: sign-in, database or payments. Middle of its foot at (0, 0). */
export function module(kind, s = 1) {
  at(0, 0, { s }, () => {
    if (kind === "key") {
      fill(box(-40, -56, 80, 56, 12), C.gold);
      paint(() => {
        stroke(disc(-14, -28, 11), C.ink, 8);
        stroke(line([-2, -28], [26, -28]), C.ink, 8);
        stroke(line([22, -28], [22, -16]), C.ink, 8);
      });
    } else if (kind === "data") {
      fill(box(-40, -56, 80, 56, 12), C.mint);
      paint(() => {
        for (const y of [-42, -28, -14]) fill(box(-24, y - 5, 48, 10, 5), C.ink);
      });
    } else {
      fill(box(-40, -56, 80, 56, 12), C.pink);
      paint(() => {
        fill(box(-26, -44, 52, 34, 6), C.ink);
        fill(box(-26, -36, 52, 8), C.pink);
      });
    }
  });
}

// ---------- the tools ----------

export function lens(flat = null, glass = "#DDF3FF") {
  const c = (color) => flat ?? color;
  stroke(line([0, 16], [0, -26]), c(C.tomato), 15);
  if (flat) fill(disc(0, -66, 45), flat);
  else {
    fill(disc(0, -66, 36), glass);
    stroke(disc(0, -66, 38), C.paper, 13);
    paint(() => stroke(arc(0, -66, 24, 3.5, 4.5), "#FFFFFF", 7));
  }
}
/** The critic's scales, standing at (0, 0). `score` 0 to 1 turns the needle and sinks the pan a little. */
export function scales(score = 0, flat = null) {
  const c = (color) => flat ?? color;
  const sink = score * 9;
  fill(svg("M-46 0 v-10 q0 -10 10 -10 h72 q10 0 10 10 v10z"), c(C.cobalt));
  fill(box(-9, -30, 18, 14), c(C.navy));
  fill(box(-6, -124 + sink, 12, 30), c(C.navy));
  fill(svg(`M-52 ${-132 + sink} h104 q-6 16 -24 16 h-56 q-18 0 -24 -16z`), c(C.gold));
  fill(disc(0, -64, 42), c(C.cobalt));
  if (flat) return;
  paint(() => {
    fill(disc(0, -64, 34), C.paper);
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * (0.8 + (i / 8) * 1.4);
      stroke(line([Math.cos(a) * 27, -64 + Math.sin(a) * 27], [Math.cos(a) * 31, -64 + Math.sin(a) * 31]), i > 4 ? C.leaf : C.tomato, 3);
    }
    const a = Math.PI * (0.8 + score * 1.4);
    stroke(line([0, -64], [Math.cos(a) * 25, -64 + Math.sin(a) * 25]), C.ink, 4.5);
    fill(disc(0, -64, 5), C.ink);
  });
}
/** The watchman's lantern, hanging from its handle. */
export function lantern(light = C.gold, flat = null) {
  const c = (color) => flat ?? color;
  stroke(arc(0, 18, 18, Math.PI, 0), c(C.ink), 6);
  fill(box(-25, 14, 50, 12, 6), c(C.ink));
  fill(box(-21, 26, 42, 46, 8), c(light));
  if (!flat) paint(() => fill(disc(0, 50, 9, 13), "#FFFFFF"));
  fill(box(-25, 70, 50, 13, 6), c(C.ink));
}
export function wrench(flat = null) {
  const color = flat ?? C.mint;
  stroke(line([0, 34], [0, -40]), color, 17);
  fill(svg("M-27 -84 q-4 26 9 38 h36 q13 -12 9 -38 l-15 -6 v24 h-24 v-24z"), color);
  fill(disc(0, 36, 14), color);
  if (!flat) paint(() => fill(disc(0, 36, 5.5), C.leaf));
}
/** The spare part: one setting, a block with a switch on it. Standing at (0, 0). */
export function part(flat = null, on = 1) {
  fill(box(-27, -44, 54, 44, 9), flat ?? C.gold);
  if (flat) return;
  paint(() => {
    fill(box(-17, -31, 34, 18, 9), C.ink);
    fill(disc(on ? 8 : -8, -22, 7), on ? C.mint : C.tomato);
  });
}
/** The marking pole, standing at (0, 0): stripes and a flag that slides to the pass mark. */
export function pole(mark = 0.6, flat = null, high = 250) {
  const c = (color) => flat ?? color;
  fill(box(-9, -high, 18, high, 6), c(C.paper));
  if (!flat) paint(() => { for (let y = -high + 25; y < -10; y += 50) fill(box(-9, y, 18, 25), C.cobalt); });
  const y = -high * mark;
  fill(poly([[7, y - 22], [78, y], [7, y + 22]]), c(C.tomato));
}
/**
 * Zach's punch: two crossed halves, so squeezing the handles closes the jaws. The hole is made at (0, 0); `bite`
 * closes it. The "top" half has the upper jaw and the lower handle.
 */
const OPEN_JAWS = 0.15;
export function punch(bite = 0, half = "both", flat = null) {
  const c = (color) => flat ?? color;
  const a = OPEN_JAWS * (1 - bite);
  const bar = (s, color) => at(96, 0, { r: a * s }, () => stroke(svg(`M-116 ${-13 * s} h52 q38 ${2 * s} 66 ${15 * s} l126 ${44 * s}`), color, 25));
  if (half !== "top") bar(-1, c(C.navy));
  if (half !== "bottom") {
    bar(1, c(C.gold));
    fill(disc(96, 0, 19), c(C.paper));
    if (!flat) paint(() => fill(disc(96, 0, 7), C.ink));
  }
}
/** Where a hand holds the punch: how far from the hole, and how far above or below its middle. */
export const punchGrip = (bite) => [200, 34 + 104 * OPEN_JAWS * (1 - bite)];
/** The template crate, middle of its foot at (0, 0): a box with the three parts already in it. */
export function crate(flat = null, show = 1) {
  if (flat) return void fill(box(-78, -122, 156, 122, 10), flat);
  fill(box(-78, -122, 156, 122, 10), C.paper);
  paint(() => {
    fill(box(-66, -110, 132, 98, 6), C.shade);
    at(-31, -62, { s: 0.7 }, () => module("key"));
    at(31, -62, { s: 0.7 }, () => module("data"));
    at(0, -16, { s: 0.7 * show }, () => module("card"));
  });
}

// ---------- paper ----------

export function envelope(name, w = 84, color = C.paper, mark = null) {
  const h = w * 0.66;
  solid(name, () => {
    fill(box(-w / 2, -h, w, h, w * 0.08), color);
    paint(() => {
      stroke(line([-w * 0.42, -h * 0.9], [0, -h * 0.42], [w * 0.42, -h * 0.9]), C.shade, w * 0.06);
      if (mark === "heart") fill(disc(0, -h * 0.4, w * 0.11), C.tomato);
      if (mark === "money") {
        fill(disc(0, -h * 0.42, w * 0.25), C.gold);
        text("$", 0, -h * 0.42 + w * 0.13, w * 0.38, C.ink, { align: "center", weight: 900 });
      }
    });
  });
}
/** A finding: a slip of paper with what was said, its link and its date. Its middle is (0, 0). */
export function slip(name, words, date, { w = 330, ok = 0, thin = 0 } = {}) {
  const h = 132;
  solid(name, () => {
    fill(box(-w / 2, -h / 2, w, h, 12), thin ? C.shade : C.paper);
    paint(() => {
      text(words, -w / 2 + 22, -10, 38, C.ink, { weight: 800 });
      if (!thin) {
        link(-w / 2 + 42, 34);
        text(date, -w / 2 + 84, 45, 30, C.brick, { weight: 700 });
      }
      if (ok > 0) at(w / 2 - 38, 32, { s: ok }, () => tick(0, 0, 24));
    });
  });
}
export function link(x, y, s = 1, color = C.cobalt) {
  at(x, y, { s, r: -0.6 }, () => {
    stroke(box(-23, -9, 26, 18, 9), color, 6);
    stroke(box(-3, -9, 26, 18, 9), color, 6);
  });
}
export function tick(x, y, r, back = C.mint, color = C.ink) {
  fill(disc(x, y, r), back);
  stroke(line([x - r * 0.42, y + r * 0.04], [x - r * 0.1, y + r * 0.36], [x + r * 0.45, y - r * 0.32]), color, r * 0.24);
}
export function cross(x, y, r, back = C.tomato, color = C.paper) {
  fill(disc(x, y, r), back);
  stroke(line([x - r * 0.33, y - r * 0.33], [x + r * 0.33, y + r * 0.33]), color, r * 0.24);
  stroke(line([x + r * 0.33, y - r * 0.33], [x - r * 0.33, y + r * 0.33]), color, r * 0.24);
}
export function padlock(x, y, s = 1, color = C.ink) {
  at(x, y, { s }, () => {
    stroke(svg("M-13 -4 v-14 a13 13 0 0 1 26 0 v14"), color, 8);
    fill(box(-22, -6, 44, 34, 8), color);
  });
}

/** Five check lamps in a row. `states` holds, for each, 0 dark, 1 green or -1 red, and may be in between. */
export const CHECKS = ["Types", "Style", "Tests", "Build", "Browser"];
export function lamp(state, r, { off = "#5D79C9", ring = C.ink, pop = 0 } = {}) {
  fill(disc(0, 0, r * 1.2), ring);
  paint(() => {
    fill(disc(0, 0, r), off);
    const k = Math.abs(state);
    if (k <= 0.01) return;
    at(0, 0, { s: k * (1 + pop * 0.15) }, () => (state > 0 ? tick(0, 0, r) : cross(0, 0, r)));
  });
}
export { mix, clip };

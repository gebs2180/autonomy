/**
 * The pixel engine: one low-resolution grid, one palette, and nothing drawn between the pixels. A frame is 384 by 216
 * palette numbers; the film is that grid with every pixel made 5 by 5.
 *
 * A palette number with GLOW added is a light: it keeps its own colour whatever the hour. Every other colour goes
 * through the table for the hour (see light.mjs).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { crc32, deflateSync } from "node:zlib";

import opentype from "opentype.js";

export const W = 384;
export const H = 216;
export const SCALE = 5;
export const GLOW = 128;

/** The whole palette. Ramps run dark to light. 0 is "nothing drawn here". */
const RAMPS = {
  k: ["#15101f", "#231a33", "#372c4b", "#504468"],
  n: ["#141c38", "#1f2f56", "#2d4776", "#446a99", "#6b97bd", "#9cc3d6", "#cfe5e6"],
  t: ["#143f42", "#1e6a66", "#31a08f", "#71d0b0"],
  g: ["#1a3533", "#28523c", "#437543", "#6d994c", "#a1c05f", "#d3dd8a"],
  w: ["#2b1a22", "#47292a", "#693e33", "#8f5940", "#b77c50", "#d6a36b", "#eecb95"],
  r: ["#571d30", "#8d2d38", "#c44842", "#e8795a"],
  y: ["#b25c2f", "#de8c39", "#f5ba4d", "#fbdd83", "#fff4cc"],
  p: ["#3a1d44", "#653361", "#965189", "#c587ae", "#eac1ce"],
  s: ["#393a4d", "#595b6f", "#828593", "#acb0b6", "#d5d6d1", "#f5f1e6"],
  h: ["#7a4139", "#ad694f", "#d99871", "#f1c29b"],
  d: ["#473a6c", "#76538e", "#b16d92", "#e6907f", "#f6b688"],
};
const HEX = ["#000000"];
/** C.w3 is the number of the fourth wood colour, and so on. */
export const C = {};
for (const [name, ramp] of Object.entries(RAMPS)) {
  ramp.forEach((hex, i) => {
    C[name + i] = HEX.length;
    HEX.push(hex);
  });
}
export const RGB = HEX.map((hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16)));

/** 4 by 4 ordered dither, 0 to 15/16. */
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
export const bayer = (x, y) => B4[((y & 3) << 2) | (x & 3)];

/** A steady pseudo-random number, 0 to 1, for a place. */
export function rand(x, y = 0, seed = 0) {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(seed | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

/** A grid to draw on. `ox`, `oy` is the place in the world its top left corner shows. */
export class Grid {
  constructor(w, h) {
    this.w = w;
    this.h = h;
    this.px = new Uint8Array(w * h);
    this.ox = 0;
    this.oy = 0;
    this.touched = null; // while the overlap check records an object, the pixels it has drawn
  }
  clear() {
    this.px.fill(0);
  }
  set(x, y, c) {
    if (!c) return;
    x = Math.round(x) - this.ox;
    y = Math.round(y) - this.oy;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const i = y * this.w + x;
    this.px[i] = c;
    if (this.touched) this.touched.push(i);
  }
  get(x, y) {
    x = Math.round(x) - this.ox;
    y = Math.round(y) - this.oy;
    return x < 0 || y < 0 || x >= this.w || y >= this.h ? 0 : this.px[y * this.w + x];
  }
  rect(x, y, w, h, c) {
    x = Math.round(x);
    y = Math.round(y);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c);
  }
  /** A box with an outline. */
  box(x, y, w, h, fill, edge) {
    this.rect(x, y, w, h, edge);
    this.rect(Math.round(x) + 1, Math.round(y) + 1, w - 2, h - 2, fill);
  }
  hline(x0, x1, y, c) {
    this.rect(Math.min(x0, x1), y, Math.abs(Math.round(x1) - Math.round(x0)) + 1, 1, c);
  }
  vline(x, y0, y1, c) {
    this.rect(x, Math.min(y0, y1), 1, Math.abs(Math.round(y1) - Math.round(y0)) + 1, c);
  }
  /** A line of single pixels, or of `t` by `t` blocks. */
  line(x0, y0, x1, y1, c, t = 1) {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0);
    const dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let e = dx + dy;
    for (;;) {
      if (t === 1) this.set(x0, y0, c);
      else this.rect(x0, y0, t, t, c);
      if (x0 === x1 && y0 === y1) return;
      const e2 = 2 * e;
      if (e2 >= dy) {
        e += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        e += dx;
        y0 += sy;
      }
    }
  }
  disc(cx, cy, r, c) {
    const n = Math.ceil(r);
    for (let y = -n; y <= n; y++) for (let x = -n; x <= n; x++) if (x * x + y * y <= r * r + r * 0.4) this.set(cx + x, cy + y, c);
  }
  oval(cx, cy, rx, ry, c) {
    for (let y = -Math.ceil(ry); y <= ry; y++)
      for (let x = -Math.ceil(rx); x <= rx; x++) if ((x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1.02) this.set(cx + x, cy + y, c);
  }
  ring(cx, cy, r, c, t = 1) {
    const n = Math.ceil(r);
    for (let y = -n; y <= n; y++)
      for (let x = -n; x <= n; x++) {
        const d = Math.sqrt(x * x + y * y);
        if (d <= r + 0.35 && d > r + 0.35 - t) this.set(cx + x, cy + y, c);
      }
  }
  /** A filled polygon, points as [x, y] pairs. */
  poly(points, c) {
    const ys = points.map((p) => p[1]);
    for (let y = Math.round(Math.min(...ys)); y <= Math.round(Math.max(...ys)); y++) {
      const cuts = [];
      points.forEach(([x0, y0], i) => {
        const [x1, y1] = points[(i + 1) % points.length];
        const at = y + 0.01;
        if (at >= Math.min(y0, y1) && at < Math.max(y0, y1)) cuts.push(x0 + ((at - y0) / (y1 - y0)) * (x1 - x0));
      });
      cuts.sort((a, b) => a - b);
      for (let i = 0; i + 1 < cuts.length; i += 2)
        for (let x = Math.round(cuts[i]); x <= Math.round(cuts[i + 1]); x++) this.set(x, y, typeof c === "function" ? c(x, y) : c);
    }
  }
  /** Copies another grid's drawn pixels. */
  blit(from, x, y, flip = false) {
    for (let j = 0; j < from.h; j++)
      for (let i = 0; i < from.w; i++) {
        const c = from.px[j * from.w + (flip ? from.w - 1 - i : i)];
        if (c) this.set(x + i, y + j, c);
      }
  }
  /** Draws a picture made of letters: each letter of `rows` is looked up in `key`; a space or dot is nothing. */
  art(rows, key, x, y, flip = false) {
    rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const c = key[row[i]];
        if (c) this.set(x + (flip ? row.length - 1 - i : i), y + j, c);
      }
    });
  }
}

/** Something drawn once and then copied. */
export function bake(w, h, draw) {
  const grid = new Grid(w, h);
  draw(grid);
  return grid;
}

const font = (file) => opentype.parse(new Uint8Array(readFileSync(fileURLToPath(new URL(`node_modules/@fontsource/${file}`, import.meta.url)))).buffer);
/** Both are pixel fonts under the SIL Open Font License, each at the size where one square of its design is one pixel. */
const FONTS = {
  text: { face: font("jersey-10/files/jersey-10-latin-400-normal.woff"), size: 1400 / 75 },
  small: { face: font("pixelify-sans/files/pixelify-sans-latin-400-normal.woff"), size: 11 },
  title: { face: font("jersey-10/files/jersey-10-latin-400-normal.woff"), size: (2 * 1400) / 75 },
};
const glyphs = new Map();

/** One letter as its set pixels and its width, read off the font's outline at the middle of each pixel. */
function glyph(name, char) {
  const id = name + char;
  if (glyphs.has(id)) return glyphs.get(id);
  const { face, size } = FONTS[name];
  const shape = face.charToGlyph(char);
  const path = shape.getPath(0, 0, size);
  const rings = [];
  for (const cmd of path.commands) {
    if (cmd.type === "M") rings.push([[cmd.x, cmd.y]]);
    else if (cmd.type !== "Z") rings.at(-1).push([cmd.x, cmd.y]);
  }
  const dots = [];
  const inside = (x, y) => {
    let wind = 0;
    for (const ring of rings)
      ring.forEach(([x0, y0], i) => {
        const [x1, y1] = ring[(i + 1) % ring.length];
        if (y0 <= y !== y1 <= y && x < x0 + ((y - y0) / (y1 - y0)) * (x1 - x0)) wind += y1 > y0 ? 1 : -1;
      });
    return wind !== 0;
  };
  for (let y = -Math.ceil(size); y < size / 2; y++) for (let x = -1; x < size * 1.5; x++) if (inside(x + 0.5, y + 0.5)) dots.push([x, y]);
  const made = { dots, width: Math.round((shape.advanceWidth / face.unitsPerEm) * size) };
  glyphs.set(id, made);
  return made;
}

export const textWidth = (text, name = "text") => [...text].reduce((sum, char) => sum + glyph(name, char).width, 0);

/** Writes text with its baseline at y. `align` is 0 for left, 0.5 for centred, 1 for right. */
export function write(grid, text, x, y, c, { name = "text", align = 0, shadow = 0, shown = Infinity } = {}) {
  x = Math.round(x - textWidth(text, name) * align);
  let n = 0;
  for (const char of text) {
    if (n++ >= shown) return x;
    const { dots, width } = glyph(name, char);
    if (shadow) for (const [i, j] of dots) grid.set(x + i, y + j + 1, shadow);
    for (const [i, j] of dots) grid.set(x + i, y + j, c);
    x += width;
  }
  return x;
}

/** Saves a grid of palette numbers as a PNG, each pixel `scale` by `scale`. */
export function savePng(file, px, w, h, scale = 1) {
  const row = w * scale * 3 + 1;
  const raw = Buffer.alloc(row * h * scale);
  for (let y = 0; y < h * scale; y++)
    for (let x = 0; x < w * scale; x++) {
      const rgb = RGB[px[Math.floor(y / scale) * w + Math.floor(x / scale)] & 127];
      raw.set(rgb, y * row + 1 + x * 3);
    }
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const out = Buffer.alloc(body.length + 8);
    out.writeUInt32BE(data.length, 0);
    body.copy(out, 4);
    out.writeUInt32BE(crc32(body), body.length + 4);
    return out;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(w * scale, 0);
  head.writeUInt32BE(h * scale, 4);
  head.set([8, 2, 0, 0, 0], 8);
  const png = [Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", head), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))];
  writeFileSync(file, Buffer.concat(png));
}

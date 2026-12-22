/**
 * The time of day. An hour is a tint for everything lit by the sky, a tint for everything lit by a lamp, and the
 * colours of the sky from top to bottom. A tint never makes a new colour: every palette colour is sent to the
 * palette colour nearest to it once tinted, so the whole film keeps to one palette.
 */
import { bayer, C, GLOW, RGB, W } from "./px.mjs";

/** `air` and `lamp` are [red, green, blue, colourfulness, red added, green added, blue added]. */
const HOURS = {
  wet: { air: [0.7, 0.78, 0.9, 0.72, 8, 12, 20], lamp: [1.02, 0.95, 0.82, 0.95, 10, 4, 0], sky: ["s1", "s2", "s2", "s3", "s3", "s4"], hill: 0.62 },
  clearing: { air: [0.86, 0.92, 0.98, 0.88, 6, 8, 12], lamp: [1.03, 0.98, 0.88, 1, 8, 4, 0], sky: ["n3", "n4", "n5", "n5", "n6", "s5"], hill: 0.7 },
  noon: { air: [1, 1, 1, 1.02, 0, 0, 0], lamp: [1.03, 1, 0.94, 1, 4, 2, 0], sky: ["n3", "n4", "n4", "n5", "n5", "n6"], hill: 0.72 },
  gold: { air: [1.08, 0.93, 0.76, 1.02, 8, 0, 0], lamp: [1.06, 0.98, 0.86, 1.02, 6, 2, 0], sky: ["n4", "n5", "s4", "w6", "y3", "y2"], hill: 0.72 },
  dusk: { air: [0.72, 0.58, 0.78, 0.92, 16, 6, 20], lamp: [1.05, 0.93, 0.76, 1, 8, 2, 0], sky: ["n1", "d0", "d1", "d2", "d3", "d4"], hill: 0.62 },
  night: { air: [0.34, 0.45, 0.7, 0.7, 6, 12, 26], lamp: [1.02, 0.87, 0.66, 1, 6, 0, 0], sky: ["n0", "n0", "n1", "n1", "n2", "n2"], hill: 0.5 },
  storm: { air: [0.31, 0.41, 0.64, 0.62, 6, 12, 26], lamp: [1, 0.86, 0.66, 1, 4, 0, 0], sky: ["k0", "n0", "n0", "k2", "k2", "n1"], hill: 0.5 },
  dawn: { air: [0.92, 0.82, 0.86, 0.95, 14, 6, 10], lamp: [1.05, 0.96, 0.82, 1, 6, 2, 0], sky: ["n3", "n4", "p3", "p4", "h3", "y3"], hill: 0.68 },
};
/** How many steps there are between the light of the sky and the light of a lamp. */
const LEVELS = 6;
const STEPS = 24;

const lab = ([r, g, b]) => {
  const f = (v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  [r, g, b] = [f(r), f(g), f(b)];
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
};
const LAB = RGB.map(lab);
const far = (a, b) => (a[0] - b[0]) ** 2 + 1.4 * ((a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2);

/** Leaves and grass stay green, teal or blue however dark it gets: a tree never turns stone grey. */
const LEAF = Object.keys(C).filter((name) => /^g/.test(name)).map((name) => C[name]);
const LEAFY = Object.keys(C).filter((name) => /^[gtn]|^k0|^d0|^y[23]|^p0/.test(name)).map((name) => C[name]);
const ALL = RGB.map((_, i) => i).slice(1);

function nearest(rgb, among = ALL) {
  const want = lab(rgb.map((v) => Math.min(255, Math.max(0, v))));
  let best = among[0];
  for (const i of among) if (far(want, LAB[i]) < far(want, LAB[best])) best = i;
  return best;
}

const tint = ([r, g, b], t) => {
  const grey = 0.3 * r + 0.59 * g + 0.11 * b;
  return [r, g, b].map((v, i) => (grey + (v - grey) * t[3]) * t[i] + t[4 + i]);
};
const mix = (a, b, share) => a.map((v, i) => v + (b[i] - v) * share);

const tables = new Map();
/** For the hour `share` of the way from one to another: a table of LEVELS + 1 rows of palette numbers. */
function table(from, to, share) {
  const step = Math.round(share * STEPS);
  const id = `${from} ${to} ${step}`;
  if (tables.has(id)) return tables.get(id);
  const air = mix(HOURS[from].air, HOURS[to].air, step / STEPS);
  const lamp = mix(HOURS[from].lamp, HOURS[to].lamp, step / STEPS);
  const rows = new Uint8Array(128 * (LEVELS + 1));
  for (let level = 0; level <= LEVELS; level++)
    for (let c = 1; c < RGB.length; c++) rows[level * 128 + c] = nearest(mix(tint(RGB[c], air), tint(RGB[c], lamp), level / LEVELS), LEAF.includes(c) ? LEAFY : ALL);
  tables.set(id, rows);
  return rows;
}

const skies = new Map();
/** The sky, top to bottom, dithered between neighbouring colours. */
export function drawSky(grid, hour, bottom) {
  const step = Math.round(hour.share * STEPS);
  const id = `${hour.from} ${hour.to} ${step} ${bottom}`;
  if (!skies.has(id)) {
    const [a, b] = [HOURS[hour.from].sky, HOURS[hour.to].sky];
    const stops = a.map((name, i) => nearest(mix(RGB[C[name]], RGB[C[b[i]]], step / STEPS)));
    const px = new Uint8Array(W * bottom);
    for (let y = 0; y < bottom; y++) {
      const at = Math.min(stops.length - 1.001, (y / bottom) * (stops.length - 1));
      const i = Math.floor(at);
      // Most of each band is flat; the dither is only where two bands meet.
      const blend = Math.min(1, Math.max(0, (at - i - 0.5) * 2.4 + 0.5));
      for (let x = 0; x < W; x++) px[y * W + x] = stops[blend > bayer(x, y) ? i + 1 : i];
    }
    skies.set(id, px);
  }
  const px = skies.get(id);
  for (let i = 0; i < px.length; i++) grid.px[i] = px[i] | GLOW;
}

/** Turns drawn palette numbers into seen ones. `lamps` are {x, y, r, power, box} in screen pixels. */
export function develop(grid, hour, lamps, flash = 0) {
  const rows = table(hour.from, hour.to, hour.share);
  const { w, h, px } = grid;
  const light = new Float32Array(w * h).fill(flash);
  for (const { x, y, r, power = 1, box } of lamps) {
    const [bx0, by0, bx1, by1] = box ?? [0, 0, w, h];
    for (let j = Math.max(0, by0, Math.floor(y - r)); j < Math.min(h, by1, y + r); j++)
      for (let i = Math.max(0, bx0, Math.floor(x - r)); i < Math.min(w, bx1, x + r); i++) {
        const near = 1 - Math.sqrt((i - x) ** 2 + (j - y) ** 2) / r;
        if (near > 0) light[j * w + i] += power * near * (1.6 - 0.6 * near);
      }
  }
  const out = new Uint8Array(w * h);
  for (let i = 0; i < out.length; i++) {
    const c = px[i];
    if (c >= GLOW) out[i] = c - GLOW;
    else {
      const level = Math.min(LEVELS, Math.floor(Math.min(1, light[i]) * LEVELS + bayer(i % w, (i / w) | 0)));
      out[i] = rows[level * 128 + c];
    }
  }
  return out;
}

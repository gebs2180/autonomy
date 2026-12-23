/**
 * The pen. Every mark in the film is recorded here as a stroke, a patch of paper that hides what is behind it, or a
 * wash of colour, and painted from that record. Nothing touches the page, so Node can use the same shapes to check
 * that nothing overlaps.
 *
 * World units: x to the right, h up from the ground, z away from the viewer. `at` gives the place on the paper.
 */
export const KX = 0.45;
export const KZ = 0.42;
export const at = (x, h, z = 0) => [x + KX * z, -h - KZ * z];

const { PI, abs, atan2, ceil, cos, floor, hypot, max, min, sin, sqrt } = Math;
export const clamp = (v, a = 0, b = 1) => max(a, min(b, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const soft = (k) => ((k = clamp(k)), k * k * (3 - 2 * k));
/** 0 before `from`, 1 after `from + length`, straight between. */
export const part = (t, from, length) => (length <= 0 ? (t >= from ? 1 : 0) : clamp((t - from) / length));

export const hash = (n) => {
  const s = sin(n * 127.1 + 11.7) * 43758.5453;
  return s - floor(s);
};
/** Smooth noise from -1 to 1. */
export const noise = (x, seed = 0) => {
  const i = floor(x);
  const f = x - i;
  return lerp(hash(i + seed * 57.31), hash(i + 1 + seed * 57.31), f * f * (3 - 2 * f)) * 2 - 1;
};
export const random = (seed) => {
  let n = seed * 1000;
  return (a = 0, b = 1) => a + (b - a) * hash((n += 1));
};

/** A smooth line through points: [[x, y], ...] to a denser list. */
export function smooth(points, closed = false, step = 6) {
  const p = points;
  const n = p.length;
  if (n < 3) return p;
  const get = (i) => (closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]);
  const out = [];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, d] = [get(i - 1), get(i), get(i + 1), get(i + 2)];
    for (let j = 0; j < step; j++) {
      const t = j / step;
      const f = (k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      out.push([f(0), f(1)]);
    }
  }
  out.push(closed ? p[0] : p[n - 1]);
  return out;
}
export const arc = (cx, cy, rx, ry, a0 = 0, a1 = 2 * PI, turn = 0, n = max(8, ceil((abs(a1 - a0) * max(rx, ry)) / 9))) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    const [x, y] = [rx * cos(a), ry * sin(a)];
    return [cx + x * cos(turn) - y * sin(turn), cy + x * sin(turn) + y * cos(turn)];
  });
export const box2 = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

const SPACING = 9;
export const INK = 0;
export const RED = 1;
export const PENCIL = 2;
export const WASH_RED = 0;
export const WASH_LIGHT = 1;
export const WASH_SHADE = 2;

export class Pen {
  constructor(seed = 1) {
    this.ops = [];
    this.seed = seed;
    this.stack = [];
    this.m = [1, 0, 0, 1, 0, 0];
    this.k = 1;
    this.box = [Infinity, Infinity, -Infinity, -Infinity];
    /** Multiplies the width of every line that follows. */
    this.bold = 1;
  }
  /** Moves, turns and scales everything drawn until pop(). */
  push(x, y, turn = 0, sx = 1, sy = abs(sx)) {
    this.stack.push([this.m, this.k]);
    const [a, b, c, d, e, f] = this.m;
    const [co, si] = [cos(turn), sin(turn)];
    this.m = [(a * co + c * si) * sx, (b * co + d * si) * sx, (c * co - a * si) * sy, (d * co - b * si) * sy, a * x + c * y + e, b * x + d * y + f];
    this.k *= sqrt(abs(sx * sy));
    return this;
  }
  pop() {
    [this.m, this.k] = this.stack.pop();
    return this;
  }
  to([x, y]) {
    const [a, b, c, d, e, f] = this.m;
    return [a * x + c * y + e, b * x + d * y + f];
  }
  grow(points) {
    const b = this.box;
    for (const [x, y] of points) {
      if (x < b[0]) b[0] = x;
      if (y < b[1]) b[1] = y;
      if (x > b[2]) b[2] = x;
      if (y > b[3]) b[3] = y;
    }
  }
  /** One stroke along points. w: width, c: ink, red or pencil, calm: how steady the hand is, quick: how fast,
   *  upto: the share of it that is there yet; the rest of the line stays as it will be. */
  stroke(points, { w = 3, c = INK, calm = 1, quick = 1, a = 1, taper = 1, flat = false, upto = 1 } = {}) {
    const p = points.map((q) => this.to(q));
    let length = 0;
    const at = [0];
    for (let i = 1; i < p.length; i++) at.push((length += hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])));
    if (length < 0.01) return this;
    // Short strokes get finer steps, or small circles turn into pentagons.
    const n = max(2, ceil(length / (SPACING * clamp(this.k, 0.35, 1.5))), min(points.length * 2, 18, ceil(length / 1.6)));
    const line = new Float32Array((n + 1) * 2);
    let j = 1;
    for (let i = 0; i <= n; i++) {
      const s = (length * i) / n;
      while (j < p.length - 1 && at[j] < s) j++;
      const f = clamp((s - at[j - 1]) / (at[j] - at[j - 1] || 1));
      line[2 * i] = lerp(p[j - 1][0], p[j][0], f);
      line[2 * i + 1] = lerp(p[j - 1][1], p[j][1], f);
    }
    this.grow(p);
    this.ops.push({ k: 0, line, length, w: w * this.bold * this.k ** 0.6, c, calm: calm * clamp(this.k, 0.3, 1.2), cost: length / quick, a, taper, flat, upto, grain: max(1, this.k), s: (this.seed += 1.37) });
    return this;
  }
  line(x1, y1, x2, y2, o) {
    return this.stroke([[x1, y1], [x2, y2]], o);
  }
  curve(points, o = {}) {
    return this.stroke(smooth(points, o.closed), o);
  }
  arc(cx, cy, rx, ry, a0, a1, o = {}) {
    return this.stroke(arc(cx, cy, rx, ry, a0, a1, o.turn ?? 0), o);
  }
  /** A filled dot: an eye, a rivet. */
  dot(x, y, rx, ry = rx, c = INK) {
    const p = arc(x, y, rx, ry, 0, 2 * PI, 0, 14).map((q, i) => this.to([q[0] + 0.5 * noise(i * 0.9, this.seed), q[1] + 0.5 * noise(i * 0.9, this.seed + 4)]));
    this.grow(p);
    this.ops.push({ k: 3, poly: p, c, cost: 12 });
    return this;
  }
  /** Straight sides, each its own stroke, overshooting the corners a little as a quick hand does. */
  poly(points, o = {}) {
    const over = o.over ?? 2.5;
    points.forEach((p, i) => {
      if (o.open && i === points.length - 1) return;
      const q = points[(i + 1) % points.length];
      const l = hypot(q[0] - p[0], q[1] - p[1]) || 1;
      const [dx, dy] = [((q[0] - p[0]) / l) * over, ((q[1] - p[1]) / l) * over];
      this.stroke([[p[0] - dx, p[1] - dy], [q[0] + dx, q[1] + dy]], o);
    });
    return this;
  }
  /** Bare paper: hides what is behind. */
  solid(points) {
    const p = points.map((q) => this.to(q));
    this.grow(p);
    this.ops.push({ k: 1, poly: p, cost: 0 });
    return this;
  }
  /** Bare paper with an outline. */
  shape(points, o = {}) {
    this.solid(points);
    return o.round ? this.stroke([...points, points[0]], o) : this.poly(points, o);
  }
  blob(points, o = {}) {
    const p = smooth(points, true);
    this.solid(p);
    return this.stroke(p, o);
  }
  wash(points, ch = WASH_SHADE, v = 0.5) {
    this.ops.push({ k: 2, poly: points.map((q) => this.to(q)), ch, v, cost: 40 });
    return this;
  }
  /** Parallel lines inside a shape. */
  hatch(points, { turn = -0.9, gap = 9, w = 1.5, ragged = 0.12, quick = 3, ...o } = {}) {
    const [co, si] = [cos(turn), sin(turn)];
    const p = points.map(([x, y]) => [x * co + y * si, y * co - x * si]);
    const [lo, hi] = [min(...p.map((q) => q[1])), max(...p.map((q) => q[1]))];
    let row = 0;
    for (let y = lo + gap * 0.6; y < hi; y += gap * (0.8 + 0.4 * hash(this.seed + row))) {
      const cuts = [];
      p.forEach((a, i) => {
        const b = p[(i + 1) % p.length];
        if (a[1] <= y !== b[1] <= y) cuts.push(a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0]));
      });
      cuts.sort((a, b) => a - b);
      for (let i = 0; i + 1 < cuts.length; i += 2) {
        const l = cuts[i + 1] - cuts[i];
        if (l < 3) continue;
        const [x0, x1] = [cuts[i] + l * ragged * hash(this.seed + row * 3.1), cuts[i + 1] - l * ragged * hash(this.seed + row * 5.3)];
        const ends = row % 2 ? [x1, x0] : [x0, x1];
        this.stroke(ends.map((x) => [x * co - y * si, x * si + y * co]), { w, quick, ...o });
      }
      row++;
    }
    return this;
  }
}

/** The outline of one limb: two bones as one bent tube. Returns the points of its two sides. */
export function tube(points, widths) {
  const mid = smooth(points, false, 5);
  const left = [];
  const right = [];
  mid.forEach(([x, y], i) => {
    const [a, b] = [mid[max(0, i - 1)], mid[min(mid.length - 1, i + 1)]];
    const l = hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const f = (i / (mid.length - 1)) * (widths.length - 1);
    const j = min(widths.length - 2, floor(f));
    const w = lerp(widths[j], widths[j + 1], f - j) / 2;
    const [nx, ny] = [(-(b[1] - a[1]) / l) * w, ((b[0] - a[0]) / l) * w];
    left.push([x + nx, y + ny]);
    right.push([x - nx, y - ny]);
  });
  return [left, right];
}

/** Where the elbow or knee goes, for bones a and b between two points. side: which way it bends. */
export function bend([x1, y1], [x2, y2], a, b, side = 1) {
  const d = clamp(hypot(x2 - x1, y2 - y1), abs(a - b) + 0.01, a + b - 0.01);
  const u = atan2(y2 - y1, x2 - x1);
  const k = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1));
  return [x1 + a * cos(u + side * k), y1 + a * sin(u + side * k)];
}

/**
 * An elbow: out from the body while the hand hangs, under the hand once it is held out or up, and through a straight
 * arm in between. i: 0 for the arm on the left of the picture, 1 for the right.
 */
export function crook(a, b, length, i) {
  const out = i ? 1 : -1;
  const up = atan2(out * (b[0] - a[0]), b[1] - a[1]); // from straight down, outwards
  const k = up < -2.5 ? 1 : soft((up - 0.75) / 0.75);
  const [p, q] = [bend(a, b, length, length, -out), bend(a, b, length, length, out)];
  return [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
}

/* ---------- painting (needs canvases) ---------- */

/** The line as the hand drew it this time: x, y, sideways x, sideways y, width for each point. */
function wobbled(op, boil) {
  const { line, length, s, calm, w, taper, flat, grain } = op;
  const n = line.length / 2;
  const out = new Float32Array(n * 5);
  const ends = min(length * 0.4, 16) * taper;
  for (let i = 0; i < n; i++) {
    const [a, b] = [max(0, i - 1), min(n - 1, i + 1)];
    let nx = -(line[2 * b + 1] - line[2 * a + 1]);
    let ny = line[2 * b] - line[2 * a];
    const l = hypot(nx, ny) || 1;
    nx /= l;
    ny /= l;
    const d = (length * i) / (n - 1);
    const off = calm * (1.5 * noise(d / 70 / grain, s) + 0.5 * noise(d / 19 / grain, s + 3) + 0.62 * noise(d / 34 / grain, s + 7 + boil * 5));
    const tip = flat || !ends ? 1 : 0.35 + 0.65 * soft(min(d, length - d) / ends);
    out.set([line[2 * i] + nx * off, line[2 * i + 1] + ny * off, nx, ny, w * tip * (1 + 0.24 * noise(d / 46 / grain, s + 11) + 0.1 * noise(d / 13 / grain, s + 13 + boil))], i * 5);
  }
  return out;
}

const INKS = ["#f00", "#0f0", "#00f"];
const poly = (g, points) => {
  g.beginPath();
  for (const [x, y] of points) g.lineTo(x, y);
  g.closePath();
};

/**
 * Paints a record onto the two canvases (ink, wash). `k` is how much of it is drawn yet, `thin` turns world widths
 * into the right weight for the camera's distance, `keep` says the record stays the same, so its wobble can be kept.
 */
export function paint(ink, wash, pen, { k = 1, boil = 0, thin = 1, keep = false, pens = 0.06, a = 1 } = {}) {
  if (k <= 0 || a <= 0) return;
  const { ops } = pen;
  let total = 0;
  if (k < 1) for (const op of ops) total += op.cost;
  let before = 0;
  for (const op of ops) {
    let f = 1;
    if (k < 1) {
      f = clamp((k * (1 + pens) - before / total) / max(op.cost / total, pens));
      before += op.cost;
      if (f <= 0) continue;
    }
    if (op.k === 0) {
      f *= op.upto;
      const p = keep ? ((op.kept ??= [])[boil] ??= wobbled(op, boil)) : wobbled(op, boil);
      const n = p.length / 5;
      const last = f >= 1 ? n - 1 : (n - 1) * f;
      const m = floor(last);
      ink.fillStyle = INKS[op.c];
      ink.globalAlpha = op.a * a;
      ink.beginPath();
      for (let i = 0; i <= m; i++) ink.lineTo(p[5 * i] + (p[5 * i + 2] * p[5 * i + 4] * thin) / 2, p[5 * i + 1] + (p[5 * i + 3] * p[5 * i + 4] * thin) / 2);
      if (m < n - 1) {
        const r = last - m;
        ink.lineTo(lerp(p[5 * m], p[5 * m + 5], r), lerp(p[5 * m + 1], p[5 * m + 6], r));
      }
      for (let i = m; i >= 0; i--) ink.lineTo(p[5 * i] - (p[5 * i + 2] * p[5 * i + 4] * thin) / 2, p[5 * i + 1] - (p[5 * i + 3] * p[5 * i + 4] * thin) / 2);
      ink.closePath();
      ink.fill();
    } else if (op.k === 1) {
      for (const g of [ink, wash]) {
        g.globalAlpha = soft(f);
        g.fillStyle = "#000";
        poly(g, op.poly);
        g.fill();
      }
    } else if (op.k === 3) {
      ink.globalAlpha = soft(f);
      ink.fillStyle = INKS[op.c];
      poly(ink, op.poly);
      ink.fill();
    } else {
      const v = floor(255 * op.v * soft(f));
      wash.globalAlpha = 1;
      wash.globalCompositeOperation = "lighter";
      wash.fillStyle = `rgb(${op.ch === 0 ? v : 0},${op.ch === 1 ? v : 0},${op.ch === 2 ? v : 0})`;
      poly(wash, op.poly);
      wash.fill();
      wash.globalCompositeOperation = "source-over";
    }
  }
  ink.globalAlpha = 1;
  wash.globalAlpha = 1;
}

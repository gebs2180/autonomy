/**
 * Drawing. Everything on screen goes through these few functions, for two reasons: the film keeps one hand, and
 * whatever is drawn inside `solid()` is also written down, so overlap.mjs can test the very shapes the viewer sees.
 */
export const W = 1920;
export const H = 1080;

export const C = {
  ink: "#1A1446",
  night: "#130E38",
  paper: "#FFF4E0",
  shade: "#EBD9B8",
  tomato: "#FF5136",
  brick: "#D93A22",
  dark: "#8E1F16",
  gold: "#FFB81C",
  amber: "#E99A00",
  cobalt: "#3454F0",
  navy: "#2338B8",
  mint: "#2FCB9A",
  leaf: "#1BA67A",
  pink: "#FFB5C8",
  rose: "#F58CA8",
  sky: "#BFE6FF",
  haze: "#9AD2F5",
  brown: "#5B3420",
  zach: "#F0B48C",
  ruth: "#A9684A",
  silver: "#D9DCEB",
};

/** @type {CanvasRenderingContext2D} */
let ctx;
let solids = [];
let current = null;
let scene = "";
let depth = [0, 0];

export function begin(context) {
  ctx = context;
  solids = [];
  current = null;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}
export const recorded = () => solids;
export const context = () => ctx;

/** Things in different scenes can share the screen during a change of scene; they never share a world. */
export function world(name, fn) {
  const before = scene;
  scene = name;
  fn();
  scene = before;
}
/** Everything drawn in `fn` stands between two depths; 0 is the shed's front wall and more is nearer to us. */
export function deep(near, far, fn) {
  const before = depth;
  depth = [Math.min(near, far), Math.max(near, far)];
  fn();
  depth = before;
}
/** Everything drawn in `fn` is one solid thing. A solid inside a solid (a tool in a hand) is its own thing. */
export function solid(name, fn) {
  if (pictured) return void fn();
  const before = current;
  current = { name, scene, depth, shapes: [] };
  solids.push(current);
  fn();
  current = before;
}
/** A picture of a thing, such as the coat on a screen: nothing in it is solid. */
let pictured = false;
export function picture(fn) {
  pictured = true;
  paint(fn);
  pictured = false;
}
/** Drawn, but not solid: faces, shadows, light, paint. */
export function paint(fn) {
  const before = current;
  current = null;
  fn();
  current = before;
}
const note = (path, width) => current?.shapes.push({ path, width, matrix: ctx.getTransform() });

export function fill(path, color) {
  ctx.fillStyle = color;
  ctx.fill(path);
  note(path, 0);
}
export function stroke(path, color, width) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke(path);
  note(path, width);
}
export function at(x, y, how, fn) {
  const { s = 1, sx = s, sy = s, r = 0 } = how;
  ctx.save();
  ctx.translate(x, y);
  if (r) ctx.rotate(r);
  if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
  fn();
  ctx.restore();
}
export function clip(path, fn) {
  ctx.save();
  ctx.clip(path);
  fn();
  ctx.restore();
}
export function alpha(a, fn) {
  if (a <= 0.003) return;
  ctx.save();
  ctx.globalAlpha *= Math.min(1, a);
  fn();
  ctx.restore();
}
/** A camera: the world point (x, y) stands at (atX, atY) on screen, `zoom` times its size. */
export function camera({ x, y, zoom = 1, atX = W / 2, atY = H / 2 }, fn) {
  ctx.save();
  ctx.translate(atX, atY);
  ctx.scale(zoom, zoom);
  ctx.translate(-x, -y);
  fn();
  ctx.restore();
}
export function flood(color) {
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

// ---------- shapes ----------

export function poly(points, closed = true) {
  const p = new Path2D();
  points.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
  if (closed) p.closePath();
  return p;
}
export function disc(x, y, rx, ry = rx) {
  const p = new Path2D();
  p.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, 7);
  return p;
}
export function box(x, y, w, h, r = 0) {
  const p = new Path2D();
  p.roundRect(x, y, w, h, r);
  return p;
}
export const line = (...points) => poly(points, false);
export function curve(x1, y1, cx, cy, x2, y2) {
  const p = new Path2D();
  p.moveTo(x1, y1);
  p.quadraticCurveTo(cx, cy, x2, y2);
  return p;
}
export function arc(x, y, r, from, to) {
  const p = new Path2D();
  p.arc(x, y, Math.max(0, r), from, to);
  return p;
}
export function svg(d) {
  return new Path2D(d);
}

// ---------- type ----------

export const FONT = '"Gabarito Variable"';
export function text(words, x, y, size, color, { align = "left", weight = 800, r = 0, spacing = 0 } = {}) {
  ctx.save();
  ctx.translate(x, y);
  if (r) ctx.rotate(r);
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.letterSpacing = `${spacing}px`;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = color;
  ctx.fillText(words, 0, 0);
  ctx.restore();
}
export function widthOf(words, size, weight = 800, spacing = 0) {
  ctx.save();
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.letterSpacing = `${spacing}px`;
  const { width } = ctx.measureText(words);
  ctx.restore();
  return width;
}

// ---------- numbers ----------

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, k) => a + (b - a) * k;
export const ease = {
  linear: (k) => k,
  io: (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2),
  soft: (k) => k * k * (3 - 2 * k),
  in: (k) => k ** 3,
  out: (k) => 1 - (1 - k) ** 3,
  back: (k) => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2,
  spring: (k) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.exp(-6 * k) * Math.cos(11 * k) * (1 - k)),
};
/** How far `t` is from `a` to `b`, eased, 0 to 1. */
export const span = (t, a, b, how = ease.io) => how(clamp((t - a) / (b - a)));
/** 0, up to 1 at `a`..`b`, back down to 0 by `d`. */
export const between = (t, a, b, c, d) => Math.min(span(t, a, b), 1 - span(t, c, d));
/** Key frames: [[time, value, ease into it], ...]. */
export function keys(t, frames) {
  if (t <= frames[0][0]) return frames[0][1];
  for (let i = 1; i < frames.length; i++) {
    if (t < frames[i][0]) {
      const [t0, a] = frames[i - 1];
      const [t1, b, how = ease.io] = frames[i];
      return mix(a, b, how((t - t0) / (t1 - t0)));
    }
  }
  return frames.at(-1)[1];
}
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
export function tint(a, b, k) {
  const [p, q] = [channels(a), channels(b)];
  return `#${p.map((v, i) => Math.round(mix(v, q[i], clamp(k))).toString(16).padStart(2, "0")).join("")}`;
}

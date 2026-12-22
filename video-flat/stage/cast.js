/**
 * The people and the agents. Each is drawn with its feet at (0, 0). `turn` is the way it faces in degrees: 0 is
 * towards us, 90 to the right, 180 away. Faces slide round the body as it turns, so a flat shape can look behind it.
 */
import { arc, at, box, C, clamp, clip, curve, deep, disc, fill, line, mix, paint, poly, solid, stroke, svg, text } from "./draw.js";

const rad = Math.PI / 180;

/**
 * Where someone is on a path of [time, x, depth] points. Returns the place, the way they face and how far they have
 * walked, which drives the legs, so feet never slide.
 */
export function walk(t, points, { face = 0 } = {}) {
  const where = (s) => {
    if (s <= points[0][0]) return { x: points[0][1], z: points[0][2] ?? 0 };
    for (let i = 1; i < points.length; i++) {
      const [t1, x1, z1 = 0] = points[i];
      if (s < t1) {
        const [t0, x0, z0 = 0] = points[i - 1];
        // Slow down only where the path stops, so a corner is walked round and not halted at.
        const still = (p, q) => !p || !q || (p[1] === q[1] && (p[2] ?? 0) === (q[2] ?? 0));
        const k = (s - t0) / (t1 - t0);
        const stopA = still(points[i - 2], points[i - 1]);
        const stopB = still(points[i], points[i + 1]);
        const e = stopA && stopB ? k * k * (3 - 2 * k) : stopA ? k * k * (2 - k) : stopB ? k + k * k - k ** 3 : k;
        return { x: mix(x0, x1, e), z: mix(z0, z1, e) };
      }
    }
    const last = points.at(-1);
    return { x: last[1], z: last[2] ?? 0 };
  };
  const here = where(t);
  let dist = 0;
  let old = where(points[0][0]);
  const until = Math.min(t, points.at(-1)[0]);
  for (let s = points[0][0]; s < until; s += 1 / 60) {
    const p = where(Math.min(until, s + 1 / 60));
    dist += Math.hypot(p.x - old.x, (p.z - old.z) * 130);
    old = p;
  }
  const speedAt = (s) => {
    const [a, b] = [where(s - 0.02), where(s + 0.02)];
    return [(b.x - a.x) / 0.04, ((b.z - a.z) * 260) / 0.04];
  };
  const bias = typeof face === "function" ? face(t) : face;
  let fx = Math.sin(bias * rad) * 45;
  let fz = Math.cos(bias * rad) * 45;
  for (let i = -4; i <= 4; i++) {
    const [vx, vz] = speedAt(t + i * 0.035);
    fx += vx / 9;
    fz += vz / 9;
  }
  const [vx, vz] = speedAt(t);
  const speed = Math.hypot(vx, vz);
  return { ...here, dist, turn: Math.atan2(fx, fz) / rad, going: clamp(speed / 160), vx };
}

/** Blinks now and then; `seed` keeps a crowd from blinking together. */
const blink = (t, seed) => {
  const s = (t + seed * 1.37) % 3.7;
  return s < 0.13 ? Math.abs(s - 0.065) / 0.065 : 1;
};

/** Two legs that walk by distance. Feet stay put on the ground while the body goes over them. */
function legs({ dist, going, turn, hip, gap, foot = 30, color = C.ink, width = 15, stride = 74, lift = 22 }) {
  const side = Math.sin(turn * rad);
  const front = Math.abs(Math.cos(turn * rad));
  for (const k of [0, 1]) {
    const phase = (dist / (stride * 2) + k / 2) % 1;
    const stance = phase < 0.5;
    const swing = stance ? 0.5 - phase * 2 : -0.5 + (phase - 0.5) * 2;
    const up = stance ? 0 : Math.sin((phase - 0.5) * 2 * Math.PI) * lift * going;
    const base = (k ? 1 : -1) * gap * (0.35 + 0.65 * front);
    const x = base + side * swing * stride * going;
    const knee = side * 10 * going;
    stroke(curve(base * 0.8, -hip, (base + x) / 2 + knee, -hip / 2 - up, x, -7 - up), color, width);
    fill(svg(`M${x - foot * 0.42 + side * 6} ${-up - 1} v-9 q0 -9 10 -9 h${foot * 0.5} q12 0 12 14 v4 z`), color);
  }
}
const bobOf = (dist, going, stride = 74, high = 7) => Math.abs(Math.sin((dist / (stride * 2)) * 2 * Math.PI)) * high * going;

/** Runs `fn(x, squeeze)` for a feature `angle` degrees round from the middle of the face, if it faces us. */
function onFace(turn, angle, radius, fn) {
  const a = (turn + angle) * rad;
  if (Math.cos(a) > 0.12) fn(Math.sin(a) * radius, Math.min(1, Math.cos(a) + 0.18));
}
function eyes(turn, y, radius, size, t, seed, { gap = 24, look = 0, lid = 1, white = "#FFFFFF" } = {}) {
  const open = blink(t, seed) * lid;
  for (const s of [-1, 1]) {
    onFace(turn, s * gap, radius, (x, k) => {
      fill(disc(x, y, size * k, size * Math.max(0.12, open)), white);
      if (open > 0.3) fill(disc(x + (Math.sin(turn * rad) * 0.3 + look) * size * k, y, size * 0.52 * k, size * 0.56 * Math.min(1, open)), C.ink);
    });
  }
}
/** An arm from the shoulder to the hand, bent a little. */
function arm(x1, y1, x2, y2, color, width, bend = 14, hand = null) {
  const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2];
  const d = Math.hypot(x2 - x1, y2 - y1) || 1;
  stroke(curve(x1, y1, mx - ((y2 - y1) / d) * bend, my + ((x2 - x1) / d) * bend, x2, y2), color, width);
  fill(disc(x2, y2, width * 0.78), hand ?? color);
}
/** What is in a hand moves with it: `w.tool` for the right hand, `w.other` for the left. */
function held(w, side, hand) {
  const tool = side > 0 ? w.tool : w.other;
  if (tool) at(hand[0], hand[1], { r: tool.r ?? 0, s: tool.s ?? 1 }, () => deep(w.z + 0.05, w.z + 0.2, () => (tool.bare ? tool.draw() : solid(tool.name, tool.draw))));
}
/** Where a free hand swings. */
const swing = (dist, going, side) => Math.sin((dist / 148) * 2 * Math.PI + (side > 0 ? 0 : Math.PI)) * 20 * going;

/**
 * Common to every agent: legs, a body that bobs, a face and two arms. `left` and `right` are hand places relative
 * to the body's middle; a free hand swings.
 */
function agent(name, w, look) {
  const { hip, gap, body, shoulder, armWidth = 13, color, face, extra, legColor = C.ink } = look;
  const bob = bobOf(w.dist, w.going) + (w.hop ?? 0);
  solid(name, () => {
    legs({ dist: w.dist, going: w.going, turn: w.turn, hip: hip + bob * 0.6, gap, ...look.legs, color: w.legs ?? legColor });
    at(0, -hip - bob, { sx: 1 + (w.squash ?? 0), sy: 1 - (w.squash ?? 0), r: (w.lean ?? 0) + Math.sin(w.turn * rad) * 0.05 * w.going }, () => {
      const reach = (side) => {
        const hand = side < 0 ? w.left : w.right;
        const [sx, sy] = [side * shoulder[0], shoulder[1]];
        if (hand) {
          arm(sx, sy, hand[0], hand[1], look.armColor ?? color, armWidth, side * (w.bend ?? 14));
          held(w, side, hand);
        }
        else arm(sx, sy, sx + side * 14 + swing(w.dist, w.going, side) * Math.sin(w.turn * rad), sy + 46, look.armColor ?? color, armWidth, side * 8);
      };
      const away = Math.abs(((w.turn + 540) % 360) - 180) > 100;
      if (away) reach(-1), reach(1);
      body();
      paint(() => clip(look.mask, () => face(w.turn)));
      extra?.(w.turn);
      if (!away) reach(-1), reach(1);
    });
  });
}

/** The scout: a mint ball on long quick legs, with an explorer's hat. */
export function scout(t, w) {
  const mask = disc(0, -52, 58);
  agent("scout", w, {
    hip: 62, gap: 22, shoulder: [50, -44], color: C.leaf, mask, legs: { stride: 88, lift: 30, width: 13 },
    body: () => fill(mask, C.mint),
    face: (turn) => {
      fill(disc(-46, -38, 26, 66), C.leaf);
      eyes(turn, -58, 46, 17, t, 1, { gap: 26, look: w.look });
      onFace(turn, 0, 50, (x, k) => stroke(curve(x - 10 * k, -30, x, -20, x + 10 * k, -30), C.ink, 5));
    },
    extra: () => {
      fill(svg("M-66 -92 q66 -18 132 0 q4 10 -6 11 q-60 -12 -120 0 q-10 -1 -6 -11z"), C.paper);
      fill(svg("M-36 -96 q2 -40 36 -40 q34 0 36 40 q-36 -8 -72 0z"), C.paper);
      paint(() => stroke(curve(-36, -99, 0, -108, 36, -99), C.tomato, 8));
    },
  });
}

/** The critic: a tall slab of ink with round paper glasses. Slow, and hard to impress. */
export function critic(t, w) {
  const mask = box(-48, -160, 96, 164, [46, 46, 14, 14]);
  agent("critic", w, {
    hip: 40, gap: 22, shoulder: [44, -76], color: C.ink, armColor: C.ink, mask, legs: { stride: 52, lift: 12, foot: 34 },
    body: () => fill(mask, C.ink),
    face: (turn) => {
      fill(box(-60, -170, 26, 190), C.night);
      for (const s of [-1, 1]) {
        onFace(turn, s * 25, 46, (x, k) => {
          fill(disc(x, -108, 24 * k, 24), C.paper);
          const lid = blink(t, 2) * (w.lid ?? 0.72);
          clip(box(x - 30, -108 - 24 + 48 * (1 - lid), 60, 60), () => fill(disc(x + (w.look ?? 0) * 8, -105 + (w.lookY ?? 0) * 8, 9 * k, 10), C.ink));
        });
      }
      onFace(turn, 0, 46, (x, k) => stroke(line([x - 7 * k, -110], [x + 7 * k, -110]), C.paper, 6));
      onFace(turn, 0, 46, (x, k) => stroke(line([x - 13 * k, -68], [x + 13 * k, -66 + (w.frown ?? 0) * 3]), C.paper, 5));
    },
    extra: (turn) =>
      onFace(turn, 0, 46, (x, k) => {
        fill(poly([[x, -42], [x - 24 * k, -54], [x - 24 * k, -30]]), C.tomato);
        fill(poly([[x, -42], [x + 24 * k, -54], [x + 24 * k, -30]]), C.tomato);
      }),
  });
}

/** A builder: a square loaf in a hard hat, always a little too keen. */
export function builder(t, w, name = "builder", hat = C.tomato) {
  const mask = box(-54, -98, 108, 102, 24);
  agent(name, w, {
    hip: 40, gap: 26, shoulder: [52, -46], color: C.amber, mask, legs: { stride: 64, lift: 20, foot: 34 },
    body: () => fill(mask, C.gold),
    face: (turn) => {
      fill(box(-60, -110, 28, 130), C.amber);
      eyes(turn, -52, 48, 13, t, name.length + (hat === C.tomato ? 0 : 2), { gap: 24, look: w.look });
      onFace(turn, 0, 48, (x, k) => fill(svg(`M${x - 15 * k} -30 h${30 * k} q-2 17 ${-15 * k} 17 q${-13 * k} 0 ${-15 * k} -17z`), C.ink));
    },
    extra: (turn) => {
      fill(svg("M-50 -90 q0 -48 50 -48 q50 0 50 48z"), hat);
      fill(box(-64 + Math.sin(turn * rad) * 10, -96, 128, 14, 7), hat);
      paint(() => fill(box(-9 + Math.sin(turn * rad) * 24, -139, 18, 44, 6), C.paper));
    },
  });
}

/** The checker: a pink dome in a watchman's cap. */
export function checker(t, w) {
  const mask = svg("M-52 4 v-58 q0 -54 52 -54 q52 0 52 54 v58 q0 6 -8 6 h-88 q-8 0 -8 -6z");
  agent("checker", w, {
    hip: 34, gap: 24, shoulder: [48, -44], color: C.rose, mask, legs: { stride: 56, lift: 14, foot: 32 },
    body: () => fill(mask, C.pink),
    face: (turn) => {
      fill(box(-60, -110, 28, 130), C.rose);
      eyes(turn, -52, 46, 13, t, 5, { gap: 24, look: w.look });
      onFace(turn, 0, 46, (x, k) => stroke(line([x - 9 * k, -24], [x + 9 * k, -24]), C.ink, 5));
    },
    extra: (turn) => {
      fill(svg("M-44 -84 q-4 -46 44 -46 q48 0 44 46z"), C.cobalt);
      onFace(turn, 0, 46, (x, k) => {
        fill(box(x - 38 * k, -92, 76 * k, 14, 7), C.navy);
        paint(() => fill(disc(x, -108, 9 * k, 9), C.gold));
      });
    },
  });
}

/** The ops agent: a six-sided nut with a tool belt. Calm. */
export function ops(t, w) {
  const six = Array.from({ length: 6 }, (_, i) => [Math.sin((i * Math.PI) / 3) * 64, -58 - Math.cos((i * Math.PI) / 3) * 64]);
  const mask = poly(six);
  agent("ops", w, {
    hip: 42, gap: 24, shoulder: [52, -50], color: C.shade, mask, legs: { stride: 70, lift: 20, foot: 34 },
    body: () => {
      fill(mask, C.paper);
      stroke(mask, C.paper, 10);
    },
    face: (turn) => {
      fill(box(-74, -130, 32, 150), C.shade);
      eyes(turn, -68, 48, 14, t, 7, { gap: 24, look: w.look, lid: w.lid ?? 1, white: C.ink });
      if ((w.lid ?? 1) > 0.5) for (const s of [-1, 1]) onFace(turn, s * 24, 48, (x, k) => fill(disc(x + 4 + (w.look ?? 0) * 6, -73, 4.5 * k, 4.5), "#FFFFFF"));
      onFace(turn, 0, 48, (x, k) => stroke(curve(x - 11 * k, -46, x, -38, x + 11 * k, -46), C.ink, 5));
      fill(box(-70, -26, 140, 18), C.tomato);
      onFace(turn, 0, 52, (x, k) => fill(box(x - 10 * k, -28, 20 * k, 22, 4), C.gold));
    },
  });
}

/** Common to the two people. */
function person(name, t, w, look) {
  const { skin, shirt, hip = 104, seed } = look;
  const bob = bobOf(w.dist, w.going, 96, 6);
  solid(name, () => {
    legs({ dist: w.dist, going: w.going, turn: w.turn, hip, gap: 22, foot: 40, width: 24, stride: 96, lift: 20, color: w.legs ?? C.ink });
    at(0, -hip - bob, { r: w.lean ?? 0 }, () => {
      const away = Math.abs(((w.turn + 540) % 360) - 180) > 100;
      const reach = (side) => {
        const hand = side < 0 ? w.left : w.right;
        const [sx, sy] = [side * 40, -96];
        if (hand) {
          arm(sx, sy, hand[0], hand[1], shirt, 24, side * (w.bend ?? 20), skin);
          held(w, side, hand);
        }
        else arm(sx, sy, sx + side * 16 + swing(w.dist, w.going, side) * Math.sin(w.turn * rad) * 1.4, -14, shirt, 24, side * 10, skin);
      };
      if (away || w.behind) reach(-1);
      if (away) reach(1);
      look.body(w.turn);
      fill(box(-13, -132, 26, 26), skin);
      at(0, -168, { r: w.nod ?? 0 }, () => look.head(w.turn, t, seed));
      if (!away && !w.behind) reach(-1);
      if (!away) reach(1);
    });
  });
}

/** Zach: brown hair, short beard, cobalt apron. The only one with the punch. */
export function zach(t, w) {
  person("Zach", t, w, {
    skin: C.zach, shirt: C.paper, seed: 3,
    body: (turn) => {
      fill(svg("M-46 -84 q0 -32 32 -32 h28 q32 0 32 32 v92 q0 6 -6 6 h-80 q-6 0 -6 -6z"), C.paper);
      const x = Math.sin(turn * rad) * 16;
      if (Math.cos(turn * rad) > -0.2) {
        fill(svg(`M${-26 + x} -88 h52 l12 34 v84 q0 8 -8 8 h-60 q-8 0 -8 -8 v-84z`), C.cobalt);
        paint(() => {
          fill(box(-20 + x, -22, 40, 28, 5), C.navy);
          stroke(line([-24 + x, -88], [-20 + x * 0.4, -114]), C.cobalt, 7);
          stroke(line([24 + x, -88], [20 + x * 0.4, -114]), C.cobalt, 7);
        });
      } else fill(box(-46, -36, 92, 12), C.cobalt);
    },
    head: (turn, time, seed) => {
      const head = box(-42, -48, 84, 92, 40);
      fill(box(-42, -48, 84, 60, 20), C.zach);
      fill(head, C.zach);
      const away = Math.cos(turn * rad);
      paint(() =>
        clip(head, () => {
          onFace(turn, 0, 20, (x, k) => fill(svg(`M${x - 46 * k} 8 q${46 * k} 26 ${92 * k} 0 v50 h${-92 * k}z`), C.brown));
          onFace(turn, 0, 36, (x, k) => fill(disc(x, 19, 13 * k, 5.5), C.paper));
          eyes(turn, -6, 36, 6.5, time, seed, { gap: 26, look: 0, white: C.ink });
          onFace(turn, 4, 42, (x) => stroke(curve(x, -4, x + 7, 6, x - 1, 7), "#D98F64", 5));
          for (const s of [-1, 1]) onFace(turn, s * 26, 36, (x, k) => stroke(line([x - 8 * k, -20 - (w.brow ?? 0) * 5], [x + 8 * k, -20 - (w.brow ?? 0) * 5]), C.brown, 5));
          if (away < -0.1) fill(box(-50, -60, 100, 84), C.brown);
        }),
      );
      const lean = Math.sin(turn * rad) * 8;
      fill(svg(`M-46 -14 q-8 -52 ${40 - lean} -54 q56 -6 ${52 + lean} 50 q-10 -4 -14 -18 q-34 10 -62 -4 q-10 10 -16 26z`), C.brown);
    },
  });
}

/** Ruth: a silver bun, a tape measure and a cobalt dress. Her business is invented. */
export function ruth(t, w) {
  person("Ruth", t, w, {
    skin: C.ruth, shirt: C.cobalt, seed: 9, hip: 92,
    body: (turn) => {
      fill(svg("M-42 -84 q0 -32 32 -32 h20 q32 0 32 32 l22 118 q2 12 -10 12 h-108 q-12 0 -10 -12z"), C.cobalt);
      const x = Math.sin(turn * rad) * 10;
      paint(() => {
        stroke(svg(`M${-24 + x} -116 q-6 30 -4 88`), C.paper, 11);
        stroke(svg(`M${24 + x} -116 q6 30 4 62`), C.paper, 11);
        for (let i = 0; i < 6; i++) stroke(line([-31 + x + i * 0.3, -96 + i * 12], [-26 + x + i * 0.3, -96 + i * 12]), C.tomato, 3);
      });
    },
    head: (turn, time, seed) => {
      const lean = Math.sin(turn * rad) * 10;
      fill(disc(-lean * 1.2, -62, 25), C.silver);
      const head = box(-41, -46, 82, 90, 40);
      fill(head, C.ruth);
      paint(() =>
        clip(head, () => {
          eyes(turn, -4, 36, 6.5, time, seed, { gap: 26, white: C.ink });
          onFace(turn, 4, 42, (x) => stroke(curve(x, -2, x + 7, 8, x - 1, 9), "#85492F", 5));
          onFace(turn, 0, 38, (x, k) => stroke(curve(x - 12 * k, 22, x, 22 + (w.smile ?? 1) * 9, x + 12 * k, 22), C.ink, 5));
          for (const s of [-1, 1]) onFace(turn, s * 26, 36, (x, k) => stroke(disc(x, -4, 16 * k, 15), C.gold, 4));
        }),
      );
      fill(svg(`M-45 -8 q-6 -50 45 -50 q51 0 45 50 q-12 -8 -16 -22 q-30 4 ${-30 - lean} -6 q-22 8 -44 28z`), C.silver);
    },
  });
}

/** A word on a small plate. */
export function plate(words, x, y, { size = 30, color = C.paper, back = C.ink, r = 0, width, pad = 18 } = {}) {
  at(x, y, { r }, () => {
    const w = width ?? words.length * size * 0.56 + pad * 2;
    fill(box(-w / 2, -size * 0.85, w, size * 1.5, size * 0.4), back);
    paint(() => text(words, 0, size * 0.27, size, color, { align: "center", weight: 700 }));
  });
}
export { arc, rad };

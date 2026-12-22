/** Everything that grows, falls or drifts: hills, trees, grass, earth, clouds, rain, smoke, stars. */
import { bake, bayer, C, GLOW, H, rand, W } from "./px.mjs";

/** Where walkers' feet go: the back of the path. Lanes nearer the viewer are a few pixels lower. */
export const FLOOR = 173;
/** The first row of the strip of earth that carries the words. */
export const EARTH = 184;

/** A clump of leaves: small shaded balls, the back and lower ones first. `ramp` is dark to light. */
export function leaves(grid, cx, cy, rx, ry, ramp, seed = 1, size = 5) {
  const balls = [];
  const n = Math.round((rx * ry) / (size * 2.1));
  for (let i = 0; i < n; i++) {
    const a = rand(i, 1, seed) * Math.PI * 2;
    const d = Math.sqrt(rand(i, 2, seed));
    balls.push([cx + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry, size * (0.7 + 0.6 * rand(i, 3, seed))]);
  }
  balls.sort((a, b) => b[1] - a[1]);
  for (const [x, y, r] of balls) {
    const high = 0.5 - (y - cy) / (2.4 * ry) - (x - cx) / (5 * rx);
    for (let j = -Math.ceil(r); j <= r; j++)
      for (let i = -Math.ceil(r); i <= r; i++) {
        const d = i * i + j * j;
        if (d > r * r + 0.5) continue;
        if (d > (r - 1) * (r - 1) && rand(x + i, y + j, seed) < 0.3) continue; // ragged edge
        const lit = high * 0.75 + 0.42 - (i * 0.45 + j * 0.8) / (r * 2.6);
        const at = Math.floor(lit * ramp.length + bayer(Math.round(x + i), Math.round(y + j)) * 0.7 - 0.35);
        grid.set(x + i, y + j, ramp[Math.max(0, Math.min(ramp.length - 1, at))]);
      }
  }
}

export function trunk(grid, x, y0, y1, w) {
  for (let y = y0; y <= y1; y++) {
    const flare = y > y1 - 5 ? (y - y1 + 5) >> 1 : 0;
    for (let i = -flare; i < w + flare; i++) grid.set(x + i, y, i < w * 0.35 ? C.w3 : i < w * 0.7 ? C.w2 : C.w1);
    if (rand(x, y) < 0.35) grid.set(x + Math.floor(rand(y, x) * w), y, C.w1);
  }
}

const ridge = (x, seed, tall) => Math.sin(x * 0.013 + seed) * tall + Math.sin(x * 0.031 + seed * 2.3) * tall * 0.45 + Math.sin(x * 0.071 + seed * 5.1) * tall * 0.16;

/** Three bands of land behind the yard, each a wide picture that moves a share of the camera's speed. */
export const LAND = [
  { share: 0.1, make: () => bake(620, 110, (g) => {
    for (let x = 0; x < 620; x++) {
      const top = Math.round(46 - ridge(x, 1.2, 13));
      for (let y = top; y < 110; y++) g.set(x, y, y < top + 1 ? C.n5 : y - top < 8 + bayer(x, y) * 9 ? C.n4 : C.n4);
    }
  }), y: 74 },
  { share: 0.24, make: () => bake(820, 100, (g) => {
    for (let x = 0; x < 820; x++) {
      const top = Math.round(38 - ridge(x, 4.1, 10));
      for (let y = top; y < 100; y++) g.set(x, y, y - top < 2 + bayer(x, y) * 4 ? C.t2 : y - top < 18 + bayer(x, y) * 14 ? C.n3 : C.t1);
    }
    for (let i = 0; i < 95; i++) {
      const x = rand(i, 5) * 820;
      const y = 40 - ridge(x, 4.1, 10) + 3 + rand(i, 6) * 22;
      leaves(g, x, y, 5, 4, [C.t0, C.t1, C.t1, C.t2], i, 3);
    }
    // Rows of a field.
    for (let i = 0; i < 9; i++) for (let x = 330; x < 440; x++) if (rand(x, i) < 0.8) g.set(x, 62 + i * 4 - Math.round(ridge(x, 4.1, 10) * 0.6), C.t2);
  }), y: 88 },
  { share: 0.5, make: () => bake(1200, 90, (g) => {
    for (let x = 0; x < 1200; x++) for (let y = 66; y < 90; y++) g.set(x, y, C.g1);
    for (let i = 0; i < 120; i++) {
      const x = (i / 120) * 1200 + rand(i, 7) * 10;
      const r = 8 + rand(i, 8) * 13;
      leaves(g, x, 66 - r * 0.55, r * 0.9, r, [C.g0, C.g0, C.g1, C.g2], i + 50, 5);
    }
  }), y: 86 },
];

/** Grass, a trodden path and the earth beneath, for a stretch of the world. `path(x)` says how worn the path is. */
export function ground(grid, x0, x1, path = () => 1) {
  for (let x = x0; x < x1; x++) {
    const worn = path(x);
    for (let y = FLOOR - 6; y < EARTH; y++) {
      const deep = y - (FLOOR - 6);
      let c = deep < 2 ? C.g3 : deep < 5 + bayer(x, y) * 3 ? C.g3 : C.g2;
      if (rand(x, y, 3) < 0.13) c = deep < 5 ? C.g4 : C.g3;
      const edge = Math.abs(y - (FLOOR + 2.5)) + rand(x >> 1, y, 9) * 2.6;
      if (edge < 5 * worn) c = rand(x, y, 4) < 0.09 ? C.w5 : rand(x, y, 5) < 0.1 ? C.w3 : edge < 3.6 * worn ? C.w4 : C.w3;
      grid.set(x, y, c);
    }
    // Blades along both edges of the green.
    const back = Math.floor(rand(x, 1, 6) * 4);
    for (let j = 0; j < back; j++) grid.set(x, FLOOR - 7 - j, j === back - 1 ? C.g4 : C.g3);
    const lip = Math.floor(rand(x, 2, 6) * 3.4);
    for (let y = EARTH; y < H; y++) {
      const deep = y - EARTH;
      let c = deep < lip ? C.g1 : deep < 3 + lip ? C.w1 : C.w0;
      if (deep > 5 && rand(x >> 1, y >> 1, 11) < 0.012) c = C.w1;
      grid.set(x, y, c);
    }
  }
}

/** Stones and roots in the strip of earth, kept to its edges so that the words stay clear. */
export function flower(grid, x, y, c, tall = 5) {
  grid.vline(x, y - tall, y, C.g3);
  grid.set(x + 1, y - 2, C.g4);
  grid.set(x, y - tall - 1, C.y3);
  for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) grid.set(x + i, y - tall - 1 + j, c);
}

export function tuft(grid, x, y, seed = 0) {
  for (let i = -3; i <= 3; i++) {
    const tall = 3 + Math.floor(rand(x + i, seed) * 4) - Math.abs(i);
    for (let j = 0; j < tall; j++) grid.set(x + i + (j > 2 ? Math.sign(i) : 0), y - j, j > 2 ? C.g4 : C.g3);
  }
}

const CLOUDS = [0, 1, 2, 3].map((seed) => bake(90, 34, (g) => {
  for (let i = 0; i < 13; i++) {
    const x = 14 + rand(i, seed, 21) * 62;
    const r = 4 + rand(i, seed, 22) * 8 * (1 - Math.abs(x - 45) / 60);
    g.disc(x, 25 - r * 0.7, r, 1);
  }
  g.rect(12, 24, 66, 3, 1);
  for (let y = 33; y >= 0; y--)
    for (let x = 0; x < 90; x++) {
      if (!g.px[y * 90 + x]) continue;
      let up = 0;
      while (up < 9 && y - up - 1 >= 0 && g.px[(y - up - 1) * 90 + x]) up++;
      g.px[y * 90 + x] = up < 2 + bayer(x, y) * 2 ? C.s5 : up < 6 + bayer(x, y) * 3 ? C.s4 : C.s3;
    }
}));

/** Clouds drift slowly; `cover` 0 to 1 is how many there are, `dark` draws them in grey. */
export function clouds(grid, t, cam, cover, dark) {
  const n = Math.round(cover * 11);
  for (let i = 0; i < n; i++) {
    const speed = 1.5 + rand(i, 31) * 2.5;
    const x = ((rand(i, 32) * 560 + t * speed - cam * 0.06) % 560 + 560) % 560 - 100;
    const y = 2 + rand(i, 33) * 52;
    const from = CLOUDS[i % 4];
    for (let j = 0; j < from.h; j++)
      for (let k = 0; k < from.w; k++) {
        const c = from.px[j * from.w + k];
        if (c) grid.set(grid.ox + Math.round(x) + k, y + j, dark ? (c === C.s5 ? C.s2 : c === C.s4 ? C.s1 : C.s0) : c);
      }
  }
}

export function stars(grid, t, share) {
  for (let i = 0; i < 70; i++) {
    if (rand(i, 41) > share) continue;
    const x = Math.floor(rand(i, 42) * W);
    const y = Math.floor(rand(i, 43) * 95);
    const bright = Math.sin(t * (0.6 + rand(i, 44) * 1.6) + i) > 0.55;
    grid.set(grid.ox + x, y, (bright ? C.s5 : rand(i, 45) < 0.4 ? C.n5 : C.n4) + GLOW);
  }
}

/** Rain over the whole picture, `power` 0 to 1, with splashes on the path; `dry` are boxes of the world it stays out of. */
export function rain(grid, t, power, dry, slant = 0.35) {
  const n = Math.round(power * 190);
  for (let i = 0; i < n; i++) {
    const speed = 230 + rand(i, 51) * 90;
    const span = EARTH + 30;
    const run = t * speed + rand(i, 52) * span * 7;
    const turn = Math.floor(run / span);
    const y = (run % span) - 20;
    const x = Math.floor(grid.ox * 0.0) + rand(i, turn, 53) * (W + 80) - 20 - (y * slant);
    const land = FLOOR - 4 + rand(i, turn, 54) * 13;
    const wx = grid.ox + Math.round(x);
    const roof = (px, py) => dry.some(([x0, y0, x1, y1]) => px >= x0 && px < x1 && py >= y0 && py < y1);
    if (y < land) {
      for (let j = 0; j < 5; j++) if (!roof(wx - Math.round(j * slant), y + j)) grid.set(wx - Math.round(j * slant), y + j, j > 2 ? C.n6 : C.n5);
    } else if (y < land + 12 && !roof(wx, land)) {
      const w = y < land + 6 ? 1 : 2;
      grid.set(wx - w, land - (w === 1 ? 1 : 2), C.n6);
      grid.set(wx + w, land - (w === 1 ? 1 : 2), C.n6);
      if (w === 1) grid.set(wx, land, C.n5);
    }
  }
}

/** Puffs of smoke from a stove pipe. */
export function smoke(grid, x, y, t, wind = 6) {
  for (let i = 0; i < 7; i++) {
    const age = (t * 0.33 + i / 7) % 1;
    const px = x + age * age * wind * 5 + Math.sin(age * 7 + i) * 1.5;
    const r = 1 + age * 4;
    for (let j = -Math.ceil(r); j <= r; j++)
      for (let k = -Math.ceil(r); k <= r; k++)
        if (k * k + j * j <= r * r && bayer(Math.round(px + k), Math.round(y - age * 34 + j)) > age * 1.05) grid.set(px + k, y - age * 34 + j, age < 0.4 ? C.s5 : C.s4);
  }
}

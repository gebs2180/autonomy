/**
 * Stills for the slow look at every door and every hand-over: twelve a second, from just before to just after, each
 * cut close around the door or the hand. Writes out/close-1.png and on, and lists what is on each.
 */
import { PLACE } from "./buildings.mjs";
import { FPS, frame, shotAt, theFilm } from "./frame.mjs";
import { Grid, H, savePng, W } from "./px.mjs";
import { Stage } from "./stage.mjs";

const [CW, CH, COLS, ROWS] = [112, 84, 10, 9];
const it = await theFilm();
const frames = Math.floor(it.length * FPS);
const DOORS = { "shop door": PLACE.shopRight, "left door": PLACE.shedLeft, "right door": PLACE.shedRight, "green gate": PLACE.gateOut };
/** Where a solid is, drawn alone with the camera at `cam`: its first and last columns, and how many pixels. */
const alone = new Grid(W, H);
const extent = (solid, cam) => {
  alone.ox = Math.round(cam);
  alone.touched = [];
  solid.draw(alone);
  const xs = alone.touched.map((p) => p % W);
  return xs.length ? [Math.min(...xs) + alone.ox, Math.max(...xs) + alone.ox, new Set(alone.touched).size] : null;
};

// Every moment a door swings, and every moment something is taken, given or put down.
const moments = [];
let before = null;
for (let n = 0; n < frames; n++) {
  const [shot, stage] = [shotAt(it, n / FPS), new Stage()];
  shot.build(stage, n / FPS);
  const now = { shot, stage };
  const solids = new Map(now.stage.solids.map((solid) => [solid.id, solid]));
  const same = before?.shot === now.shot;
  for (const id of Object.keys(DOORS)) {
    if (!solids.has(id)) continue;
    // A door swings while its shape differs from the frame before. Opening and shutting again count as one moment.
    const shape = `${extent(solids.get(id), DOORS[id] - W / 2)}`;
    solids.set(`${id} shape`, shape);
    if (!same || before.solids.get(`${id} shape`) === shape) continue;
    const last = moments.findLast((m) => m.id === id);
    if (last && n - last.till < 100 && shotAt(it, last.from / FPS) === shot) last.till = n;
    else moments.push({ id, from: n - 1, till: n });
  }
  if (same) {
    const held = (map) => [...map.keys()].filter((id) => id.includes(" held by "));
    for (const id of held(solids)) if (!before.solids.has(id)) moments.push({ id: `${id}: starts`, look: id, from: n, till: n });
    for (const id of held(before.solids)) if (!solids.has(id)) moments.push({ id: `${id}: ends`, look: id, from: n - 1, till: n - 1 });
  }
  before = { shot: now.shot, solids };
}

const tiles = [];
for (const m of moments) {
  const [a, b] = [Math.max(0, m.from - 9), Math.min(frames - 1, m.till + 9)];
  const mid = frame(it, m.from / FPS);
  const at = DOORS[m.id] ? null : extent(mid.stage.solids.find((s) => s.id === m.look), mid.cam);
  const world = DOORS[m.id] ?? (at ? (at[0] + at[1]) / 2 : mid.cam + W / 2);
  m.first = tiles.length;
  for (let f = a; f <= b; f += 2.5) {
    const n = Math.round(f);
    const now = frame(it, n / FPS);
    const inView = world > now.cam - 8 && world < now.cam + W + 8;
    if (now.shot === mid.shot && inView) tiles.push({ n, x: Math.round(Math.max(0, Math.min(W - CW, world - now.cam - CW / 2))), pixels: now.pixels });
  }
  m.count = tiles.length - m.first;
}
const per = COLS * ROWS;
for (let s = 0; s * per < tiles.length; s++) {
  const some = tiles.slice(s * per, (s + 1) * per);
  const w = COLS * (CW + 2);
  const sheet = new Uint8Array(w * Math.ceil(some.length / COLS) * (CH + 2));
  some.forEach(({ x, pixels }, i) => {
    for (let y = 0; y < CH; y++) {
      const to = (Math.floor(i / COLS) * (CH + 2) + y) * w + (i % COLS) * (CW + 2);
      sheet.set(pixels.subarray((y + 100) * W + x, (y + 100) * W + x + CW), to);
    }
  });
  savePng(`out/close-${s + 1}.png`, sheet, w, sheet.length / w, 1);
}
for (const m of moments) if (m.count) console.log(`sheet ${Math.floor(m.first / per) + 1}, tile ${(m.first % per) + 1}, ${m.count} stills: ${m.id} ${(m.from / FPS).toFixed(2)}-${(m.till / FPS).toFixed(2)}`);
console.log(`${tiles.length} stills, 12 a second`);

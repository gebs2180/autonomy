/**
 * Looks for anything passing through anything else, in every frame of the film.
 *
 * Every person, prop, door and wall is put on the stage by name with the depth it takes up. For each frame each one is
 * drawn alone and the pixels it covers are noted. Two things clash when they share a pixel and their depths meet, or
 * when they share pixels and one that was behind the other in the last frame is now in front of it. Anything that
 * moves more than STEP pixels in one frame is also tried at the places in between, so nothing can leap over a wall. What is meant to touch is listed by name in MEANT.
 */
import { writeFileSync } from "node:fs";
import { isMainThread, parentPort, Worker, workerData } from "node:worker_threads";
import { FPS, shotAt, theFilm } from "./frame.mjs";
import { Grid, H, W } from "./px.mjs";
import { Stage } from "./stage.mjs";

const WORKERS = 4;
/** Pixels between two tries on the way from one frame to the next. The thinnest wall is 5 wide. */
const STEP = 3;
/** The overlaps that are meant: a hand and the thing in it, and a thing and what it stands in or hangs from. */
const MEANT = [
  ["a hand and what it holds", (a, b) => a.endsWith(` held by ${b}`) || a.endsWith(` in ${b}'s hand`) || (a.includes("held by builders") && /builder$/.test(b))],
  ["two things in the same hands", (a, b) => / held by (\w+)$/.exec(a)?.[1] !== undefined && / held by (\w+)$/.exec(a)[1] === / held by (\w+)$/.exec(b)?.[1]],
  ["a card going from one hand to another", (a, b, count) => count <= 40 && [["weak card held by critic", "Zach"], ["weak card held by Zach", "critic"]].some(([x, y]) => a === x && b === y)],
  ["a door's hinge on its post", (a, b, count) => count <= 2 && [["shop door", "shop wall over the door"], ["left door", "shed left wall"], ["right door", "shed right wall"]].some(([x, y]) => a === x && b === y)],
  ["a hand resting on the shut gate", (a, b, count) => count <= 4 && a === "Zach" && b === "green gate"],
];
const meant = (a, b, count) => MEANT.find(([, test]) => test(a, b, count) || test(b, a, count))?.[0];

function look(it, n, before) {
  const t = n / FPS;
  const shot = shotAt(it, t);
  const stage = new Stage();
  shot.build(stage, t);
  const cam = Math.round(shot.cam?.(t) ?? 0);
  const covers = Array.from({ length: W * H }, () => null);
  const parts = stage.solids.map((solid) => {
    const g = new Grid(W, H);
    g.ox = cam;
    g.oy = -Math.round(shot.lift?.(t) ?? 0);
    g.touched = [];
    solid.draw(g);
    return { ...solid, pixels: new Set(g.touched) };
  });
  const shared = new Map();
  parts.forEach((part, i) => {
    for (const p of part.pixels) {
      for (const j of covers[p] ?? []) {
        if (!part.moves && !parts[j].moves) continue;
        shared.set(j * 1000 + i, (shared.get(j * 1000 + i) ?? 0) + 1);
      }
      (covers[p] ??= []).push(i);
    }
  });
  const clashes = [];
  const allowed = [];
  const behind = new Map();
  for (const [key, count] of shared) {
    const [a, b] = [parts[Math.floor(key / 1000)], parts[key % 1000]];
    if (a.id === b.id) continue;
    const pair = [a.id, b.id].sort().join(" + ");
    const meets = a.z[0] < b.z[1] - 1e-9 && b.z[0] < a.z[1] - 1e-9;
    if (meets) (meant(a.id, b.id, count) ? allowed : clashes).push([pair, count]);
    else {
      const order = (a.z[1] <= b.z[0] ? a.id : b.id) === pair.split(" + ")[0];
      behind.set(pair, order);
      if (before?.shot === shot && before.behind.has(pair) && before.behind.get(pair) !== order && !meant(a.id, b.id, count)) clashes.push([`${pair} (changed places)`, count]);
    }
  }
  // The middle of everything that moves, and what it would have met on the way from where it was.
  const places = new Map();
  parts.forEach((part, i) => {
    if (!part.moves || !part.pixels.size) return;
    let [x, y] = [0, 0];
    for (const p of part.pixels) [x, y] = [x + (p % W), y + Math.floor(p / W)];
    [x, y] = [x / part.pixels.size + cam, y / part.pixels.size];
    places.set(part.id, [x, y]);
    const was = before?.shot === shot && before.places.get(part.id);
    if (!was) return;
    const [dx, dy] = [was[0] - x, was[1] - y];
    const tries = Math.ceil(Math.hypot(dx, dy) / STEP);
    const hits = new Map();
    for (let n = 1; n < tries; n++) {
      const [sx, sy] = [Math.round((dx * n) / tries), Math.round((dy * n) / tries)];
      const met = new Map();
      for (const p of part.pixels) {
        const [px, py] = [(p % W) + sx, Math.floor(p / W) + sy];
        if (px < 0 || px >= W || py < 0 || py >= H) continue;
        for (const j of covers[py * W + px] ?? []) if (j !== i) met.set(j, (met.get(j) ?? 0) + 1);
      }
      for (const [j, count] of met) {
        const other = parts[j];
        const meets = part.z[0] < other.z[1] - 1e-9 && other.z[0] < part.z[1] - 1e-9;
        const pair = `${part.id} + ${other.id} (on the way)`;
        if (meets && other.id !== part.id && !meant(part.id, other.id, count)) hits.set(pair, Math.max(count, hits.get(pair) ?? 0));
      }
    }
    clashes.push(...hits);
  });
  return { shot, behind, places, clashes, allowed, pairs: shared.size };
}

if (isMainThread) {
  const it = await theFilm();
  const frames = Math.ceil(it.length * FPS);
  const only = process.argv[2]?.split("-").map(Number) ?? [0, it.length];
  const [first, end] = [Math.floor(only[0] * FPS), Math.min(frames, Math.ceil(only[1] * FPS))];
  const size = Math.ceil((end - first) / WORKERS);
  const runs = await Promise.all(Array.from({ length: WORKERS }, (_, i) => new Promise((done, fail) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: [first + i * size, Math.min(end, first + (i + 1) * size)] });
    worker.on("message", done);
    worker.on("error", fail);
  })));
  const gather = (name) => {
    const all = new Map();
    for (const run of runs) for (const [n, pair, count] of run[name]) {
      const seen = all.get(pair) ?? { frames: 0, most: 0, spans: [] };
      seen.frames++;
      seen.most = Math.max(seen.most, count);
      const t = n / FPS;
      if (seen.spans.at(-1)?.[1] >= t - 0.1) seen.spans.at(-1)[1] = t;
      else seen.spans.push([t, t]);
      all.set(pair, seen);
    }
    return [...all];
  };
  const text = (list) => list.map(([pair, s]) => `  ${pair}: ${s.frames} frames, up to ${s.most} px, ${s.spans.slice(0, 5).map(([a, b]) => `${a.toFixed(2)}-${b.toFixed(2)}`).join(", ")}`);
  const [clashes, allowed] = [gather("clashes"), gather("allowed")];
  const report = [
    `Frames read: ${runs.reduce((sum, run) => sum + run.frames, 0)} of ${frames}`,
    `Pairs sharing pixels, all frames together: ${runs.reduce((sum, run) => sum + run.pairs, 0)}`,
    `Clashes: ${clashes.length}`, ...text(clashes),
    `Meant to touch: ${allowed.length}`, ...text(allowed),
  ].join("\n");
  if (!process.argv[2]) writeFileSync(new URL("out/overlap.txt", import.meta.url), `${report}\n`);
  console.log(report);
  process.exitCode = clashes.length ? 1 : 0;
} else {
  const it = await theFilm();
  const [from, till] = workerData;
  const found = { frames: 0, pairs: 0, clashes: [], allowed: [] };
  let before = from > 0 ? look(it, from - 1) : undefined;
  for (let n = from; n < till; n++) {
    const now = look(it, n, before);
    found.frames++;
    found.pairs += now.pairs;
    for (const kind of ["clashes", "allowed"]) for (const [pair, count] of now[kind]) found[kind].push([n, pair, count]);
    before = now;
  }
  parentPort.postMessage(found);
}

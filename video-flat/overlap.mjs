/**
 * Nothing may pass through anything solid. This looks at every frame of the film and says where two solid things
 * touch that should not. draw.js writes down each solid shape as it is drawn, with the depth it stands at, so the
 * check tests the very outlines the viewer sees: two things clash when they share a scene, their depths meet and
 * their silhouettes cover the same pixels.
 *
 *   node overlap.mjs            every frame
 *   node overlap.mjs 20 34      only from 20 to 34 seconds
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { narrate } from "./narration.mjs";
import { beats } from "./stage/beats.js";
import { openStage } from "./stage.mjs";

const FPS = 30;
const PAGES = 4;
/** Cells of 3 by 3 screen pixels that two shapes may share before it counts: a shared edge is not a clash. */
const LET = 6;

/** Overlaps that are meant, by name, some only for the moment they happen. Everything else counts. */
export const MEANT = [
  // Held in the hand, or worn
  ["Zach", "Zach's punch", "in Zach's hand"],
  ["Zach", "Zach's tag", "in Zach's hand"],
  ["Zach", "scissors sign", "in Zach's hand"],
  ["Zach", "marking pole", "in Zach's hand"],
  ["Zach", "report", "in Zach's hand once handed over"],
  ["Zach", "letter about money", "in Zach's hand once handed over"],
  ["scout", "lens", "in the scout's hand"],
  ["critic", "scales", "in the critic's hands"],
  ["checker", "lantern", "in the checker's hand"],
  ["ops", "wrench", "in the ops agent's hand"],
  ["builder", "note 3", "in the builder's hand"],
  ["checker", "note 2", "in the checker's hand"],
  ["scout", "note 1", "in the scout's hand"],
  ["critic", "first cart", "the critic's hand is on the cart it pushes"],
  ["builder", "template crate", "the two builders carry it between them"],
  ["second builder", "template crate", "the two builders carry it between them"],
  ["ops", "spare part", "in the ops agent's hand"],
  ["ops", "report", "in the ops agent's hand"],
  ["ops", "support letter", "in the ops agent's hand"],
  ["ops", "letter about money", "in the ops agent's hand"],
  ["mailbox", "support letter", "the letter slides out of the slot"],
  ["mailbox", "letter about money", "the letter slides out of the slot"],
  ["Zach", "ops", "their hands meet as the report changes hands", (b) => [b.report - 0.3, b.report + 0.4]],
  ["Zach", "ops", "their hands meet as the letter changes hands", (b) => [b.money - 0.3, b.money + 0.4]],
  // Tied, hung or fixed together
  ...[1, 2, 3, 4, 5].map((n) => [`coat ${n}`, `coat ${n}'s tag`, "the tag is tied to its coat"]),
  ["first cart", "loaf sign", "the sign is fixed to its cart"],
  ["second cart", "scissors sign", "the sign is fixed to its cart"],
  ["Ruth", "coat 1", "Ruth's arms lift the coat on to the rail"],
  ["Ruth's coat", "the shed that becomes the tag", "the tag ties itself to the coat"],
  ["Ruth's coat", "Ruth's tag", "the tag is tied to its coat"],
];

/* global window, document */
function look({ from, to, fps, meant, slack }) {
  const [w, h] = [640, 360];
  const canvas = Object.assign(document.createElement("canvas"), { width: w, height: h });
  const pen = canvas.getContext("2d", { willReadFrequently: true });
  const ok = (a, b, s) => meant.some(([p, q, when]) => ((p === a && q === b) || (p === b && q === a)) && (!when || (s >= when[0] && s <= when[1])));
  const shape = (one) => {
    if (one.mask) return one.mask;
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, w, h);
    pen.lineCap = pen.lineJoin = "round";
    pen.fillStyle = pen.strokeStyle = "#000";
    for (const { path, width, matrix: m } of one.shapes) {
      pen.setTransform(m.a / 3, m.b / 3, m.c / 3, m.d / 3, m.e / 3, m.f / 3);
      if (width) {
        pen.lineWidth = width;
        pen.stroke(path);
      } else pen.fill(path);
    }
    const { data } = pen.getImageData(0, 0, w, h);
    const cells = [];
    const set = new Uint8Array(w * h);
    for (let i = 0; i < set.length; i++) if (data[i * 4 + 3] > 200) (set[i] = 1), cells.push(i);
    return (one.mask = { cells, set });
  };
  const found = {};
  let pairs = 0;
  let solids = 0;
  const report = (kind, a, b, frame, size, where) => {
    const key = [kind, ...[a.name, b.name].sort(), a.scene].join("|");
    const last = (found[key] ??= []).at(-1);
    if (last && last.to >= frame - 1) Object.assign(last, { to: frame }, size > last.size ? { size, at: frame, where } : {});
    else found[key].push({ from: frame, to: frame, size, at: frame, where });
  };
  for (let frame = from; frame < to; frame++) {
    window.seek(frame / fps);
    const all = window.solids().filter((one) => one.shapes.length);
    solids += all.length;
    for (let i = 0; i < all.length; i++)
      for (let j = 0; j < i; j++) {
        const [a, b] = [all[i], all[j]];
        if (a.scene !== b.scene) continue;
        const type = a.name.startsWith("type:") || b.name.startsWith("type:");
        const both = a.name.startsWith("type:") && b.name.startsWith("type:");
        if (type ? !both : a.depth[0] > b.depth[1] || b.depth[0] > a.depth[1]) continue;
        if (ok(a.name, b.name, frame / fps)) continue;
        pairs++;
        const [m, n] = [shape(a), shape(b)];
        let size = 0;
        let spot = 0;
        for (const cell of m.cells) if (n.set[cell]) size++, (spot = cell);
        if (size > slack) report(both ? "type" : "solid", a, b, frame, size, [(spot % w) * 3, Math.floor(spot / w) * 3]);
      }
  }
  return { found, pairs, solids };
}

const { scenes, length } = await narrate();
const [first = 0, last = length] = process.argv.slice(2).map(Number);
const [start, end] = [Math.floor(first * FPS), Math.min(Math.ceil(last * FPS), Math.ceil(length * FPS))];
if (!(start >= 0 && end > start)) throw new Error(`No frames there. Give two times in seconds, from 0 to ${length.toFixed(1)}.`);
const stage = await openStage();
const began = Date.now();
const PIECE = 60;
const when = beats(scenes);
const meant = MEANT.map(([a, b, , moment]) => [a, b, moment?.(when)]);
const jobs = Array.from({ length: Math.ceil((end - start) / PIECE) }, (_, i) => [start + i * PIECE, Math.min(end, start + (i + 1) * PIECE)]);
const total = { found: {}, pairs: 0, solids: 0 };
await Promise.all(
  Array.from({ length: PAGES }, async () => {
    const page = await stage.open(scenes);
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const part = await page.evaluate(look, { from: job[0], to: job[1], fps: FPS, slack: LET, meant });
      total.pairs += part.pairs;
      total.solids += part.solids;
      for (const [key, runs] of Object.entries(part.found)) (total.found[key] ??= []).push(...runs);
    }
  }),
);
await stage.close();

const lines = [];
for (const [key, runs] of Object.entries(total.found)) {
  const [kind, a, b, scene] = key.split("|");
  runs.sort((x, y) => x.from - y.from);
  const joined = runs.reduce((out, r) => (out.at(-1)?.to >= r.from - 1 ? (Object.assign(out.at(-1), { to: r.to }, r.size > out.at(-1).size ? { size: r.size, at: r.at, where: r.where } : {}), out) : [...out, { ...r }]), []);
  for (const r of joined) lines.push([r.from, `${(r.from / FPS).toFixed(2)}-${(r.to / FPS).toFixed(2)} s  ${kind === "type" ? "[type] " : ""}${a} / ${b}  (${scene}; ${r.size} cells at ${(r.at / FPS).toFixed(2)} s, ${r.where})`]);
}
lines.sort((x, y) => x[0] - y[0]);
const summary = `${end - start} frames, ${total.solids} solid outlines, ${total.pairs} pairs at the same depth compared, ${MEANT.length} kinds of overlap meant, ${lines.length} found that are not (${((Date.now() - began) / 1000).toFixed(0)} s)`;
mkdirSync(new URL("out/", import.meta.url), { recursive: true });
// A run on part of the film gets its own file, so parts can run side by side.
const report = process.argv.length > 2 ? `overlap-${start}-${end}.txt` : "overlap.txt";
writeFileSync(fileURLToPath(new URL(`out/${report}`, import.meta.url)), `${[summary, ...lines.map((l) => l[1])].join("\n")}\n`);
console.info(lines.map((l) => l[1]).join("\n"));
console.info(summary);
if (lines.length) process.exitCode = 1;

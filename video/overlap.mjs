/* global window */
/**
 * Reads every frame of the film and fails if anything passes through anything else:
 *
 *   npm run overlap            the whole film
 *   npm run overlap 44 60      from 44 to 60 seconds
 *
 * It moves the set without drawing it, so it takes well under the time a render does. stage/overlap.js does the
 * measuring. The overlaps that are meant are named below; one that never happens is an error too, so the list stays
 * short and true.
 */
import { pathToFileURL } from "node:url";

import { narrate } from "./narration.mjs";
import { openStage } from "./stage.mjs";

const FPS = 30;
const PAGES = 4;

/** Meant to touch: [one, other, why]. A name may be a pattern. */
export const MEANT = [
  ["critic's arm", "measuring stick", "the critic takes hold of its stick"],
  ["scout's arm", "magnifying glass", "the scout takes hold of its glass"],
  ["yellow builder's arm", "hammer|template|lantern|wrench", "the builder takes hold of what it fetched"],
  ["orange builder's arm", "hammer|jobs panel", "the builder holds what it carries"],
  ["blue builder's arm", "wrench|next-job panel|note out \\d", "the builder holds what it carries, and the notes it sends"],
  ["Zach's hand", "stamp", "Zach stamps the limits he approves"],
  ["Zach's hand", "report card|refund letter", "Zach takes what the agent hands him"],
];

export async function checkOverlaps(scenes, length, from = 0, to = length) {
  const all = Math.ceil(length * FPS); // as many as render.mjs draws
  const frames = Array.from({ length: all }, (_, i) => i / FPS).filter((t) => t >= from && t < to);
  if (!frames.length) throw new Error(`No frames from ${from} to ${to}: the film runs from 0 to ${length.toFixed(1)} s.`);
  const stage = await openStage();
  const share = Math.ceil(frames.length / PAGES);
  const read = await Promise.all(
    Array.from({ length: PAGES }, async (_, i) => {
      const page = await stage.open(scenes, { overlap: true });
      return page.evaluate(
        (times) => times.map((t) => [t, window.overlaps(t)]),
        frames.slice(i * share, (i + 1) * share),
      );
    }),
  ).finally(stage.close);

  const pairs = new Map();
  for (const [t, found] of read.flat()) {
    for (const [a, b, depth] of found) {
      const key = `${a} | ${b}`;
      const pair = pairs.get(key) ?? { a, b, frames: 0, deepest: 0, spans: [] };
      pairs.set(key, pair);
      pair.frames++;
      if (depth > pair.deepest) Object.assign(pair, { deepest: depth, worst: t });
      const span = pair.spans.at(-1);
      if (span && t - span[1] < 1.5 / FPS) span[1] = t;
      else pair.spans.push([t, t]);
    }
  }
  const is = (pattern, name) => new RegExp(`^(${pattern})$`).test(name);
  const meant = MEANT.map(([one, other, why]) => ({ one, other, why, frames: 0 }));
  const clashes = [];
  for (const pair of pairs.values()) {
    const rule = meant.find(
      ({ one, other }) => (is(one, pair.a) && is(other, pair.b)) || (is(one, pair.b) && is(other, pair.a)),
    );
    if (rule) rule.frames += pair.frames;
    else clashes.push(pair);
  }
  clashes.sort((p, q) => p.spans[0][0] - q.spans[0][0]);
  const whole = frames.length === all;
  const unused = whole ? meant.filter((rule) => !rule.frames) : [];
  return { frames: frames.length, clashes, meant, unused, failed: clashes.length + unused.length > 0 };
}

export function report({ frames, clashes, meant, unused }) {
  const lines = [`${frames} frames read, ${clashes.length} pairs of things overlap that shouldn't`];
  for (const { a, b, deepest, worst, spans } of clashes) {
    lines.push(
      `  ${a} | ${b}: up to ${deepest.toFixed(3)} deep at ${worst.toFixed(2)} s; ${spans.map((s) => s.map((t) => t.toFixed(2)).join("-")).join(", ")}`,
    );
  }
  for (const { one, other, why, frames: n } of meant) lines.push(`  meant: ${one} | ${other} (${why}): ${n} frames`);
  for (const { one, other } of unused) lines.push(`  never happens, so take it off the list: ${one} | ${other}`);
  return lines.join("\n");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { scenes, length } = await narrate();
  const [from, to] = process.argv.slice(2).map(Number);
  const result = await checkOverlaps(scenes, length, from, to);
  console.log(report(result));
  if (result.failed) process.exitCode = 1;
}

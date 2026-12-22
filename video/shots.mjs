/* global window */
/**
 * Stills of the stage at chosen seconds, without rendering the film. They go to out/shots/:
 *
 *   node shots.mjs 3 12.5 40        those seconds
 *   node shots.mjs 26:41:0.5        from 26 to 41, every half second, plus sheets of nine to a page
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

import ffmpeg from "ffmpeg-static";

import { narrate } from "./narration.mjs";
import { openStage } from "./stage.mjs";

const out = fileURLToPath(new URL("out/shots/", import.meta.url));
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const seconds = process.argv.slice(2).flatMap((word) => {
  const [from, to = from, step = 1] = word.split(":").map(Number);
  return Array.from({ length: Math.floor((to - from) / step + 1.001) }, (_, i) => Number((from + i * step).toFixed(3)));
});
const { scenes } = await narrate();
const stage = await openStage();
const page = await stage.open(scenes);
for (const [i, second] of seconds.entries()) {
  await page.evaluate((t) => window.seek(t), second);
  await page.screenshot({ path: `${out}${String(i).padStart(3, "0")}.jpg`, type: "jpeg", quality: 90 });
  console.log(`${String(i).padStart(3, "0")}.jpg  ${second.toFixed(2)} s`);
}
await stage.close();
if (seconds.length > 4)
  execFileSync(ffmpeg, [
    "-y",
    "-v",
    "error",
    "-i",
    `${out}%03d.jpg`,
    "-vf",
    "scale=640:-1,tile=3x3:padding=6",
    "-q:v",
    "3",
    `${out}sheet-%02d.jpg`,
  ]);

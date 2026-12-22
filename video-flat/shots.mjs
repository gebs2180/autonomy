/**
 * Stills of the stage at chosen seconds, without rendering the film. They go to out/shots/:
 *
 *   node shots.mjs 3 12.5 40        those seconds
 *   node shots.mjs 26:41:0.5        from 26 to 41, every half second, plus sheets of sixteen to a page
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
let next = 0;
await Promise.all(
  Array.from({ length: Math.min(3, seconds.length) }, async () => {
    const page = await stage.open(scenes);
    while (next < seconds.length) {
      const i = next++;
      await page.evaluate((t) => window.seek(t), seconds[i]);
      await page.screenshot({ path: `${out}${String(i).padStart(3, "0")}.jpg`, type: "jpeg", quality: 90 });
    }
  }),
);
await stage.close();
console.info(seconds.map((second, i) => `${String(i).padStart(3, "0")} ${second.toFixed(2)}`).join("  "));
if (seconds.length > 4) execFileSync(ffmpeg, ["-y", "-v", "error", "-i", `${out}%03d.jpg`, "-vf", `scale=${seconds.length > 9 ? 480 : 640}:-1,tile=${seconds.length > 9 ? "4x4" : "3x3"}:padding=6`, "-q:v", "3", `${out}sheet-%02d.jpg`]);
/* global window */

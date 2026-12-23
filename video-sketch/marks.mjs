/* global document, window */
/**
 * Close stills of the brush at the film's own thirty a second, from just before it touches something to just after it
 * leaves: every dip in the pot and every painted mark. They are for a person to look at; overlap.mjs measures the same
 * moments.
 *
 * node marks.mjs            all of them, to out/marks/, twenty to a sheet, with the second under each
 * node marks.mjs 74 78      only what happens between those seconds
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import ffmpeg from "ffmpeg-static";

import { narrate } from "./narration.mjs";
import { direct } from "./stage/beats.js";
import { openStage } from "./stage.mjs";

const FPS = 30;
const [from = 0, to = Infinity] = process.argv.slice(2).map(Number);
const out = fileURLToPath(new URL("out/marks/", import.meta.url));
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const { scenes } = await narrate();
const film = direct(scenes);
const [wide, high] = [480, 400];
const events = [
  ...film.heard.dips.map((t) => ({ what: "dip", a: t - 0.35, b: t + 0.35 })),
  ...film.heard.strokes.map(({ t, long }) => ({ what: "mark", a: t - 0.25, b: t + long + 0.35 })),
].filter(({ a, b }) => b > from && a < to).sort((p, q) => p.a - q.a);
const stage = await openStage();
const page = await stage.open(scenes);
const list = [];
for (const [i, { what, a, b }] of events.entries()) {
  const name = `${String(i + 1).padStart(2, "0")}-${what}`;
  const frames = [];
  for (let n = Math.ceil(a * FPS); n <= b * FPS; n++) frames.push(n);
  for (const [k, n] of frames.entries()) {
    const t = n / FPS;
    const cam = film.camera(t);
    const [x, h, z] = film.zach.arm(1, t)?.at ?? [film.zach.at(t).x + 60, 180, film.zach.at(t).z];
    const [px, py] = [(x + 0.45 * z + 20 - cam.x) * cam.zoom + 960, (-h - 0.42 * z) * cam.zoom + cam.y];
    const within = (v, most) => Math.round(Math.max(0, Math.min(most, v)));
    await page.evaluate((s) => window.seek(s), t);
    await page.evaluate((text) => {
      const tag = (document.querySelector("#second") ?? document.body.appendChild(Object.assign(document.createElement("b"), { id: "second" })));
      tag.textContent = text;
    }, t.toFixed(2));
    const clip = { x: within(px - wide / 2, 1920 - wide), y: within(py - high / 2, 1080 - high), width: wide, height: high };
    await page.evaluate(({ x, y }) => (document.querySelector("#second").style.cssText = `position:fixed;left:${x + 8}px;top:${y + 8}px;font:22px sans-serif;color:#06c;z-index:9`), clip);
    await page.screenshot({ path: `${out}${name}-${String(k).padStart(3, "0")}.png`, clip });
  }
  execFileSync(ffmpeg, ["-y", "-v", "error", "-framerate", "1", "-i", `${out}${name}-%03d.png`, "-vf", "scale=384:-1,tile=5x4:padding=6", "-q:v", "3", `${out}sheet-${name}-%d.jpg`]);
  list.push(`${name}: ${(frames[0] / FPS).toFixed(2)} to ${(frames.at(-1) / FPS).toFixed(2)} s, ${frames.length} stills`);
}
await stage.close();
writeFileSync(`${out}list.txt`, `${list.join("\n")}\n`);
console.log(list.join("\n"));
console.log(`${readdirSync(out).filter((f) => f.startsWith("sheet-")).length} sheets in out/marks/`);

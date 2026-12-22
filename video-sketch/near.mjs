/* global document, window */
/**
 * Close stills, ten a second, around every door, bar and gate as it moves and around everything that is picked up,
 * put down or handed over. They are for a person to look at: overlap.mjs measures boxes, this shows the drawing.
 *
 * node near.mjs            all of them, to out/near/, twenty-five to a sheet, with a list of what is on each
 * node near.mjs 30 45      only what happens between those seconds
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import ffmpeg from "ffmpeg-static";

import { narrate } from "./narration.mjs";
import { direct } from "./stage/beats.js";
import { ARCHES, DOOR, GATE } from "./stage/place.js";
import { openStage } from "./stage.mjs";

const PER_SECOND = 10;
/** Stills to a row, and rows to a sheet. */
const ACROSS = 5;
const [from = 0, to = Infinity] = process.argv.slice(2).map(Number);
const out = fileURLToPath(new URL("out/near/", import.meta.url));
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const { scenes } = await narrate();
const film = direct(scenes);
const deep = (DOOR.near + DOOR.far) / 2;
const events = [
  ...film.doors.flatMap((d) => d.open.spans.map(([a, b]) => ({ what: d.id, a: a - 0.3, b: b + 0.8, where: () => [d.x, 170, deep] }))),
  ...film.bars.flatMap((bar, i) => bar.spans.slice(0, 1).map(([a, b]) => ({ what: `bar ${i + 1}`, a: a - 0.2, b: Math.min(b, a + 2.6) + 0.4, where: () => [ARCHES[i].x, 170, 150] }))),
  { what: "the gate", a: film.opens - 0.2, b: film.opens + 3.4, where: () => [GATE.x, 120, 150] },
  ...film.things.flatMap((thing) => thing.keys.slice(1).map((key, n) => ({ key, before: thing.keys[n], thing })))
    .filter(({ key, before }) => key.actor || before.actor)
    .map(({ key, thing }) => ({
      what: thing.id, a: key.t - 0.45, b: key.t + 0.45,
      where: (t) => {
        const p = thing.at(t) ?? thing.at(key.t) ?? thing.at(key.t - 0.02);
        return [p.x, p.h, p.z];
      },
    })),
].filter(({ a, b }) => b > from && a < to).sort((p, q) => p.a - q.a);

const [wide, high] = [720, 540];
const within = (v, most) => Math.round(Math.max(0, Math.min(most, v)));
const stills = [];
for (const { what, a, b, where } of events) {
  for (let n = Math.ceil(a * PER_SECOND); n <= b * PER_SECOND; n++) {
    const t = n / PER_SECOND;
    const cam = film.camera(t);
    const [x, h, z] = where(t);
    const px = (x + 0.45 * z - cam.x) * cam.zoom + 960;
    const py = (-h - 0.42 * z) * cam.zoom + cam.y;
    // Out of the picture, or already in a still of something next to it.
    if (px < 0 || px > 1920 || stills.some((s) => s.n === n && Math.hypot(s.px - px, s.py - py) < 170)) continue;
    stills.push({ n, t, px, py, what, clip: { x: within(px - wide / 2, 1920 - wide), y: within(py - high / 2, 1080 - high), width: wide, height: high } });
  }
}

const PAGES = 3;
const stage = await openStage();
await Promise.all(Array.from({ length: PAGES }, async (_, own) => {
  const page = await stage.open(scenes);
  await page.evaluate(() => {
    const clock = document.createElement("div");
    clock.id = "clock";
    clock.style.cssText = "position:fixed;z-index:9;background:#fff;color:#000;font:bold 36px sans-serif;padding:0 8px";
    document.body.append(clock);
  });
  for (const [i, { t, clip, what }] of stills.entries()) {
    if (i % PAGES !== own) continue;
    await page.evaluate(([second, left, top, text]) => {
      window.seek(second);
      Object.assign(document.querySelector("#clock").style, { left: `${left}px`, top: `${top}px` });
      document.querySelector("#clock").textContent = text;
    }, [t, clip.x, clip.y, `${t.toFixed(1)} ${what}`]);
    await page.screenshot({ path: `${out}${String(i).padStart(4, "0")}.jpg`, type: "jpeg", quality: 88, clip });
  }
}));
await stage.close();
execFileSync(ffmpeg, ["-y", "-v", "error", "-i", `${out}%04d.jpg`, "-vf", `scale=312:-1,tile=${ACROSS}x${ACROSS}:padding=4`, "-q:v", "2", `${out}sheet-%02d.jpg`]);
writeFileSync(`${out}list.txt`, stills.map(({ t, what }, i) => `sheet ${Math.floor(i / ACROSS ** 2) + 1}: ${t.toFixed(1)} ${what}`).join("\n"));
console.log(`${events.length} events, ${stills.length} stills, ${Math.ceil(stills.length / ACROSS ** 2)} sheets`);

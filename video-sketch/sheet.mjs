/**
 * Makes a contact sheet of the finished film: one still from each spoken line, in a grid, in
 * out/autoshed-sketch-contact-sheet.jpg.
 *
 *   npm run sheet
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

import ffmpeg from "ffmpeg-static";

/** How far into each line the most telling moment is; the middle unless named here. */
const MOMENT = { meet: 0.7, big: 0.6, look: 0.85, tools: 0.55, red: 0.6, read: 0.6, ask: 0.95, choose: 0.9, mark: 0.9, send: 0.85, checks: 0.5, open: 0.95, down: 0.8, pickup: 0.75, fix: 0.6, report: 0.8, mail: 0.9, well: 0.6, worth: 0.95, name: 1.5 };
const COLUMNS = 4;

const out = fileURLToPath(new URL("out/", import.meta.url));
const { scenes } = JSON.parse(readFileSync(`${out}timeline.json`, "utf8"));
const seconds = scenes
  .flatMap((scene) => scene.lines)
  .filter((line) => line.key !== "address")
  .map((line) => line.start + (line.end - line.start) * (MOMENT[line.key] ?? 0.5));
rmSync(`${out}sheet`, { recursive: true, force: true });
mkdirSync(`${out}sheet`, { recursive: true });
seconds.forEach((second, i) => {
  const still = `${out}sheet/${String(i).padStart(2, "0")}.jpg`;
  execFileSync(ffmpeg, ["-y", "-v", "error", "-ss", `${second}`, "-i", `${out}autoshed-sketch-silent.mp4`, "-frames:v", "1", "-q:v", "2", still]);
});
execFileSync(ffmpeg, [
  ...["-y", "-v", "error", "-i", `${out}sheet/%02d.jpg`],
  ...["-vf", `scale=768:-1,tile=${COLUMNS}x${Math.ceil(seconds.length / COLUMNS)}:padding=8:margin=8:color=0x241a16`],
  ...["-q:v", "3", `${out}autoshed-sketch-contact-sheet.jpg`],
]);
console.info(`Contact sheet of ${seconds.length} stills: ${out}autoshed-sketch-contact-sheet.jpg`);

/**
 * Makes a contact sheet of the finished film: one still from each spoken line, in a grid, in
 * out/autoshed-contact-sheet.jpg.
 *
 *   npm run sheet
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

import ffmpeg from "ffmpeg-static";

/** How far into each line the most telling moment is; the middle unless named here. */
const MOMENT = { meet: 0.7, big: 0.9, look: 0.85, key: 0.62, read: 0.45, none: 0.9, ask: 0.95, drop: 1, choose: 0.8, small: 0.6, mark: 0.9, send: 0.85, stop: 0.95, yes: 0.8, code: 0.9, checks: 0.5, red: 0.5, young: 0.95, round: 0.95, bell: 0.5, earn: 0.95, most: 0.3, name: 1.6 };
const COLUMNS = 5;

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
  execFileSync(ffmpeg, ["-y", "-v", "error", "-ss", `${second}`, "-i", `${out}autoshed-silent.mp4`, "-frames:v", "1", "-q:v", "2", still]);
});
execFileSync(ffmpeg, [
  ...["-y", "-v", "error", "-i", `${out}sheet/%02d.jpg`],
  ...["-vf", `scale=768:-1,tile=${COLUMNS}x${Math.ceil(seconds.length / COLUMNS)}:padding=8:margin=8:color=0x241a16`],
  ...["-q:v", "3", `${out}autoshed-contact-sheet.jpg`],
]);
console.info(`Contact sheet of ${seconds.length} stills: ${out}autoshed-contact-sheet.jpg`);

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
const MOMENT = {
  meet: 0.8, tags: 0.6, lost: 0.8, look: 0.95, who: 0.9, tools: 0.75, punch: 0.75, trade: 1.15, read: 0.75, weigh: 0.95,
  thin: 0.6, test: 0.5, small: 0.8, mark: 0.9, send: 0.6, stop: 0.95, yes: 1.1, code: 0.9, checks: 0.8, live: 0.3, back: 0.4,
  third: 0.9, round: 0.75, down: 0.9, fetch: 0.95, cause: 0.75, pass: 0.4, well: 0.6, mail: 0.95, most: 0.5, name: 1.2,
};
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
  ...["-vf", `scale=768:-1,tile=${COLUMNS}x${Math.ceil(seconds.length / COLUMNS)}:padding=8:margin=8:color=0x1b1145`],
  ...["-q:v", "3", `${out}autoshed-contact-sheet.jpg`],
]);
console.info(`Contact sheet of ${seconds.length} stills: ${out}autoshed-contact-sheet.jpg`);

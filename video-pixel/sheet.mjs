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
const MOMENT = { meet: 0.6, ready: 0.4, big: 0.9, look: 0.85, who: 0.7, tools: 0.6, pick: 0.7, read: 0.75, none: 0.5, fetch: 0.4, ask: 0.95, drop: 1.05, small: 0.6, mark: 0.6, send: 0.85, reach: 0.9, template: 0.6, checks: 0.8, red: 0.5, gate: 0.6, real: 0.95, invite: 0.9, round: 0.95, four: 0.7, dark: 0.95, cause: 0.8, fix: 0.6, well: 1.1, home: 0.5, name: 1.9 };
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

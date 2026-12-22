/**
 * Checks the rendered film: length, size and codecs, blank or frozen pictures, loudness of the whole and of the music
 * against the voice, things passing through each other in any frame, and what a speech-to-text model hears against the
 * script. Saves a still for every second to out/stills/ to look at.
 *
 *   npm run check
 */
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { env, pipeline } from "@huggingface/transformers";
import ffmpeg from "ffmpeg-static";

import { checkOverlaps, report } from "./overlap.mjs";

const path = (name) => fileURLToPath(new URL(name, import.meta.url));
const { scenes, length: planned } = JSON.parse(readFileSync(path("out/timeline.json"), "utf8"));
const problems = [];

/** Runs ffmpeg and returns [what it printed, its standard output]. */
function run(...args) {
  const result = spawnSync(ffmpeg, ["-hide_banner", "-nostats", ...args], { maxBuffer: 2 ** 28 });
  const text = result.stderr.toString();
  if (result.status !== 0) throw new Error(text);
  return [text, result.stdout];
}

for (const name of ["autoshed-music.mp4", "autoshed.mp4", "autoshed-silent.mp4"]) {
  const [text] = run(
    "-i",
    path(`out/${name}`),
    "-vf",
    "blackdetect=d=0.2,freezedetect=n=0.0003:d=1.5",
    "-f",
    "null",
    "-",
  );
  const [, hours, minutes, seconds] = text.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const length = hours * 3600 + minutes * 60 + Number(seconds);
  const streams = text.slice(0, text.indexOf("Stream mapping")).match(/(Video|Audio): .*/g);
  console.info(`${name}: ${length} s\n  ${streams.join("\n  ")}`);
  if (length < 135 || length > 165) problems.push(`${name} is ${length} seconds long`);
  if (!/Video: h264.* 1920x1080/.test(text)) problems.push(`${name} is not H.264 at 1920x1080`);
  if (!name.includes("silent") && !/Audio: aac/.test(text)) problems.push(`${name} has no AAC sound`);
  for (const found of text.match(/black_start\S*|freeze_start: \S+/g) ?? []) problems.push(`${name}: ${found}`);
}

/** Loudness (LUFS) and true peak (dBTP) of a file's sound. */
function loudness(name) {
  const [text] = run("-i", path(`out/${name}`), "-af", "ebur128=peak=true", "-vn", "-f", "null", "-");
  const summary = text.slice(text.lastIndexOf("Summary:"));
  return { level: Number(summary.match(/I:\s+(\S+)/)[1]), peak: Number(summary.match(/Peak:\s+(\S+)/)[1]) };
}
const levels = Object.fromEntries(
  ["autoshed-music.mp4", "autoshed.mp4", "voice.wav", "music-under.wav"].map((name) => [name, loudness(name)]),
);
console.table(levels);
const under = levels["voice.wav"].level - levels["music-under.wav"].level;
console.info(`The music is ${under.toFixed(1)} LU under the voice.`);
if (Math.abs(under - 21) > 1.5) problems.push(`the music is ${under.toFixed(1)} LU under the voice, not about 21`);
if (levels["autoshed-music.mp4"].peak > -1) problems.push("the main version peaks above -1 dBTP");

rmSync(path("out/stills"), { recursive: true, force: true });
mkdirSync(path("out/stills"), { recursive: true });
run("-i", path("out/autoshed-music.mp4"), "-vf", "fps=1", "-q:v", "2", `${path("out/stills/")}%03d.jpg`);

const overlaps = await checkOverlaps(scenes, planned);
console.info(report(overlaps));
if (overlaps.failed) problems.push("the overlap check failed: see above");

env.cacheDir = path(".cache");
const hear = await pipeline("automatic-speech-recognition", "onnx-community/whisper-base.en_timestamped", {
  dtype: "fp32",
});
const words = (text) =>
  text
    .toLowerCase()
    .replace(/auto[ -]?shed/g, "autoshed")
    .replace(/(autoshed) dot |(autoshed)\./g, "$1$2 ")
    .replace(/\bzack?\b|\bzach\b/g, "zach")
    .replace(/web app/g, "webapp")
    .replace(/-/g, " ")
    .replace(/[^a-z0-9 ]/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .join(" ");
// The voice alone, then the main version, where music and effects could get in the way.
for (const name of ["autoshed.mp4", "autoshed-music.mp4"]) {
  const [, pcm] = run("-i", path(`out/${name}`), "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-");
  const samples = new Float32Array(pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + pcm.length));
  let same = 0;
  const lines = scenes.flatMap((scene) => scene.lines);
  for (const line of lines) {
    const heard = await hear(samples.slice(Math.max(0, line.start - 0.15) * 16000, (line.end + 0.25) * 16000));
    if (words(heard.text) === words(line.caption)) same += 1;
    else console.info(`${name} ${line.start.toFixed(1)} s\n  script: ${line.caption}\n  heard:  ${heard.text.trim()}`);
  }
  console.info(`${name}: ${same} of ${lines.length} lines heard word for word.`);
}
console.info(
  problems.length ? `Problems:\n${problems.join("\n")}` : "No problems with length, size, codecs, picture or levels.",
);
if (problems.length) process.exitCode = 1;

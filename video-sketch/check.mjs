/**
 * Checks the rendered films: length, size and codecs, blank or frozen pictures, loudness of the whole and of the music
 * against the voice, and what a speech-to-text model hears against the script. Saves a still for every second to
 * out/stills/ to look at. The film with each piece of music is checked, and the full-size film if there is one.
 *
 *   npm run check
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { env, pipeline } from "@huggingface/transformers";
import ffmpeg from "ffmpeg-static";

const path = (name) => fileURLToPath(new URL(name, import.meta.url));
const { scenes } = JSON.parse(readFileSync(path("out/timeline.json"), "utf8"));
const problems = [];
const TRACKS = ["a", "b", "c"];
const phones = TRACKS.map((track) => `autoshed-sketch-music-${track}-phone.mp4`);
const full = existsSync(path("out/autoshed-sketch.mp4")) ? ["autoshed-sketch.mp4"] : [];

/** Runs a program and gives [what it printed on standard error, its standard output]. */
function start(program, args) {
  return new Promise((done, failed) => {
    const child = spawn(program, args);
    const [said, given] = [[], []];
    child.stderr.on("data", (part) => said.push(part));
    child.stdout.on("data", (part) => given.push(part));
    child.on("error", failed);
    child.on("close", (code) => {
      const text = Buffer.concat(said).toString();
      if (code === 0) done([text, Buffer.concat(given)]);
      else failed(new Error(text));
    });
  });
}
const run = (...args) => start(ffmpeg, ["-hide_banner", "-nostats", ...args]);

const lines = scenes.flatMap((scene) => scene.lines);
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

/** What a speech recogniser hears in one film, line by line, against the script. */
async function listen(name) {
  env.cacheDir = path(".cache");
  const hear = await pipeline("automatic-speech-recognition", "onnx-community/whisper-base.en_timestamped", { dtype: "fp32" });
  const [, pcm] = await run("-i", path(`out/${name}`), "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-");
  const samples = new Float32Array(pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + pcm.length));
  let same = 0;
  for (const line of lines) {
    const heard = await hear(samples.slice(Math.max(0, line.start - 0.15) * 16000, (line.end + 0.25) * 16000));
    if (words(heard.text) === words(line.caption)) same += 1;
    else console.info(`${name} ${line.start.toFixed(1)} s\n  script: ${line.caption}\n  heard:  ${heard.text.trim()}`);
  }
  console.info(`${name}: ${same} of ${lines.length} lines heard word for word.`);
}

// The recogniser runs in processes of its own, one for each film, while the pictures and levels are measured here.
const [flag, film] = process.argv.slice(2);
if (flag === "--listen") {
  await listen(film);
  process.exit();
}
// The voice alone, and the versions where music and effects could get in the way.
const heard = ["autoshed-sketch-voice.mp4", ...phones, ...full].map((name) =>
  start(process.execPath, [fileURLToPath(import.meta.url), "--listen", name]),
);

/** Length, codecs, and black or frozen stretches of one film. */
async function look(name, size = "1920x1080") {
  const [text] = await run("-i", path(`out/${name}`), "-vf", "scale=960:-2,blackdetect=d=0.2,freezedetect=n=0.0003:d=1.5", "-f", "null", "-");
  const [, hours, minutes, seconds] = text.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const length = hours * 3600 + minutes * 60 + Number(seconds);
  const streams = text.slice(0, text.indexOf("Stream mapping")).match(/(Video|Audio): .*/g);
  console.info(`${name}: ${length} s\n  ${streams.join("\n  ")}`);
  if (length < 135 || length > 165) problems.push(`${name} is ${length} seconds long`);
  if (!new RegExp(`Video: h264.* ${size}`).test(text)) problems.push(`${name} is not H.264 at ${size}`);
  if (!name.includes("silent") && !/Audio: aac/.test(text)) problems.push(`${name} has no AAC sound`);
  for (const found of text.match(/black_start\S*|freeze_start: \S+/g) ?? []) problems.push(`${name}: ${found}`);
}
await Promise.all([...full, "autoshed-sketch-voice.mp4", "autoshed-sketch-silent.mp4"].map((name) => look(name)));
const small = full.length ? ["autoshed-sketch-720p.mp4"] : [];
await Promise.all([...phones, ...small].map((name) => look(name, "1280x720")));
for (const [name, most] of [...small.map((film) => [film, 60]), ...phones.map((film) => [film, 28])]) {
  const megabytes = statSync(path(`out/${name}`)).size / 1e6;
  console.info(`${name}: ${megabytes.toFixed(1)} MB`);
  if (megabytes >= most) problems.push(`${name} is ${megabytes.toFixed(1)} MB, not under ${most}`);
}

/** Loudness (LUFS) and true peak (dBTP) of a file's sound. */
async function loudness(name) {
  const [text] = await run("-i", path(`out/${name}`), "-af", "ebur128=peak=true", "-vn", "-f", "null", "-");
  const summary = text.slice(text.lastIndexOf("Summary:"));
  return { level: Number(summary.match(/I:\s+(\S+)/)[1]), peak: Number(summary.match(/Peak:\s+(\S+)/)[1]) };
}
const under = TRACKS.map((track) => `music-under-${track}.wav`);
const levels = Object.fromEntries(
  await Promise.all([...full, ...phones, "voice.wav", ...under].map(async (name) => [name, await loudness(name)])),
);
console.table(levels);
for (const name of under) {
  const gap = levels["voice.wav"].level - levels[name].level;
  console.info(`${name} is ${gap.toFixed(1)} LU under the voice.`);
  if (Math.abs(gap - 20) > 1) problems.push(`${name} is ${gap.toFixed(1)} LU under the voice, not about 20`);
}
for (const name of [...full, ...phones]) {
  if (Math.abs(levels[name].level + 16) > 1) problems.push(`${name} is at ${levels[name].level} LUFS, not about -16`);
  if (levels[name].peak > -1) problems.push(`${name} peaks above -1 dBTP`);
}

rmSync(path("out/stills"), { recursive: true, force: true });
mkdirSync(path("out/stills"), { recursive: true });
await run("-i", path("out/autoshed-sketch-silent.mp4"), "-vf", "fps=1", "-q:v", "2", `${path("out/stills/")}%03d.jpg`);

for (const [, said] of await Promise.all(heard)) console.info(said.toString().trim());
console.info(problems.length ? `Problems:\n${problems.join("\n")}` : "No problems with length, size, codecs, picture or levels.");
if (problems.length) process.exitCode = 1;

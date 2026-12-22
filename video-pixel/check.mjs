/**
 * Checks the rendered film: length, size and codecs, blank or frozen pictures, loudness of the whole and of the music
 * against the voice, and what a speech-to-text model hears against the script. The parts run side by side. Saves a
 * still for every second to out/stills/ to look at.
 *
 *   npm run check
 */
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { env, pipeline } from "@huggingface/transformers";
import ffmpeg from "ffmpeg-static";

const path = (name) => fileURLToPath(new URL(name, import.meta.url));
const { scenes, length: planned } = JSON.parse(readFileSync(path("out/timeline.json"), "utf8"));
const SMALL = "autoshed-music-720p.mp4";
const FILMS = ["autoshed-music.mp4", "autoshed.mp4", "autoshed-silent.mp4", SMALL];
const problems = [];

/** Runs ffmpeg and returns [what it printed, its standard output]. */
function run(...args) {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpeg, ["-hide_banner", "-nostats", ...args], { stdio: ["ignore", "pipe", "pipe"] });
    const [said, sent] = [[], []];
    child.stderr.on("data", (chunk) => said.push(chunk));
    child.stdout.on("data", (chunk) => sent.push(chunk));
    child.on("error", reject);
    child.on("close", (code) => (code === 0 ? resolve([Buffer.concat(said).toString(), Buffer.concat(sent)]) : reject(new Error(Buffer.concat(said).toString()))));
  });
}

async function checkPicture(name) {
  const [text] = await run("-i", path(`out/${name}`), "-vf", "blackdetect=d=0.2,freezedetect=n=0.0003:d=1.5", "-f", "null", "-");
  const [, hours, minutes, seconds] = text.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const length = hours * 3600 + minutes * 60 + Number(seconds);
  const streams = text.slice(0, text.indexOf("Stream mapping")).match(/(Video|Audio): .*/g);
  console.info(`${name}: ${length} s\n  ${streams.join("\n  ")}`);
  if (length < 135 || length > 165) problems.push(`${name} is ${length} seconds long`);
  if (Math.abs(length - planned) > 0.1) problems.push(`${name} is ${length} seconds long, the script ${planned}`);
  const size = name === SMALL ? "1280x720" : "1920x1080";
  if (!new RegExp(`Video: h264.* ${size}.* 30 fps`).test(text)) problems.push(`${name} is not H.264 at ${size} and 30 frames a second`);
  const megabytes = statSync(path(`out/${name}`)).size / 1e6;
  if (name === SMALL && megabytes >= 60) problems.push(`${name} is ${megabytes.toFixed(0)} MB`);
  if (name.includes("silent") ? /Audio:/.test(streams.join()) : !/Audio: aac/.test(text)) problems.push(`${name} has the wrong sound`);
  for (const found of text.match(/black_start\S*|freeze_start: \S+/g) ?? []) problems.push(`${name}: ${found}`);
}

/** Loudness (LUFS) and true peak (dBTP) of a file's sound. */
async function loudness(name) {
  const [text] = await run("-i", path(`out/${name}`), "-af", "ebur128=peak=true", "-vn", "-f", "null", "-");
  const summary = text.slice(text.lastIndexOf("Summary:"));
  return { level: Number(summary.match(/I:\s+(\S+)/)[1]), peak: Number(summary.match(/Peak:\s+(\S+)/)[1]) };
}

async function checkSound() {
  const names = ["autoshed-music.mp4", "autoshed.mp4", "voice.wav", "music-under.wav"];
  const levels = Object.fromEntries(await Promise.all(names.map(async (name) => [name, await loudness(name)])));
  console.table(levels);
  const under = levels["voice.wav"].level - levels["music-under.wav"].level;
  console.info(`The music is ${under.toFixed(1)} LU under the voice.`);
  if (under < 17 || under > 23) problems.push(`the music is ${under.toFixed(1)} LU under the voice, not 17 to 23`);
  for (const name of names.slice(0, 2)) {
    if (levels[name].peak > -1) problems.push(`${name} peaks above -1 dBTP`);
    if (Math.abs(levels[name].level + 16) > 1) problems.push(`${name} plays at ${levels[name].level} LUFS, not about -16`);
  }
}

async function takeStills() {
  rmSync(path("out/stills"), { recursive: true, force: true });
  mkdirSync(path("out/stills"), { recursive: true });
  await run("-i", path("out/autoshed-music.mp4"), "-vf", "fps=1", "-q:v", "2", `${path("out/stills/")}%03d.jpg`);
}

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

/** Listens to the voice alone, then to the main version, where music and effects could get in the way. */
async function listen() {
  env.cacheDir = path(".cache");
  const hear = await pipeline("automatic-speech-recognition", "onnx-community/whisper-base.en_timestamped", { dtype: "fp32" });
  for (const name of ["autoshed.mp4", "autoshed-music.mp4"]) {
    const [, pcm] = await run("-i", path(`out/${name}`), "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-");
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
}

await Promise.all([...FILMS.map(checkPicture), checkSound(), takeStills(), listen()]);
console.info(problems.length ? `Problems:\n${problems.join("\n")}` : "No problems with length, size, codecs, picture or levels.");
if (problems.length) process.exitCode = 1;

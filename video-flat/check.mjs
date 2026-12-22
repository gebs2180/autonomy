/**
 * Checks the rendered film: length, size and codecs, blank or frozen pictures, loudness of the whole and of the music
 * against the voice, and what a speech-to-text model hears against the script. Saves a still for every second to
 * out/stills/ to look at.
 *
 *   npm run check
 */
import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { env, pipeline } from "@huggingface/transformers";
import ffmpeg from "ffmpeg-static";

const path = (name) => fileURLToPath(new URL(name, import.meta.url));
const { scenes } = JSON.parse(readFileSync(path("out/timeline.json"), "utf8"));
const problems = [];

/** Runs ffmpeg and returns [what it printed, its standard output]. */
function run(...args) {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpeg, ["-hide_banner", "-nostats", ...args], { stdio: ["ignore", "pipe", "pipe"] });
    const said = [];
    const bytes = [];
    child.stderr.on("data", (chunk) => said.push(chunk));
    child.stdout.on("data", (chunk) => bytes.push(chunk));
    child.on("error", reject);
    child.on("close", (code) => {
      const text = Buffer.concat(said).toString();
      if (code === 0) resolve([text, Buffer.concat(bytes)]);
      else reject(new Error(text));
    });
  });
}

const FILMS = { "autoshed-music.mp4": "1920x1080", "autoshed.mp4": "1920x1080", "autoshed-silent.mp4": "1920x1080", "autoshed-music-720p.mp4": "1280x720" };
/** The small copy has to stay under this many bytes. */
const SMALL = 60e6;

async function checkFilm([name, size]) {
  // The three big films hold one picture, so one of them is enough to look for blank and frozen stretches.
  const look = name === "autoshed-music.mp4" ? ["-vf", "blackdetect=d=0.2,freezedetect=n=0.0003:d=1.5"] : ["-c", "copy"];
  const [text] = await run("-i", path(`out/${name}`), ...look, "-f", "null", "-");
  const [, hours, minutes, seconds] = text.match(/Duration: (\d+):(\d+):([\d.]+)/);
  const length = hours * 3600 + minutes * 60 + Number(seconds);
  const streams = text.slice(0, text.indexOf("Stream mapping")).match(/(Video|Audio): .*/g);
  const bytes = statSync(path(`out/${name}`)).size;
  console.info(`${name}: ${length} s, ${(bytes / 1e6).toFixed(1)} MB\n  ${streams.join("\n  ")}`);
  if (length < 135 || length > 165) problems.push(`${name} is ${length} seconds long`);
  if (!text.includes("Video: h264") || !text.includes(` ${size}`)) problems.push(`${name} is not H.264 at ${size}`);
  if (!/ 30 fps/.test(text)) problems.push(`${name} is not at 30 frames a second`);
  if (!name.includes("silent") && !/Audio: aac/.test(text)) problems.push(`${name} has no AAC sound`);
  if (name.includes("720") && bytes > SMALL) problems.push(`${name} is over ${SMALL / 1e6} MB`);
  for (const found of text.match(/black_start\S*|freeze_start: \S+/g) ?? []) problems.push(`${name}: ${found}`);
}

/** Loudness (LUFS) and true peak (dBTP) of a file's sound. */
async function loudness(name) {
  const [text] = await run("-i", path(`out/${name}`), "-af", "ebur128=peak=true", "-vn", "-f", "null", "-");
  const summary = text.slice(text.lastIndexOf("Summary:"));
  return { level: Number(summary.match(/I:\s+(\S+)/)[1]), peak: Number(summary.match(/Peak:\s+(\S+)/)[1]) };
}

rmSync(path("out/stills"), { recursive: true, force: true });
mkdirSync(path("out/stills"), { recursive: true });
const SOUNDS = ["autoshed-music.mp4", "autoshed.mp4", "voice.wav", "music-under.wav"];
const [measured] = await Promise.all([
  Promise.all(SOUNDS.map(async (name) => [name, await loudness(name)])),
  ...Object.entries(FILMS).map(checkFilm),
  run("-i", path("out/autoshed-music.mp4"), "-vf", "fps=1", "-q:v", "2", `${path("out/stills/")}%03d.jpg`),
]);
const levels = Object.fromEntries(measured);
console.table(levels);
const under = levels["voice.wav"].level - levels["music-under.wav"].level;
console.info(`The music is ${under.toFixed(1)} LU under the voice.`);
if (Math.abs(under - 21) > 1.5) problems.push(`the music is ${under.toFixed(1)} LU under the voice, not about 21`);
if (levels["autoshed-music.mp4"].peak > -1) problems.push("the main version peaks above -1 dBTP");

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
  const [, pcm] = await run("-i", path(`out/${name}`), "-vn", "-ac", "1", "-ar", "16000", "-f", "f32le", "-");
  const samples = new Float32Array(pcm.buffer.slice(pcm.byteOffset, pcm.byteOffset + pcm.length));
  let same = 0;
  const lines = scenes.flatMap((scene) => scene.lines);
  for (const line of lines) {
    const heard = await hear(samples.slice(Math.max(0, line.start - 0.15) * 16000, (line.end + 0.25) * 16000));
    if (words(heard.text) === words(line.caption)) same += 1;
    else console.info(`${name} ${line.start.toFixed(1)} s\n  script: ${line.caption}\n  heard:  ${heard.text.trim()}`);
  }
  if (same < lines.length) problems.push(`${name}: ${lines.length - same} lines not heard as written`);
  console.info(`${name}: ${same} of ${lines.length} lines heard word for word.`);
}
console.info(problems.length ? `Problems:\n${problems.join("\n")}` : "No problems with length, size, codecs, picture, levels or speech.");
if (problems.length) process.exitCode = 1;

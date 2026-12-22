/* global window */
/**
 * Renders the film: speaks the narration, makes the music and sound effects, draws every frame and encodes. Also
 * rewrites script.md and autoshed.vtt, whose times come from the narration.
 *
 *   npm run render                 everything
 *   npm run render -- --reuse      keep the frames already drawn; redo the sound and the encoding
 */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import ffmpeg from "ffmpeg-static";

import { narrate } from "./narration.mjs";
import { openStage } from "./stage.mjs";
import { beats } from "./stage/beats.js";
import { RATE } from "./voice.mjs";

const FPS = 30;
/** Pages drawing at once. Four, because other films may be rendering on the same computer. */
const PAGES = 4;
/** While this folder exists, a film is being rendered on this computer. RENDER_LOCK names it; without it, no lock. */
const LOCK = process.env.RENDER_LOCK;
/** Loudness of the narration, near what video sites play at. */
const LOUDNESS = "I=-16:TP=-1.5:LRA=11";
/** Levels of the other tracks against the narration. The music also dips a little while the voice speaks. */
const MUSIC = "-15dB";
const EFFECTS = "-17dB";
const AAC = ["-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", "-movflags", "+faststart"];

const path = (name) => fileURLToPath(new URL(name, import.meta.url));
const out = path("out/");

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ["ignore", "inherit", "pipe"] });
    let errors = "";
    child.stderr.on("data", (chunk) => (errors += chunk));
    child.on("error", reject);
    child.on("close", (code) => (code === 0 ? resolve(errors) : reject(new Error(`${command} failed:\n${errors}`))));
  });
}

/** Python is `python` on Windows and usually `python3` elsewhere; PYTHON names another one. */
const python = process.env.PYTHON ?? (process.platform === "win32" ? "python" : "python3");

/** One mono 16-bit WAV with every line at its time. */
function narrationWav(voice, scenes, length) {
  const samples = new Float32Array(Math.ceil(length * RATE));
  scenes.forEach((scene, s) => scene.lines.forEach((line, i) => samples.set(voice[s][i], Math.round(line.start * RATE))));
  const bytes = Buffer.alloc(44 + samples.length * 2);
  bytes.write("RIFF", 0);
  bytes.writeUInt32LE(36 + samples.length * 2, 4);
  bytes.write("WAVEfmt ", 8);
  bytes.writeUInt32LE(16, 16);
  bytes.writeUInt16LE(1, 20);
  bytes.writeUInt16LE(1, 22);
  bytes.writeUInt32LE(RATE, 24);
  bytes.writeUInt32LE(RATE * 2, 28);
  bytes.writeUInt16LE(2, 32);
  bytes.writeUInt16LE(16, 34);
  bytes.write("data", 36);
  bytes.writeUInt32LE(samples.length * 2, 40);
  samples.forEach((value, i) => bytes.writeInt16LE(Math.round(Math.min(1, Math.max(-1, value)) * 32767), 44 + i * 2));
  return bytes;
}

async function drawFrames(scenes, count) {
  rmSync(path("out/frames"), { recursive: true, force: true });
  mkdirSync(path("out/frames"), { recursive: true });
  const stage = await openStage();
  const poster = await stage.open(scenes, { thumbnail: true });
  await poster.evaluate(() => window.seek(0));
  await poster.screenshot({ path: path("out/autoshed-thumbnail.png") });
  await poster.close();
  let next = 0;
  await Promise.all(
    Array.from({ length: PAGES }, async () => {
      const page = await stage.open(scenes);
      while (next < count) {
        const frame = next++;
        await page.evaluate((t) => window.seek(t), frame / FPS);
        const file = path(`out/frames/${String(frame).padStart(5, "0")}.jpg`);
        await page.screenshot({ path: file, type: "jpeg", quality: 97 });
        if (frame % 300 === 0) console.info(`frame ${frame} of ${count}`);
      }
    }),
  );
  await stage.close();
}

async function encodePicture() {
  await run(ffmpeg, [
    ...["-y", "-v", "error", "-framerate", `${FPS}`, "-i", `${out}frames/%05d.jpg`],
    ...["-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"],
    ...["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"],
    ...["-c:v", "libx264", "-preset", "slow", "-crf", "16", "-movflags", "+faststart", `${out}autoshed-silent.mp4`],
  ]);
}

async function encodeSound() {
  // Measured first, then raised by one fixed amount, so the voice isn't pumped up and down.
  const measured = await run(ffmpeg, [
    ...["-hide_banner", "-i", `${out}narration.wav`],
    ...["-af", `loudnorm=${LOUDNESS}:print_format=json`, "-f", "null", "-"],
  ]);
  const m = JSON.parse(measured.slice(measured.lastIndexOf("{"), measured.lastIndexOf("}") + 1));
  const level =
    `loudnorm=${LOUDNESS}:linear=true:measured_I=${m.input_i}:measured_TP=${m.input_tp}` +
    `:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}`;
  const voice = `${out}voice.wav`;
  await run(ffmpeg, ["-y", "-v", "error", "-i", `${out}narration.wav`, "-af", level, "-ar", "48000", "-ac", "2", voice]);
  const silent = `${out}autoshed-silent.mp4`;
  await run(ffmpeg, ["-y", "-v", "error", "-i", silent, "-i", voice, "-map", "0:v", "-map", "1:a", ...AAC, `${out}autoshed.mp4`]);
  // The music as it is heard, dipped under the voice, is kept as a file so that check.mjs can measure it.
  const duck = `[1:a]volume=${MUSIC}[m];[m][0:a]sidechaincompress=threshold=0.03:ratio=1.45:attack=300:release=1500:knee=6[d]`;
  await run(ffmpeg, [
    ...["-y", "-v", "error", "-i", voice, "-i", `${out}music.wav`],
    ...["-filter_complex", duck, "-map", "[d]", `${out}music-under.wav`],
  ]);
  const mix =
    `[3:a]volume=${EFFECTS}[e];[1:a][2:a][e]amix=inputs=3:normalize=0:duration=first,` +
    "alimiter=limit=0.79:level=0[o]";
  await run(ffmpeg, [
    ...["-y", "-v", "error", "-i", silent, "-i", voice, "-i", `${out}music-under.wav`, "-i", `${out}effects.wav`],
    ...["-filter_complex", mix, "-map", "0:v", "-map", "[o]", ...AAC, `${out}autoshed-music.mp4`],
  ]);
}

/** A smaller copy of the main version, to watch on a phone. */
async function encodeSmall() {
  await run(ffmpeg, [
    ...["-y", "-v", "error", "-i", `${out}autoshed-music.mp4`, "-vf", "scale=1280:720:flags=lanczos"],
    ...["-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p"],
    ...["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"],
    ...["-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", `${out}autoshed-music-720p.mp4`],
  ]);
}

// Rounded before it is split, so 59.99 becomes 1:00 and never 0:60.
const clock = (seconds) => {
  const tenths = Math.round(seconds * 10);
  return `${Math.floor(tenths / 600)}:${((tenths % 600) / 10).toFixed(1).padStart(4, "0")}`;
};
const vttClock = (seconds) => {
  const ms = Math.round(seconds * 1000);
  return `00:0${Math.floor(ms / 60000)}:${((ms % 60000) / 1000).toFixed(3).padStart(6, "0")}`;
};

/** Breaks a paragraph into lines of at most 120 characters. */
const wrap = (text) => text.replace(/(.{1,120})(?: |$)/g, "$1\n").trimEnd();

/** Two caption lines at most, split near the middle. */
function captionLines(text) {
  if (text.length <= 42) return text;
  const spaces = [...text.matchAll(/ /g)].map((match) => match.index);
  const middle = spaces.sort((a, b) => Math.abs(a - text.length / 2) - Math.abs(b - text.length / 2))[0];
  return `${text.slice(0, middle)}\n${text.slice(middle + 1)}`;
}

function writeScript(scenes) {
  const sections = scenes.map((scene, i) => {
    const rows = scene.lines.map((line) => {
      const screen = line.screen.replaceAll("*", "").replaceAll(" / ", " ");
      return `| ${clock(line.start)} | ${line.caption} | ${screen} |`;
    });
    return (
      `## ${i + 1}. ${scene.title} (${clock(scene.start)} to ${clock(scene.end)})\n\n${wrap(scene.show)}\n\n` +
      `| Time | Voice and caption | On screen |\n| --- | --- | --- |\n${rows.join("\n")}`
    );
  });
  writeFileSync(
    path("script.md"),
    `# Storyboard and voiceover\n\nWritten by \`render.mjs\` from [script.mjs](script.mjs): edit that file, not this ` +
      `one. Times are minutes and seconds.\n\n${sections.join("\n\n")}\n`,
  );
  const cues = scenes.flatMap((scene) => scene.lines);
  const blocks = cues.map((cue) => `${vttClock(cue.start)} --> ${vttClock(cue.end)}\n${captionLines(cue.caption)}\n`);
  writeFileSync(path("autoshed.vtt"), `WEBVTT\n\n${blocks.join("\n")}`);
}

/** Names everything the picture is drawn from: the timeline, the stage files and the versions of the packages. */
function pictureHash(timeline) {
  const hash = createHash("sha256").update(`${FPS} ${timeline}`);
  const files = readdirSync(path("stage/")).sort().map((name) => `stage/${name}`);
  for (const name of [...files, "stage.mjs", "package-lock.json"]) hash.update(`\n${name}\n`).update(readFileSync(path(name)));
  return hash.digest("hex");
}

/** Waits for the lock, up to the 40 minutes after which somebody should look at why it is still there. */
async function takeLock() {
  for (const until = Date.now() + 40 * 60000; ; ) {
    try {
      return mkdirSync(LOCK);
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      if (Date.now() > until) throw new Error(`${LOCK} has been there for over 40 minutes. Find out whose it is.`);
      console.info("Another film is rendering; waiting.");
      await new Promise((resolve) => setTimeout(resolve, 20000));
    }
  }
}

mkdirSync(out, { recursive: true });
const { voice, scenes, length } = await narrate();
console.info(`${scenes.length} scenes, ${length.toFixed(1)} seconds`);
writeFileSync(path("out/narration.wav"), narrationWav(voice, scenes, length));
const timeline = JSON.stringify({ length, scenes, beats: beats(scenes) }, null, 2);
const reuse = process.argv.includes("--reuse");
const drawn = path("out/picture-made-from.txt"); // what the finished picture was drawn from
const picture = pictureHash(timeline);
const drawnFrom = existsSync(path("out/autoshed-silent.mp4")) && existsSync(drawn) ? readFileSync(drawn, "utf8") : "";
if (reuse && drawnFrom !== picture) {
  throw new Error("--reuse needs a picture drawn from the same lines, pauses and stage files. Run render.mjs without it.");
}
writeFileSync(path("out/timeline.json"), timeline);
writeScript(scenes);
await run(python, [path("sound.py"), `${out}timeline.json`, `${out}music.wav`, `${out}effects.wav`]);
if (LOCK) {
  await takeLock();
  // On exit, so that Ctrl+C, an error and a finished render all let the next film start.
  process.on("exit", () => rmdirSync(LOCK));
  for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(signal, () => process.exit(1));
}
if (!reuse) {
  rmSync(drawn, { force: true }); // a stopped render leaves no picture to reuse
  await drawFrames(scenes, Math.ceil(length * FPS));
  await encodePicture();
  writeFileSync(drawn, picture);
}
await encodeSound();
await encodeSmall();
console.info(`Done: the films, the thumbnail and the narration are in ${out}`);

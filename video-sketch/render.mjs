/* global window */
/**
 * Renders the film into out/: speaks the narration, makes the music and sounds, draws every frame and encodes. Also
 * rewrites script.md and autoshed-sketch.vtt, whose times come from the narration.
 *
 *   npm run render                 everything
 *   npm run render -- --reuse      keep the picture already drawn; redo the sound
 *   npm run render -- --music b    also make the full-size films, with that piece of music
 *
 * There are three pieces of music to choose from (sound.py describes them). Each is laid over the same phone-size
 * picture; the full-size film is made once a piece is chosen with --music.
 *
 * RENDER_LOCK names a folder that several renders on one computer take turns on: it is made before the frames are
 * drawn and removed after them.
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmdirSync, rmSync, writeFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

import ffmpeg from "ffmpeg-static";

import { cues } from "./cues.mjs";
import { narrate } from "./narration.mjs";
import { openStage } from "./stage.mjs";
import { direct } from "./stage/beats.js";
import { RATE } from "./voice.mjs";

const FPS = 30;
/** Browser pages drawing at once. */
const PAGES = 4;
const NAME = "autoshed-sketch";
/** Loudness of the narration, near what video sites play at. */
const LOUDNESS = "I=-16:TP=-1.5:LRA=11";
/** The pieces of music that sound.py can make. */
const TRACKS = ["a", "b", "c"];
/** How loud each piece is, in LUFS, before it dips a little while the voice speaks. About 20 LU under it once dipped. */
const MUSIC = -32;
/** Level of the sounds against the narration. */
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

/** Does the work while holding the lock, if there is one, and gives it back whatever happens. */
async function locked(work) {
  const lock = process.env.RENDER_LOCK;
  if (!lock) return work();
  for (let told = false; ; told = true) {
    try {
      mkdirSync(lock);
      break;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      if (!told) console.info("Waiting for another render to finish.");
      await wait(15_000);
    }
  }
  try {
    return await work();
  } finally {
    rmdirSync(lock);
  }
}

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
  try {
    await drawAll(stage, scenes, count);
  } finally {
    await stage.close();
  }
}

async function drawAll(stage, scenes, count) {
  const poster = await stage.open(scenes, { thumbnail: true });
  await poster.evaluate(() => window.seek(0));
  await poster.screenshot({ path: path(`out/${NAME}-thumbnail.png`) });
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
      await page.close();
    }),
  );
}

async function encodePicture() {
  await run(ffmpeg, [
    ...["-y", "-v", "error", "-framerate", `${FPS}`, "-i", `${out}frames/%05d.jpg`],
    ...["-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"],
    ...["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"],
    ...["-c:v", "libx264", "-preset", "slow", "-crf", "16", "-movflags", "+faststart", `${out}${NAME}-silent.mp4`],
  ]);
}

/** Loudness of a sound file in LUFS. */
async function loudness(name) {
  const text = await run(ffmpeg, ["-hide_banner", "-nostats", "-i", `${out}${name}`, "-af", "ebur128", "-f", "null", "-"]);
  return Number(text.slice(text.lastIndexOf("Summary:")).match(/I:\s+(\S+)/)[1]);
}

/** Raises the narration to its level, and makes the version of the film with the voice alone. */
async function encodeVoice() {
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
  const silent = `${out}${NAME}-silent.mp4`;
  await run(ffmpeg, ["-y", "-v", "error", "-i", silent, "-i", voice, "-map", "0:v", "-map", "1:a", ...AAC, `${out}${NAME}-voice.mp4`]);
}

/** The whole sound with one piece of music: mix-a.wav and so on. */
async function mixSound(track) {
  // The music as it is heard, dipped under the voice, is kept as a file so that check.mjs can measure it.
  const gain = MUSIC - (await loudness(`music-${track}.wav`));
  const duck = `[1:a]volume=${gain.toFixed(2)}dB[m];[m][0:a]sidechaincompress=threshold=0.03:ratio=1.45:attack=300:release=1500:knee=6[d]`;
  await run(ffmpeg, [
    ...["-y", "-v", "error", "-i", `${out}voice.wav`, "-i", `${out}music-${track}.wav`],
    ...["-filter_complex", duck, "-map", "[d]", `${out}music-under-${track}.wav`],
  ]);
  const mix =
    `[2:a]volume=${EFFECTS}[e];[0:a][1:a][e]amix=inputs=3:normalize=0:duration=first,` +
    "alimiter=limit=0.79:level=0[o]";
  await run(ffmpeg, [
    ...["-y", "-v", "error", "-i", `${out}voice.wav`, "-i", `${out}music-under-${track}.wav`, "-i", `${out}effects.wav`],
    ...["-filter_complex", mix, "-map", "[o]", `${out}mix-${track}.wav`],
  ]);
}

/** Films small enough to send to a phone, one with each piece of music over the same picture. */
async function encodePhone(length) {
  // In two passes so that its size is known beforehand; check.mjs holds each film to 28 MB.
  const picture = `${out}phone-picture.mp4`;
  const phone = [
    ...["-y", "-v", "error", "-i", `${out}${NAME}-silent.mp4`, "-vf", "scale=1280:720:flags=lanczos", "-c:v", "libx264", "-preset", "slow"],
    ...["-b:v", `${Math.floor((26e6 * 8) / length / 1000) - 96}k`, "-passlogfile", `${out}phone`, "-an"],
  ];
  await run(ffmpeg, [...phone, "-pass", "1", "-f", "null", "-"]);
  await run(ffmpeg, [...phone, "-pass", "2", picture]);
  for (const track of TRACKS) {
    await run(ffmpeg, [
      ...["-y", "-v", "error", "-i", picture, "-i", `${out}mix-${track}.wav`, "-map", "0:v", "-map", "1:a"],
      ...["-c:v", "copy", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", `${out}${NAME}-music-${track}-phone.mp4`],
    ]);
  }
}

/** The full-size film, and a smaller copy for sending, with the chosen piece of music. */
async function encodeFull(track) {
  const film = `${out}${NAME}.mp4`;
  await run(ffmpeg, [
    ...["-y", "-v", "error", "-i", `${out}${NAME}-silent.mp4`, "-i", `${out}mix-${track}.wav`],
    ...["-map", "0:v", "-map", "1:a", ...AAC, film],
  ]);
  await run(ffmpeg, [
    ...["-y", "-v", "error", "-i", film, "-vf", "scale=1280:720:flags=lanczos"],
    ...["-c:v", "libx264", "-preset", "slow", "-crf", "21", "-maxrate", "2600k", "-bufsize", "5200k"],
    ...["-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", `${out}${NAME}-720p.mp4`],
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
      const screen = line.screen ? line.screen.replaceAll("*", "") : "";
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
  writeFileSync(path(`${NAME}.vtt`), `WEBVTT\n\n${blocks.join("\n")}`);
}

const { values } = parseArgs({ options: { reuse: { type: "boolean", default: false }, music: { type: "string" } } });
const { reuse, music } = values;
if (music !== undefined && !TRACKS.includes(music)) throw new Error(`--music is one of ${TRACKS.join(", ")}.`);

mkdirSync(out, { recursive: true });
const { voice, scenes, length } = await narrate();
console.info(`${scenes.length} scenes, ${length.toFixed(1)} seconds`);
writeFileSync(path("out/narration.wav"), narrationWav(voice, scenes, length));
const timeline = JSON.stringify({ length, scenes, cues: cues(direct(scenes)) }, null, 2);
const drawn = path("out/picture-timeline.json"); // the timeline the finished picture was drawn from
const drawnFrom = existsSync(path(`out/${NAME}-silent.mp4`)) && existsSync(drawn) ? readFileSync(drawn, "utf8") : "";
if (reuse && drawnFrom !== timeline) {
  throw new Error("--reuse needs a picture drawn from the same lines and pauses. Run render.mjs without it.");
}
writeFileSync(path("out/timeline.json"), timeline);
writeScript(scenes);
await run(python, [path("sound.py"), `${out}timeline.json`, out, ...TRACKS]);
if (!reuse) {
  rmSync(drawn, { force: true }); // a stopped render leaves no picture to reuse
  await locked(async () => {
    await drawFrames(scenes, Math.ceil(length * FPS));
    await encodePicture();
  });
  writeFileSync(drawn, timeline);
}
// Films of an earlier picture or piece of music would only be mistaken for this one's.
for (const old of ["", "-720p", "-phone"]) rmSync(`${out}${NAME}${old}.mp4`, { force: true });
await encodeVoice();
await Promise.all(TRACKS.map(mixSound));
await encodePhone(length);
if (music) await encodeFull(music);
const full = music ? `${NAME}.mp4 (the film, with music ${music}), -720p, ` : "";
console.info(`Done: ${full}-music-${TRACKS.join("-phone, -music-")}-phone, -voice, -silent and -thumbnail.png in ${out}`);

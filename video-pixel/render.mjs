/**
 * Renders the film: speaks the narration, makes the music and sound effects, draws every frame and encodes. Also
 * rewrites script.md and autoshed.vtt, whose times come from the narration.
 *
 *   npm run render                 everything
 *   npm run render -- --reuse      keep the picture already encoded; redo the sound
 */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { once } from "node:events";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { isMainThread, parentPort, Worker } from "node:worker_threads";

import ffmpeg from "ffmpeg-static";

import { FPS, frame, theFilm } from "./frame.mjs";
import { heard } from "./heard.mjs";
import { H, RGB, SCALE, W } from "./px.mjs";
import { RATE } from "./voice.mjs";

/** Frames are drawn by this many threads, and at most this many wait for the encoder. */
const WORKERS = 4;
const AHEAD = 48;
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

/** Draws every frame at 384 by 216 and hands them in order to the encoder, which makes each pixel five by five. */
async function makePicture(count) {
  const encoder = spawn(ffmpeg, [
    ...["-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${W}x${H}`, "-framerate", `${FPS}`, "-i", "-"],
    ...["-vf", `scale=${W * SCALE}:${H * SCALE}:flags=neighbor:out_color_matrix=bt709:out_range=tv,format=yuv420p`],
    ...["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"],
    ...["-c:v", "libx264", "-preset", "medium", "-crf", "14", "-tune", "animation", "-movflags", "+faststart"],
    ...["-threads", "8", `${out}autoshed-silent.mp4`],
  ], { stdio: ["pipe", "inherit", "inherit"] });
  const closed = once(encoder, "close");
  const ready = new Map();
  let [asked, written] = [0, 0];
  let wake = () => {};
  const workers = Array.from({ length: WORKERS }, () => new Worker(new URL(import.meta.url)));
  const idle = [];
  const deal = () => {
    while (idle.length && asked < count && asked < written + AHEAD) idle.pop().postMessage(asked++);
  };
  for (const worker of workers) {
    worker.on("error", (error) => {
      throw error;
    });
    worker.on("message", ({ n, rgb }) => {
      if (rgb) ready.set(n, rgb);
      idle.push(worker);
      deal();
      wake();
    });
  }
  while (written < count) {
    if (!ready.has(written)) {
      await new Promise((resolve) => (wake = resolve));
      continue;
    }
    if (!encoder.stdin.write(ready.get(written))) await once(encoder.stdin, "drain");
    ready.delete(written++);
    deal();
    if (written % 600 === 0) console.info(`frame ${written} of ${count}`);
  }
  encoder.stdin.end();
  const [code] = await closed;
  await Promise.all(workers.map((worker) => worker.terminate()));
  if (code !== 0) throw new Error(`the encoder stopped with code ${code}`);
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
  // A lighter copy to send around.
  await run(ffmpeg, [
    ...["-y", "-v", "error", "-threads", "4", "-i", `${out}autoshed-music.mp4`, "-vf", "scale=1280:720:flags=area"],
    ...["-c:v", "libx264", "-preset", "slow", "-crf", "20", "-pix_fmt", "yuv420p", "-threads", "4"],
    ...["-c:a", "copy", "-movflags", "+faststart", `${out}autoshed-music-720p.mp4`],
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
  writeFileSync(path("autoshed.vtt"), `WEBVTT\n\n${blocks.join("\n")}`);
}

if (!isMainThread) {
  const it = await theFilm();
  parentPort.on("message", (n) => {
    const { pixels } = frame(it, n / FPS);
    const rgb = new Uint8Array(W * H * 3);
    for (let i = 0; i < pixels.length; i++) rgb.set(RGB[pixels[i] & 127], i * 3);
    parentPort.postMessage({ n, rgb }, [rgb.buffer]);
  });
  parentPort.postMessage({});
} else {
  mkdirSync(out, { recursive: true });
  const it = await theFilm();
  const { voice, scenes, length, cues } = it;
  console.info(`${scenes.length} scenes, ${length.toFixed(1)} seconds`);
  writeFileSync(path("out/narration.wav"), narrationWav(voice, scenes, length));
  writeFileSync(path("out/timeline.json"), JSON.stringify({ length, scenes, cues, ...heard(it) }));
  writeScript(scenes);
  // A picture is only reused if nothing that draws it has changed since.
  const sources = readdirSync(path(".")).filter((name) => name.endsWith(".mjs") && !/^(render|check|sheet|shots|overlap|doors)/.test(name));
  const now = createHash("sha256").update(sources.map((name) => readFileSync(path(name))).join("\n")).digest("hex");
  const mark = path("out/picture.sha256");
  const same = existsSync(path("out/autoshed-silent.mp4")) && existsSync(mark) && readFileSync(mark, "utf8") === now;
  const reuse = process.argv.includes("--reuse");
  if (reuse && !same) throw new Error("--reuse needs a picture drawn from this source. Run render.mjs without it.");
  const sound = run(python, [path("sound.py"), `${out}timeline.json`, `${out}music.wav`, `${out}effects.wav`]);
  if (!reuse) {
    rmSync(mark, { force: true }); // a stopped render leaves no picture to reuse
    await makePicture(Math.ceil(length * FPS));
    writeFileSync(mark, now);
  }
  await sound;
  await encodeSound();
  console.info(`Done: autoshed-music.mp4, its 720p copy, autoshed.mp4 and autoshed-silent.mp4 in ${out}`);
}

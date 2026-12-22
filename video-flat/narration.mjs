/**
 * The spoken lines and the times they set. Each line is kept in .cache/lines/ under a name made from its text and
 * the voice, so a second render only speaks the lines that changed.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { SCENES, timeline } from "./script.mjs";
import { RATE, speaker, VOICE } from "./voice.mjs";

const cache = fileURLToPath(new URL(".cache/", import.meta.url));

export async function narrate() {
  mkdirSync(`${cache}lines`, { recursive: true });
  let speak;
  const voice = [];
  for (const scene of SCENES) {
    const lines = [];
    for (const { say } of scene.lines) {
      const name = createHash("sha256").update(JSON.stringify([VOICE, say])).digest("hex").slice(0, 24);
      const file = `${cache}lines/${name}.f32`;
      if (!existsSync(file)) {
        speak ??= await speaker(cache);
        // Renamed once it is whole, so that a stopped run never leaves half a line in the cache.
        const part = `${file}.${process.pid}`;
        writeFileSync(part, new Uint8Array((await speak(say)).buffer));
        renameSync(part, file);
      }
      lines.push(new Float32Array(new Uint8Array(readFileSync(file)).buffer));
    }
    voice.push(lines);
  }
  const scenes = timeline(voice.map((lines) => lines.map((samples) => samples.length / RATE)));
  return { voice, scenes, length: scenes.at(-1).end };
}

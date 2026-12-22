/** Prints when each line is spoken: node times.mjs */
import { narrate } from "./narration.mjs";

const { scenes, length } = await narrate();
for (const scene of scenes) {
  console.info(`${scene.id}  ${scene.start.toFixed(2)} to ${scene.end.toFixed(2)}  (${(scene.end - scene.start).toFixed(1)} s)`);
  for (const line of scene.lines) console.info(`   ${line.key.padEnd(8)} ${line.start.toFixed(2)} to ${line.end.toFixed(2)}  ${line.caption}`);
}
console.info(`${length.toFixed(1)} seconds`);

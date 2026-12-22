/** Reads the picture for the sound: rain and footsteps are heard where they are seen. */
import { PLACE } from "./buildings.mjs";
import { FPS, shotAt } from "./frame.mjs";
import { W } from "./px.mjs";
import { Stage } from "./stage.mjs";

/** What the sound needs to know of the picture: how hard it rains, and every footstep in view. */
export function heard(it) {
  const [rain, steps] = [[], []];
  const feet = new Map();
  let lately = 0;
  for (let n = 0; n < it.length * FPS; n++) {
    const t = n / FPS;
    const shot = shotAt(it, t);
    // Close-ups are indoors: the rain goes on, softer.
    const falls = shot.rain?.(t) ?? (shot.inset ? null : 0);
    if (falls !== null) lately = falls;
    rain.push(falls ?? lately * 0.45);
    const stage = new Stage();
    shot.build(stage, t);
    const cam = shot.cam?.(t) ?? 0;
    for (const { id, x } of stage.solids) {
      if (x === undefined) continue;
      const STRIDE = id === "Zach" || id === "Rosa" ? 13 : 8; // as in figures.mjs
      const last = feet.get(id);
      if (last?.shot !== shot || Math.abs(x - last.x) > 20) {
        feet.set(id, { shot, x, gone: 0 });
        continue;
      }
      const gone = last.gone + Math.abs(x - last.x);
      const seen = x > cam - 20 && x < cam + W + 20;
      const inside = (x > PLACE.shedLeft && x < PLACE.shedRight) || (x > PLACE.shopLeft && x < PLACE.shopRight);
      if (seen && Math.floor(gone / STRIDE) > Math.floor(last.gone / STRIDE)) steps.push({ t, n: Math.floor(gone / STRIDE), inside, pan: Math.max(-1, Math.min(1, ((x - cam) / W) * 2 - 1)) });
      feet.set(id, { shot, x, gone });
    }
  }
  return { rain, rainRate: FPS, steps };
}

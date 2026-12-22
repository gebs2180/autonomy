/** One picture of the film: the shot at that moment, with the words of the line being spoken along the bottom. */
import { film } from "./film.mjs";
import { narrate } from "./narration.mjs";
import { Grid, H, W } from "./px.mjs";
import { picture, strip } from "./stage.mjs";

export const FPS = 30;

export async function theFilm() {
  const { voice, scenes, length } = await narrate();
  const { shots, cues, asides } = film(scenes, length);
  const lines = scenes.flatMap((scene) => scene.lines);
  const words = lines.map((line, i) => ({ text: line.screen, from: line.start - 0.05, till: Math.min(line.end + 1.1, (lines[i + 1]?.start ?? length) - 0.05) }));
  for (const aside of asides) {
    for (const w of words) if (w.from < aside.from && w.till > aside.from) w.till = aside.from;
    words.push(aside);
  }
  return { voice, scenes, length, shots, cues, words };
}

export const shotAt = (it, t) => it.shots.findLast((s) => t >= s.from - 1e-9) ?? it.shots[0];

const grid = new Grid(W, H);
export function frame(it, t) {
  const shot = shotAt(it, t);
  const said = it.words.find((w) => t >= w.from && t < w.till);
  const seen = picture(grid, {
    ...shot,
    build(stage, at) {
      shot.build(stage, at);
      if (said) stage.label((g) => {
        g.ox = 0;
        strip(g, said.text, t - said.from);
      });
    },
  }, t);
  return { ...seen, shot };
}

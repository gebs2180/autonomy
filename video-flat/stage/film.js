/** Puts the scenes in order and joins them. `window.seek(seconds)` draws one moment; nothing depends on the last. */
import { beats } from "./beats.js";
import { FULL, lensOnScreen, lensScene, ruthScene, shedScene, through } from "./day.js";
import { alpha, begin, C, clamp, disc, ease, fill, flood, mix, recorded, span } from "./draw.js";
import { endScene, nightScene } from "./night.js";
import { thumbnail as cover } from "./cover.js";
import { badOnScreen, bowTie, buildScene, criticCamera, criticScene, DOT, flagOnScreen, holeAt, holeScene, testScene, windowOnScreen } from "./work.js";

const canvas = document.getElementById("film");
const context = canvas.getContext("2d");

/** A flat shape of colour grows out of something in the old picture until it is the new one. */
function grow(t, [x, y], from, time, fn, start = 6) {
  const k = span(t, from, from + time, ease.in);
  if (k < 1) through(mix(x, 960, k * 0.3), mix(y, 540, k * 0.3), mix(start, FULL, k), fn);
  else fn();
}
/** The dot that the punch cut out drops towards us, and the next scene is inside it. */
function dot(t, i, bite, fn) {
  const [x, y] = holeAt(i);
  const [a, b] = [bite + 0.08, bite + 0.42];
  const fall = span(t, a, b, (k) => k * k);
  const k = span(t, b, b + 0.42, ease.in);
  const r = mix(mix(17 * 3.1, 78, fall), FULL / 1.7, k);
  const place = [mix(x + fall * 60, 960, k), mix(mix(y, 890, fall), 540, k)];
  if (t < b) return void fill(disc(...place, r), DOT[i]);
  if (t >= b + 0.42) return fn();
  through(...place, r, () => {
    fn();
    alpha(1 - k * k, () => flood(DOT[i]));
  });
}

window.start = async ({ scenes, thumbnail }) => {
  await Promise.all([400, 600, 700, 800, 900].map((weight) => document.fonts.load(`${weight} 80px "Gabarito Variable"`, "Autoshed 123")));
  const L = Object.fromEntries(scenes.flatMap((s) => s.lines.map((l) => [l.key, l])));
  const b = beats(scenes);
  const SHUT = 0.8;
  const [h1, h2, h3] = b.zach;
  const words = ["*Zach* decides.", "Zach says *build.*", "Zach *opens* it."];

  function draw(t) {
    if (t < b.stand) ruthScene(t, b, L);
    if (t >= b.rise && t < b.look + 0.8) shedScene(t, b, L);
    if (t >= b.close && t < h1 + 0.6) criticScene(t, b, L);
    if (t >= b.look && t < b.close + SHUT) {
      const from = lensOnScreen(t, b, L);
      const k = span(t, b.look, b.look + 0.75, ease.in);
      const out = span(t, b.close, b.close + SHUT);
      const to = windowOnScreen(criticCamera(t, b, L));
      const wide = Math.exp(mix(Math.log(from.r), Math.log(FULL / 2), k));
      const r = Math.exp(mix(Math.log(wide), Math.log(to[2]), out));
      const near = clamp((r - to[2]) / (wide - to[2]));
      through(mix(to[0], mix(from.x, 960, k), near), mix(to[1], mix(from.y, 540, k), near), r, () => lensScene(t, b, L));
    }
    const hole = (i, next) => holeScene(t, i, b.zach[i] + 0.1, b.bites[i], words[i], b.bites[i] + 0.55, next);
    if (t >= h1 && t < b.bites[0] + 0.9) grow(t, bowTie(t, b, L), h1, 0.6, () => hole(0));
    if (t >= b.bites[0] && t < h2 + 0.6) dot(t, 0, b.bites[0], () => testScene(t, b, L));
    if (t >= h2 && t < b.bites[1] + 0.9) grow(t, flagOnScreen(t, b, L), h2, 0.6, () => hole(1));
    if (t >= b.bites[1] && t < h3 + 0.6) dot(t, 1, b.bites[1], () => buildScene(t, b, L));
    if (t >= h3 && t < b.bites[2] + 0.9) grow(t, badOnScreen(t, b, L), h3, 0.6, () => hole(2), 90);
    if (t >= b.bites[2] && t < b.shut + 1.4) dot(t, 2, b.bites[2], () => nightScene(t, b, L));
    if (t >= b.shut + 0.55) endScene(t, b, L);
  }
  window.beats = b;
  window.solids = recorded;
  window.seek = (t) => {
    begin(context);
    flood(C.gold);
    if (thumbnail) cover();
    else draw(t);
    return recorded().length;
  };
  window.seek(0);
};

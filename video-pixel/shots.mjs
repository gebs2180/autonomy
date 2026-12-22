/** Stills for looking at: `node shots.mjs out.png columns scale time time ...`, or `from-to/step` for a run of them. */
import { frame, theFilm } from "./frame.mjs";
import { H, savePng, W } from "./px.mjs";

const [out, columns, scale, ...rest] = process.argv.slice(2);
const crop = rest[0]?.startsWith("@") ? rest.shift().slice(1).split(",").map(Number) : [0, 0, W, H]; // @x,y,w,h
const times = rest.flatMap((word) => {
  const run = word.match(/^([\d.]+)-([\d.]+)\/([\d.]+)$/);
  if (!run) return [Number(word)];
  const [from, to, step] = run.slice(1).map(Number);
  return Array.from({ length: Math.floor((to - from) / step + 1.001) }, (_, i) => from + i * step);
});
const it = await theFilm();
const [cx, cy, cw, ch] = crop;
const cols = Math.min(Number(columns), times.length);
const w = cols * (cw + 2);
const sheet = new Uint8Array(w * Math.ceil(times.length / cols) * (ch + 2));
times.forEach((t, n) => {
  const { pixels } = frame(it, t);
  const [ox, oy] = [(n % cols) * (cw + 2), Math.floor(n / cols) * (ch + 2)];
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) sheet[(oy + y) * w + ox + x] = pixels[(cy + y) * W + cx + x];
});
savePng(out, sheet, w, sheet.length / w, Number(scale));

/** The big type. A line is set in words that rise into place one after another, and leaves the same way. */
import { alpha, at, box, C, clamp, clip, context, ease, fill, paint, solid, span, text, widthOf } from "./draw.js";

/** `words` as in script.mjs: a slash starts a new line and *stars* take the accent colour. */
export function headline(t, words, from, to, { x = 110, y = 190, size = 104, color = C.ink, accent = C.tomato, align = "left", lead = 1.04 } = {}) {
  if (t < from || t > to || !words) return;
  let n = 0;
  words.split(" / ").forEach((row, r) => {
    const plain = row.replaceAll("*", "");
    const width = widthOf(plain, size, 900, -size * 0.012);
    let left = align === "center" ? x - width / 2 : x;
    const base = y + r * size * lead;
    solid(`type: ${plain}`, () => fill(box(left, base - size * 0.72, width, size * 0.74), "rgba(0,0,0,0)"));
    let marked = false;
    paint(() =>
      row.split(" ").forEach((word) => {
        if (word.startsWith("*")) marked = true;
        const bare = word.replaceAll("*", "");
        const w = widthOf(`${bare} `, size, 900, -size * 0.012);
        const k = span(t, from + n * 0.07, from + n * 0.07 + 0.42, ease.back) - span(t, to - 0.28 + n * 0.015, to - 0.03 + n * 0.015, ease.in);
        clip(box(left - 12, base - size * 0.95, w + 24, size * 1.24), () => text(bare, left, base + (1 - k) * size * 1.25, size, marked ? accent : color, { weight: 900, spacing: -size * 0.012 }));
        left += w;
        n += 1;
        if (word.endsWith("*")) marked = false;
      }),
    );
  });
}

/** A small plate that names a thing in the picture. It pops in and shrinks away. */
export function plate(t, words, from, to, x, y, { size = 34, color = C.paper, back = C.ink, align = "center", r = 0 } = {}) {
  const k = span(t, from, from + 0.35, ease.back) * (1 - span(t, to - 0.2, to));
  if (k <= 0.01) return;
  const w = widthOf(words, size, 700) + size * 1.1;
  const cx = align === "left" ? x + w / 2 : x;
  at(cx, y, { s: k, r }, () => {
    solid(`type: ${words}`, () => fill(box(-w / 2, -size * 0.82, w, size * 1.6, size * 0.44), back));
    paint(() => text(words, 0, size * 0.33, size, color, { align: "center", weight: 700 }));
  });
}
/** The quiet note that says the example is made up. It has its own small plate, so nothing behind it can hide it. */
export function invented(t, words, from, to, { y = 1036 } = {}) {
  const k = span(t, from, from + 0.3) * (1 - span(t, to - 0.25, to));
  if (k <= 0.01) return;
  const w = widthOf(words, 33, 600);
  alpha(k, () =>
    paint(() => {
      fill(box(92, y - 38, w + 36, 54, 14), C.paper);
      text(words, 110, y, 33, C.ink, { weight: 600 });
    }),
  );
}
export { clamp, context };

/**
 * What there is to hear and when, worked out from the same story the picture is drawn from: pencil strokes while
 * something is being drawn, the brush, doors, things picked up and put down, feet, the dog. sound.py makes the noises.
 *
 * Each cue is { kind, t, long, pan, gain }: pan is -1 (left edge of the picture) to 1, gain falls off out of sight.
 */
import { ARCHES, CLOCK, DOOR, GATE, LANE } from "./stage/place.js";
import { world } from "./stage/world.js";

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export function cues(film) {
  const { s, T, length } = film;
  const list = [];
  /** Where on the screen a place in the drawing is: 0 in the middle, 1 at the right-hand edge. */
  const across = (x, z, t) => {
    const cam = film.camera(t);
    return ((x + 0.45 * z - cam.x) * cam.zoom) / 960;
  };
  const cue = (kind, t, x, z = LANE, { long = 0, gain = 1, always = false } = {}) => {
    const p = across(x, z, t);
    const near = always ? 1 : clamp((1.35 - Math.abs(p)) / 0.35);
    if (near > 0 && t >= 0 && t < length) list.push({ kind, t, long, pan: clamp(p * 0.6, -0.6, 0.6), gain: gain * near });
  };

  // The pencil: whatever stands still in the drawing, while it is drawn and in the picture; and the rubber.
  for (const g of world(T)) {
    const [x0, , x1] = g.pen.box;
    const at = g.from + g.long / 2;
    const cam = film.camera(at);
    const half = 960 / cam.zoom;
    if (x1 > cam.x - half && x0 < cam.x + half) cue("pencil", g.from, clamp((x0 + x1) / 2, cam.x - half, cam.x + half), 0, { long: g.long, always: true });
    if (g.gone) cue("rubber", g.gone[0], (x0 + x1) / 2, 0, { long: g.gone[1] });
  }
  for (const [t, long] of [[s("name", -0.25), 1.5], [s("name", 1), 1.5], [s("address", -0.1), 0.9]]) cue("pencil", t, 915, 0, { long, always: true });

  // The paint.
  for (const t of film.heard.dips) cue("dip", t, film.zach.at(t).x);
  for (const { t, long, x } of film.heard.strokes) cue("brush", t, x, LANE, { long });

  // Doors, bars and the gate.
  for (const d of film.doors) for (const [a, b] of d.open.spans) {
    cue("creak", a - 0.33, d.x, DOOR.near);
    if (b < length) cue("shut", b + 0.36, d.x, DOOR.near);
  }
  film.bars.forEach((bar, i) => bar.spans.forEach(([a, b]) => {
    cue("lift", a - 0.28, ARCHES[i].x);
    if (b < length) cue("drop", b + 0.32, ARCHES[i].x);
  }));
  cue("creak", film.opens + 0.42, GATE.x);

  // Hands.
  for (const thing of film.things) thing.keys.slice(1).forEach((key, n) => {
    const before = thing.keys[n];
    if (thing.id === "brush" || !(key.actor || before.actor)) return;
    const at = thing.at(key.t) ?? thing.at(key.t - 0.02);
    if (!at) return;
    const kind = thing.id.startsWith("note") ? (key.actor ? null : "throw") : key.actor ? "take" : "put";
    if (kind) cue(kind, key.t, at.x, at.z);
  });
  for (const r of film.replies) cue("letter", r.lands, 1125);
  cue("put", film.onCart, film.kiosk.at(film.onCart).x);

  // Feet: one tap each time a foot comes down.
  for (const who of film.people) {
    let was = null;
    for (let t = 0; t < length; t += 1 / 60) {
      const p = who.at(t);
      const step = Math.floor(p.phase * 2);
      if (was !== null && step !== was && p.speed > 40 && who.visible(t)) cue({ zach: "boot", watchdog: "paw" }[who.id] ?? "tin", t, p.x, p.z);
      was = step;
    }
  }

  // The clock, the checks, the hammer, the light and the dog.
  cue("ring", film.rung, CLOCK.x);
  for (const key of ["app", "fix"]) film.passed.forEach((p, i) => p[key] < length && cue("pass", p[key], ARCHES[i].x, LANE, { long: i }));
  cue("stuck", film.broke, ARCHES[4].x);
  for (let n = 0; n < 3; n++) cue("knock", film.mend + (n * Math.PI) / 11 + 0.02, ARCHES[4].x);
  cue("out", film.outAt, film.kiosk.at(film.outAt).x);
  cue("on", film.onAt, film.kiosk.at(film.onAt).x);
  film.look.forEach((t, i) => cue("looked", t + 0.45, film.dog.at(t).x, LANE, { long: i }));
  for (const { from, to } of film.heard.barks) {
    // The same rhythm as its jaw.
    for (let n = 0; ; n++) {
      const t = (Math.PI / 2 + n * 2 * Math.PI) / 15;
      if (from + t > to) break;
      if ((t * 1.6) % 1 < 0.62) cue("bark", from + t - 0.03, film.dog.at(from + t).x);
    }
  }
  return list.sort((a, b) => a.t - b.t).map((c) => ({ ...c, t: +c.t.toFixed(3), long: +c.long.toFixed(3), pan: +c.pan.toFixed(2), gain: +c.gain.toFixed(2) }));
}

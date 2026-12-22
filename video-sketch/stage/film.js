/* global window, document */
/** Draws the film: `window.start(data)` sets it up, `window.seek(second)` draws one frame. */
import { direct } from "./beats.js";
import * as cast from "./cast.js";
import { compositor } from "./gl.js";
import { at, lerp, paint, part, Pen, random, soft } from "./ink.js";
import { letter, width } from "./letters.js";
import { ARCHES, CART, DOOR, GATE, LANE, PAGE } from "./place.js";
import { hash, world } from "./world.js";

const { PI, cos, floor, max, min, sin } = Math;
const canvas = document.getElementById("film");
const show = compositor(canvas);
const layer = () => Object.assign(document.createElement("canvas"), { width: canvas.width, height: canvas.height });
const [ink, wash] = [layer(), layer()];
const [g1, g2] = [ink, wash].map((c) => c.getContext("2d"));

/** A door leaf, hinged at the far post: k is how far it is open, way is the side it swings to. */
function doorLeaf(pen, x, k, way) {
  const a = (k * PI) / 2;
  const wide = DOOR.far - DOOR.near;
  const end = [x + way * wide * sin(a), DOOR.far - wide * cos(a)];
  const spot = (u, h) => at(lerp(x, end[0], u), h, lerp(DOOR.far, end[1], u));
  const leaf = [spot(0, 4), spot(1, 4), spot(1, DOOR.high - 6), spot(0, DOOR.high - 6)];
  pen.shape(leaf, { w: 3 });
  for (const u of [0.25, 0.5, 0.75]) pen.stroke([spot(u, 8), spot(u, DOOR.high - 10)], { w: 1.5 });
  for (const h of [70, 300]) pen.poly([spot(0.02, h), spot(0.97, h), spot(0.97, h + 26), spot(0.02, h + 26)], { w: 2, over: 0.6 });
  const [kx, ky] = spot(0.86, 172);
  pen.arc(kx, ky, 4.5, 6, 0, 2 * PI, { w: 2.8 });
}
/** The bar of a check, slid up between its posts. */
function bar(pen, a, k, shake) {
  const h = lerp(132, 330, k) + shake;
  const [x0, y0] = at(a.x, h, a.near);
  const [x1, y1] = at(a.x, h, a.far);
  pen.shape([[x0, y0 - 7], [x1, y1 - 6], [x1, y1 + 6], [x0, y0 + 7]], { w: 2.8 });
  for (let i = 0; i < 4; i++) {
    const u = 0.14 + i * 0.22;
    pen.stroke([[lerp(x0, x1, u), lerp(y0, y1, u) + 6], [lerp(x0, x1, u + 0.09), lerp(y0, y1, u + 0.09) - 6]], { w: 4.6 });
  }
}
/** The gate, hinged at its far post; it opens away from the shed. */
function gateLeaf(pen, k) {
  const a = (k * PI) / 2;
  const wide = GATE.far - GATE.near - 4;
  const spot = (u, h) => at(GATE.x + wide * u * sin(a), h, GATE.far - 2 - wide * u * cos(a));
  for (const h of [28, 84, 140]) pen.shape([spot(0, h), spot(1, h), spot(1, h + 19), spot(0, h + 19)], { w: 2.6 });
  for (const u of [0.06, 0.5, 0.94]) pen.shape([spot(u - 0.05, 12), spot(u + 0.05, 12), spot(u + 0.05, 176), spot(u - 0.05, 176)], { w: 2.4 });
  pen.stroke([spot(0.1, 34), spot(0.9, 152)], { w: 3.4 });
}
/** Hatching on the ground under somebody. */
function shadow(pen, wide) {
  const r = random(7);
  for (let i = 0; i < 6; i++) {
    const y = -9 + i * 3.4;
    const w = wide * Math.sqrt(1 - ((i - 2.5) / 3.4) ** 2);
    pen.stroke([[-w * r(0.8, 1) + 6, y], [w * r(0.8, 1) + 8, y - 1]], { w: 1.3, a: 0.8 });
  }
}

/** The lettering of a line in one or two rows. */
function rows(text, size, most) {
  if (width(text, size) <= most) return [text];
  const words = text.split(" ");
  let best = null;
  for (let i = 1; i < words.length; i++) {
    const pair = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
    if ((pair[0].match(/\*/g)?.length ?? 0) % 2) {
      pair[0] += "*";
      pair[1] = `*${pair[1]}`;
    }
    const wide = max(...pair.map((p) => width(p, size)));
    if (!best || wide < best.wide) best = { wide, pair };
  }
  return best.pair;
}

window.start = ({ scenes, address, thumbnail = false }) => {
  const b = direct(scenes);
  const { T, s, e } = b;
  const groups = world(T);
  const lines = scenes.flatMap((scene) => scene.lines);
  const cached = new Map();
  /** A drawing that never changes: made once. */
  const still = (id, make) => {
    if (!cached.has(id)) {
      const pen = new Pen(id.length + id.charCodeAt(0));
      make(pen);
      cached.set(id, pen);
    }
    return cached.get(id);
  };

  /* What is lettered under the drawing, and when. */
  const texts = lines
    .filter((l) => l.screen && !["name", "address"].includes(l.key))
    .map((l, i, all) => {
      const next = lines[lines.indexOf(l) + 1];
      return { ...l, from: l.start + (l.key === "well" ? 1.1 : -0.05), until: min(l.end + 0.9, (next?.start ?? 999) - 0.32), rows: rows(l.screen, 52, 1600), n: i, last: i === all.length - 1 };
    });
  const checks = ["Answers?", "Locked?", "Newest code?", "Email key?"];

  function lettering(t, boil) {
    for (const l of texts) {
      if (t < l.from || t > l.until + 0.3) continue;
      const alpha = 1 - soft((t - l.until) / 0.28);
      if (l.key === "round") {
        const x = [330, 700, 1090, 1540];
        const named = b.look[0] - 0.45;
        const who = still("watchdog", (p) => letter(p, "The watchdog is a scheduled check.", 960, 962, 52, { w: 5.2 }));
        if (t < named + 0.3) paint(g1, g2, who, { k: part(t, l.from, 1.1), boil, a: 1 - soft((t - named) / 0.28), pens: 0.03 });
        checks.forEach((word, i) => {
          const from = [b.look[0] - 0.3, b.look[1] - 0.3, b.look[2] - 0.3, b.look[3] - 0.3][i];
          paint(g1, g2, still(`check ${i}`, (p) => letter(p, word, x[i], 962, 50, { w: 5 })), { k: part(t, from, 0.5), boil, a: alpha });
          const half = width(word, 50) / 2;
          paint(g1, g2, still(`checked ${i}`, (p) => cast.tick(p, x[i] + half + 34, 944, 36, 1, 0, 6)), { k: part(t, from + 0.75, 0.3), boil, a: alpha });
        });
        continue;
      }
      const pen = still(`line ${l.key}`, (p) => l.rows.forEach((row, i) => letter(p, row, 960, l.rows.length > 1 ? 902 + i * 66 : 962, 52, { w: 5.2 })));
      paint(g1, g2, pen, { k: part(t, l.from, min(1.7, 0.35 + l.screen.length * 0.026)), boil, a: alpha, pens: 0.03 });
    }
    // The label, whenever the invented shop or its app is in the picture.
    const label = (from, to) => {
      const k = part(t, from, 0.6);
      if (k > 0 && t < to + 0.4) paint(g1, g2, still("label", (p) => letter(p, "Rosa's story is invented", 84, 1040, 35, { align: 0, w: 3.6 })), { k, boil, a: 1 - soft((t - to) / 0.4) });
    };
    label(1.7, s("look", 1.2));
    label(s("small", 2.2), s("go", 1));
    label(b.add.awning, s("worth", 1.7));
  }

  /** The still for the thumbnail: two agents on their way out with their tools, and Zach with the brush up. */
  const poster = { t: s("tools", 2.72), zach: s("red", 1.75), cam: { x: 62, zoom: 1.08, y: 800 } };

  function frame(second) {
    const t = thumbnail ? poster.t : second;
    const cam = thumbnail ? poster.cam : b.camera(t);
    const { zoom } = cam;
    const boil = floor(t * 8) % 3;
    const thin = zoom ** -0.4;
    for (const g of [g1, g2]) {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalAlpha = 1;
      g.fillStyle = "#000";
      g.fillRect(0, 0, canvas.width, canvas.height);
      g.setTransform(zoom, 0, 0, zoom, 960 - cam.x * zoom, cam.y);
    }
    const [x0, x1] = [cam.x - 960 / zoom, cam.x + 960 / zoom];
    const list = [];
    const live = (z, x, h, depth, draw, k = 1, reach = 400) => {
      const [px, py] = at(x, h, depth);
      if (k <= 0 || px + reach < x0 || px - reach > x1) return;
      const pen = new Pen(3);
      pen.push(px, py);
      draw(pen);
      list.push({ z, pen, k });
    };

    for (const g of groups) {
      const k = part(t, g.from, g.long);
      if (k <= 0) continue;
      const rub = g.gone ? part(t, g.gone[0], g.gone[1]) : 0;
      if (rub >= 1) continue;
      if (g.pen.box[2] < x0 - 20 || g.pen.box[0] > x1 + 20) continue;
      list.push({ z: g.z, pen: g.pen, k, keep: true, rub });
    }
    for (const d of b.doors) {
      const k = d.open(t);
      const a = (k * PI) / 2;
      live(k > 0.5 ? DOOR.far + 2 : DOOR.far - 75 * cos(a), 0, 0, 0, (pen) => doorLeaf(pen, d.x, k, d.open.way(t)), part(t, T.shed + 1.2, 0.8), 9999);
    }
    ARCHES.forEach((a, i) => {
      const jolt = i === 4 && t > b.broke && t < b.mend + 0.7 ? 5 * sin((t - b.broke) * 40) * Math.exp(-(t - b.broke) * 7) : 0;
      live(LANE + 1, 0, 0, 0, (pen) => bar(pen, a, b.bars[i](t), jolt), part(t, T.arches + 0.5 + i * 0.28, 0.6), 9999);
    });
    live(GATE.far - 60, 0, 0, 0, (pen) => gateLeaf(pen, b.gateLeaf(t)), part(t, T.gate + 0.4, 0.8), 9999);

    // The app and its cart.
    const place = b.kiosk.at(t);
    const app = b.app(t);
    if (t > T.reveal - 0.1) live(place.z, place.x - 18 , b.kioskLift(t), place.z, (pen) => {
      if (t < b.lift) shadow(pen, 80);
      cast.stall(pen, { light: app.light, broken: app.broken, tagK: app.lamp > 0 ? t : 0, tagBlank: app.tagBlank });
      cast.stallTop(pen, app);
    });
    const at0 = t < b.roll ? CART.yard : place.x;
    live(place.z > LANE + 1 || t > b.onCart ? place.z + 0.5 : LANE + 0.5, at0 - 18, 0, LANE, (pen) => {
      shadow(pen, 96);
      cast.cart(pen, at0 - CART.yard);
    }, part(t, b.cart.from, b.cart.long));

    // Who is about, with what they hold.
    for (const who of b.people) {
      const seen = who.visible(t);
      if (!seen) continue;
      const pose = who.pose(thumbnail && who.id === "zach" ? poster.zach : t);
      const draw = { zach: cast.zach, rosa: cast.rosa, watchdog: cast.dog }[who.id] ?? cast.agent;
      live(pose.z - 0.5, pose.x, 0, pose.z, (pen) => {
        shadow(pen, who.id === "watchdog" ? 58 : 50);
        draw(pen, pose);
      }, seen[2] ? part(t, seen[0], seen[2]) : 1);
    }
    for (const thing of b.things) {
      const now = thumbnail && /pot|brush/.test(thing.id) ? poster.zach : t;
      const key = thing.key(now);
      if (!key || key.actor) continue;
      const p = thing.at(now);
      if (!p) continue;
      const with_ = p.by?.pose(t);
      live(p.z - 0.7 + thing.nearer, p.x, p.h, p.z, (pen) => thing.draw(pen, now, with_), thing.drawn ? part(t, thing.from, thing.drawn) : 1);
    }
    for (const m of b.marks) if (t >= m.t && t < (m.until ?? 999)) live(m.z, 0, 0, 0, (pen) => m.draw(pen, part(t, m.t, m.long)), 1, 9999);
    for (const r of b.replies) if (t >= r.t) live(r.z, 0, 0, 0, (pen) => r.draw(pen, t), 1, 9999);
    b.extra?.(live, t);

    list.sort((p, q) => q.z - p.z);
    for (const { pen, k, keep, rub } of list) {
      if (rub) {
        // Rubbed out from the top down, with a ragged edge.
        const [bx0, by0, bx1, by1] = pen.box;
        for (const g of [g1, g2]) {
          g.save();
          g.beginPath();
          const edge = lerp(by0 - 60, by1 + 60, rub);
          const n = 14;
          for (let i = 0; i <= n; i++) g.lineTo(lerp(bx0 - 30, bx1 + 30, i / n), edge + (i % 2 ? 70 : -70) * (0.5 + hash(i * 3.1)));
          g.lineTo(bx1 + 40, by1 + 200);
          g.lineTo(bx0 - 40, by1 + 200);
          g.clip();
        }
      }
      paint(g1, g2, pen, { boil, thin, k, keep });
      if (rub) for (const g of [g1, g2]) g.restore();
    }

    // The name across the sky, on the finished page.
    const big = (p, text, y, size, k, o) => {
      p.push(915, y, 0, k);
      letter(p, text, 0, 0, size / k, o);
      p.pop();
    };
    const sky = (id, from, long, make) => paint(g1, g2, still(id, make), { k: part(t, from, long), boil, thin, pens: 0.03 });
    sky("name", s("name", -0.25), 1.5, (p) => big(p, "Autoshed", -1850, 620, 6, { w: 15.5, calm: 2.4 }));
    sky("tagline", s("name", 1.0), 1.5, (p) => big(p, "Small web apps for small businesses", -1540, 172, 3, { w: 6.6 }));
    sky("sky label", s("worth", 1.9), 0.9, (p) => letter(p, "Rosa's story is invented", 4180, 560, 105, { align: 1, w: 8 }));
    sky("address", s("address", -0.1), 0.9, (p) => big(p, address, -1230, 190, 3, { w: 8.6 }));

    for (const g of [g1, g2]) g.setTransform(1, 0, 0, 1, 0, 0);
    if (thumbnail) paint(g1, g2, still("poster", (p) => letter(p, "Agents fetch the tools. *Zach* decides.", 960, 975, 88, { w: 8.6 })), { boil });
    else lettering(t, boil);
    show(ink, wash, cam, PAGE);
  }
  window.seek = frame;
  window.film = b;
  frame(0);
};

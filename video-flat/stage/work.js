/** The critic, Zach's holes, the small test, and the build. */
import * as cast from "./cast.js";
import { cam, DAY, decisionTag, FOUND, hands, onScreen, sign, through } from "./day.js";
import { alpha, at, between, box, C, camera, clamp, deep, disc, ease, fill, flood, keys, line, mix, paint, poly, solid, span, stroke, svg, text, tint, world } from "./draw.js";
import * as props from "./props.js";
import { PLACE, put, STEP, thing, WINDOW, yard } from "./shed.js";
import { headline, invented, plate } from "./type.js";

const { walk } = cast;
/** A place in the yard as a hand place for someone at `w` whose hips are `hip` up. */
export const toHand = (x, y, w, hip) => [x - w.x, y - w.z * STEP + hip];
const HIP = { scout: 62, critic: 40, builder: 40, checker: 34, ops: 42, zach: 104, ruth: 92 };

/**
 * Someone who takes a tool from the shed's wall at `pick`, or hangs it back at `back`. `rest` is where the hand
 * carries it.
 */
export function carrier(t, { who, path, face, tool, pick = -1, back = Infinity, rest, side = -1, turn = 0, light, more = {}, shadow }) {
  const w = walk(t, path, { face });
  const p = PLACE[tool];
  const hip = HIP[who];
  const free = [side * 66, who === "zach" ? -14 : -4];
  const there = toHand(p.x, p.y, w, hip);
  const k = Math.max(between(t, pick - 0.4, pick, pick + 0.1, pick + 0.45), between(t, back - 0.45, back - 0.05, back, back + 0.35));
  const has = t >= pick && t < back;
  const hand = has || k > 0 ? hands(has ? (typeof rest === "function" ? rest(w) : rest) : free, there, k) : null;
  const held = has ? { name: tool, s: 0.93 * (p.s ?? 1), r: turn * (1 - k) + p.r * k, draw: () => (light ? props.lantern(light) : p.draw(null)) } : null;
  return { w, has, thing: put(cast[who], t, { ...w, ...(side < 0 ? { left: hand, other: held } : { right: hand, tool: held }), ...more }, shadow ? { shadow } : {}) };
}

// ---------- the critic ----------

const ROSY = { ground: "#F58CA8", hill: "#FFC6D5" };
const STUMP = -640;
const STANDS = -500;
const GRIP = [-96, -36];
export function criticCamera(t, b, L) {
  return cam(t, [
    [b.down - 0.5, -375, -350, 0.93],
    [b.down + 0.35, -712, -122, 3],
    [L.thin.end + 0.5, -704, -122, 3.12, ease.linear],
  ]);
}
export const windowOnScreen = (c) => [...onScreen(c, WINDOW.x, WINDOW.y), WINDOW.r * c.zoom];
export function bowTie(t, b, L) {
  return onScreen(criticCamera(t, b, L), STANDS, STEP - 82);
}

function card(name, words, color, ok, thin) {
  solid(name, () => {
    fill(box(-74, -27, 148, 26, 5), color);
    paint(() => {
      text(words, -66, -8.5, 14, C.ink, { weight: 800 });
      if (ok > 0) at(60, -14, { s: ok }, () => props.tick(0, 0, 8.5));
      if (thin) text("no links", 66, -8.5, 11.5, C.brick, { weight: 700, align: "right" });
    });
  });
}
export function criticScene(t, b, L) {
  world("the yard at the weighing", () => {
    flood(C.pink);
    const c = criticCamera(t, b, L);
    const start = L.weigh.start;
    camera(c, () => {
      const things = [];
      const n = b.scales;
      const w = walk(t, [[n - 1.15, -330, 0.9], [n - 0.75, -150, 0.45], [n - 0.3, -52, -0.72], [n + 0.12, -52, -0.72], [n + 0.55, -60, 0.35], [n + 0.85, -130, 0.95], [b.down - 0.2, STANDS, 1.27]], { face: (s) => (s < n - 0.5 ? 40 : s < n + 0.2 ? 200 : s < b.down ? -20 : -38) });
      const p = PLACE.scales;
      const gone = t >= n ? ["scales"] : [];
      const score = keys(t, [[b.drops[0], 0], [b.drops[0] + 0.3, 0.32, ease.back], [b.drops[1], 0.32], [b.drops[1] + 0.3, 0.6, ease.back], [b.drops[2], 0.6], [b.drops[2] + 0.4, 0.88, ease.back], [b.keep, 0.88], [b.keep + 0.3, 0], [b.thin, 0], [b.thin + 0.15, 0.2], [b.thin + 0.5, 0.1], [b.away + 0.1, 0.1], [b.away + 0.3, 0]]);
      const standing = [STUMP - STANDS, 40 - 70 - 0.27 * STEP];
      const take = between(t, n - 0.4, n, n + 0.08, n + 0.45);
      const lay = span(t, b.down - 0.35, b.down);
      const off = span(t, b.down + 0.05, b.down + 0.4);
      const sweep = between(t, b.away - 0.35, b.away - 0.05, b.away + 0.25, b.away + 0.6);
      let left = t < n ? (take > 0 ? hands([-58, -30], toHand(p.x, p.y, w, 40), take) : null) : hands(hands(hands(GRIP, toHand(p.x, p.y, w, 40), take), standing, lay), [-64, -26], off);
      if (sweep > 0) left = hands([-64, -26], [-92, -150], sweep);
      const no = between(t, b.shake - 0.1, b.shake + 0.1, b.shake + 0.95, b.shake + 1.15);
      const carried = t >= n && t < b.down;
      things.push(put(cast.critic, t, { ...w, turn: w.turn + Math.sin((t - b.shake) * 13) * 42 * no, left, lid: 0.72 + 0.28 * between(t, b.drops[0] - 0.2, b.drops[0], b.keep, b.thin), look: t > b.down ? -0.5 : 0, lookY: t > b.down ? 0.2 : 0, frown: no * 2, other: carried ? { name: "scales", s: 0.95 * 0.93, draw: () => props.scales(0) } : null }));
      things.push(thing("stump", STUMP, 1, 0, () => {
        fill(box(-66, -70, 132, 72, [10, 10, 4, 4]), C.brown);
        paint(() => fill(disc(0, -68, 62, 9), "#8A5637"));
      }, { shadow: 80 }));
      if (t >= b.down) {
        things.push(thing("scales", STUMP, 1, -70, () => props.scales(score), { s: 0.95 * 0.93 }));
        const panTop = STEP - 70 - (132 - clamp(score) * 9) * 0.95 * 0.93;
        const words = [FOUND[0], FOUND[1], FOUND[2]].map((f) => f.words);
        const leave = span(t, b.keep, b.keep + 0.45, ease.in);
        b.drops.forEach((d, i) => {
          if (t < d - 0.4 || leave >= 1) return;
          const fall = span(t, d - 0.4, d, (k) => k * k);
          const y = mix(panTop - 330, panTop - i * 27, fall) - leave * 330;
          things.push({ z: 1.02 + i * 0.001, draw: () => at(STUMP, y, { r: (1 - fall) * 0.25 * (i % 2 ? 1 : -1) }, () => deep(0.95, 1.05, () => card(`finding ${i + 1}`, words[i], [C.paper, C.gold, C.sky][i], span(t, d + 0.12, d + 0.36, ease.back)))) });
        });
        if (t > b.thin - 0.4 && t < b.away + 0.75) {
          const fall = span(t, b.thin - 0.4, b.thin + 0.05, ease.out);
          const go = clamp((t - b.away) / 0.7);
          const y = mix(panTop - 300, panTop, fall) + go * go * 260 - Math.sin(go * Math.PI) * 26;
          things.push({ z: 1.03, draw: () => at(STUMP - go * 170 + (1 - fall) * 30, y, { r: -go * 2.2 + Math.sin(fall * 7) * 0.2 * (1 - fall) }, () => deep(0.95 + go, 1.05 + go, () => card("the thin idea", "My hunch", C.paper, 0, true))) });
        }
      }
      const open = keys(t, [[start - 0.25, 0], [start + 0.12, 1]]);
      yard({ ...ROSY, open, gone, things, clock: 0.2, face: tint(C.cobalt, C.sky, span(t, start - 0.1, start + 0.5)) });
    });
    headline(t, "The critic scores / *each idea.*", start + 0.1, L.thin.start - 0.3, { y: 180, size: 104, accent: C.brick });
    headline(t, "Thin evidence? / *Drop it.*", L.thin.start, b.zach[0] + 0.5, { y: 180, size: 112, accent: C.brick });
    plate(t, "It only advises", b.advice, b.zach[0] + 0.5, 1590, 425, { size: 44 });
    invented(t, "The ideas are invented.", b.drops[0] - 0.3, b.zach[0] + 0.5);
  });
}

// ---------- Zach's holes ----------

const TAG = { x: 1330, y: 250, s: 3.1 };
export const holeAt = (i) => [TAG.x - 44 * TAG.s, TAG.y + (62 + i * 54) * TAG.s];
export const DOT = [C.mint, C.sky, C.gold];
/** The tag close up. `i` is the hole being made, `from` when the picture starts, `words` the big type. */
export function holeScene(t, i, from, bite, words, until) {
  world(`the ${i + 1}. hole`, () => {
    flood(C.tomato);
    const inn = span(t, from + 0.2, from + 0.95, ease.back);
    const jaw = between(t, bite - 0.14, bite, bite + 0.12, bite + 0.35);
    const [hx, hy] = holeAt(i);
    const S = 2.6;
    const P = 0.85;
    const sway = Math.sin((t - bite) * 9) * 0.02 * Math.exp(-Math.max(0, t - bite) * 4) * (t > bite ? 1 : 0) + (1 - inn) * -0.3;
    const come = span(t, from + 0.35, bite - 0.22, ease.io);
    const away = span(t, bite + 0.35, bite + 0.9);
    const back = Math.max(1 - come, away * 0.55);
    const zx = 330;
    const feet = 1290;
    const [gx, gy] = props.punchGrip(jaw);
    const mid = [hx - 300 * back, hy + 250 * back];
    const nip = (half) => at(0, 0, { sx: -1, sy: 1 }, () => props.punch(jaw, half));
    const place = (fn) => at(...mid, { s: S * P }, fn);
    const grip = (up) => [(mid[0] - zx) / S - gx * P, (mid[1] - feet) / S + 104 + up * gy * P];
    deep(0.4, 0.6, () => solid("punch, lower jaw", () => place(() => nip("bottom"))));
    at(TAG.x, TAG.y - (1 - inn) * 1100, { s: TAG.s, r: sway }, () => deep(0.7, 0.8, () => solid("Zach's tag", () => decisionTag(t >= bite ? i + 1 : i, i, C.tomato, 200))));
    at(zx, feet + (1 - span(t, from + 0.1, from + 0.8, ease.back)) * 900, { s: S }, () =>
      deep(0.9, 1.1, () =>
        cast.zach(t, { dist: 0, going: 0, turn: 34, z: 1, behind: true, left: grip(-1), right: grip(1), bend: 14, brow: jaw, tool: { name: "Zach's punch", s: P, draw: () => at(gx, -gy, {}, () => nip("top")) } }),
      ),
    );
    headline(t, words, from + 0.35, until, { y: 185, size: 128, color: C.paper, accent: C.gold });
  });
}

// ---------- the small test ----------

const FRESH = { ground: "#1FAF85", hill: "#58DBB2" };
const SHOPS = [
  { x: -1540, color: C.gold, roof: C.amber, icon: "hanger" },
  { x: -1840, color: C.pink, roof: C.rose, icon: "scissors" },
  { x: -2140, color: C.paper, roof: C.tomato, icon: "button" },
  { x: -2520, color: C.sky, roof: C.cobalt, icon: "bicycle" },
];
const LINE = -2325;
const POLE = -760;
const CARTS = [-905, -615];
const HIGH = 262;
const MARK = 0.62;

function shop({ color, roof, icon }) {
  fill(box(-125, -230, 250, 230, 8), color);
  fill(svg("M-140 -230 h280 v46 a23 23 0 0 1 -46 0 a24 24 0 0 1 -47 0 a24 24 0 0 1 -47 0 a24 24 0 0 1 -47 0 a24 24 0 0 1 -47 0 a23 23 0 0 1 -46 0z"), roof);
  paint(() => {
    fill(box(28, -138, 74, 138, [8, 8, 0, 0]), C.ink);
    fill(disc(42, -66, 5), C.gold);
    fill(box(-104, -138, 110, 92, 8), C.ink);
    at(-49, -92, { s: 0.62 }, () => {
      if (icon === "hanger") at(0, -30, {}, () => {
        stroke(svg("M0 34 v-14 q14 -4 12 -16 q-3 -12 -14 -8"), C.paper, 8);
        stroke(poly([[-62, 62], [0, 34], [62, 62]]), C.paper, 8);
      });
      else if (icon === "button") {
        fill(disc(0, 0, 42), C.gold);
        for (const [x, y] of [[-12, -12], [12, -12], [-12, 12], [12, 12]]) fill(disc(x, y, 6), C.ink);
      } else if (icon === "scissors") {
        for (const s of [-1, 1]) {
          stroke(disc(s * 18, 26, 13), C.paper, 8);
          stroke(line([s * 11, 15], [-s * 18, -40]), C.paper, 9);
        }
      } else {
        stroke(disc(-24, 14, 20), C.paper, 8);
        stroke(disc(28, 14, 20), C.paper, 8);
        stroke(poly([[-24, 14], [-8, -20], [20, -20], [28, 14]], false), C.paper, 7);
      }
    });
  });
}
function board(w, h, draw) {
  for (const s of [-1, 1]) stroke(line([s * w * 0.32, -20], [s * w * 0.32, 0]), C.ink, 12);
  fill(box(-w / 2, -h - 16, w, h, 18), C.ink);
  paint(draw);
}
function letters(name, color = C.paper) {
  solid(name, () => {
    fill(box(-44, -25, 88, 24, 4), color);
    paint(() => {
      stroke(line([-36, -20], [0, -9], [36, -20]), C.shade, 4);
    });
  });
}
function cart(kind) {
  fill(box(-66, -42, 132, 16, 6), C.ink);
  for (const x of [-42, 42]) fill(disc(x, -14, 14), C.ink);
  paint(() => {
    for (const x of [-42, 42]) fill(disc(x, -14, 5), C.paper);
  });
  at(0, -27, { s: 0.4 }, () => sign(`${kind} sign`, 0, kind, { chosen: 1 }));
}
const stack = (i) => -42 - i * 25;

export function testCamera(t, b, L) {
  return cam(t, [
    [b.note + 0.7, -1300, -270, 1.15],
    [L.mark.start + 0.1, -420, -320, 1],
    [b.pole + 0.5, -420, -320, 1],
    [b.plant, -640, -270, 1.12],
    [b.flag + 0.35, -650, -270, 1.12],
    [b.limits[0] + 0.25, -1615, -240, 0.92],
    [b.carts - 0.35, -1615, -240, 0.92],
    [b.carts + 0.4, -790, -205, 1.62],
  ]);
}
export function flagOnScreen(t, b, L) {
  return onScreen(testCamera(t, b, L), POLE + 24, STEP - HIGH * MARK);
}
export function testScene(t, b, L) {
  world("the street", () => {
    flood(C.mint);
    const from = b.bites[0] + 0.45;
    const pop = (s) => span(t, s, s + 0.5, ease.back);
    camera(testCamera(t, b, L), () => {
      const things = [];
      SHOPS.forEach((one, i) => {
        const k = pop(from + 0.15 + i * 0.12);
        if (k > 0.01) things.push(thing(`shop ${i + 1}`, one.x, 0, 0, () => shop(one), { sx: 1, sy: k, thick: 0.06 }));
      });
      // The page makes room, and the note hops into its place, when the limits are set.
      const webGone = 1 - span(t, b.limits[0] - 0.3, b.limits[0], ease.in);
      if (t > b.web && webGone > 0.01) {
        things.push(thing("web page", -1010, 0.5, 0, () =>
          board(290, 290, () => {
            fill(box(-133, -274, 266, 246, 8), C.paper);
            for (const [i, c] of [C.tomato, C.gold, C.mint].entries()) fill(disc(-118 + i * 20, -290, 6), c);
            text("Tags get", -112, -222, 44, C.ink, { weight: 900 });
            text("lost?", -112, -180, 44, C.tomato, { weight: 900 });
            for (const [i, w] of [200, 224, 150].entries()) fill(box(-112, -160 + i * 24, w * span(t, b.web + 0.35 + i * 0.12, b.web + 0.75 + i * 0.12), 13, 6), C.shade);
            at(-42, -56, { s: pop(b.web + 0.7) }, () => {
              fill(box(-70, -22, 140, 42, 21), C.mint);
              text("Tell me", 0, 9, 25, C.ink, { align: "center", weight: 800 });
            });
          }), { s: pop(b.web) * webGone, shadow: 130 * webGone }));
      }
      // It is out of the way again before the replies are counted.
      const noteGone = 1 - span(t, b.carts - 0.6, b.carts - 0.25, ease.in);
      if (t > b.note && noteGone > 0.01) {
        const ok = pop(b.limits[2]);
        const hop = span(t, b.limits[0] - 0.12, b.limits[0] + 0.32);
        things.push(thing("the note", mix(-1265, -985, hop), 0.5, -Math.sin(hop * Math.PI) * 130, () => {
          board(190, 236, () => {
            fill(box(-81, -238, 162, 208, 6), C.paper);
            text("Hello!", -62, -200, 30, C.ink, { weight: 900 });
            for (let i = 0; i < 4; i++) fill(box(-62, -182 + i * 24, [124, 108, 124, 70][i], 11, 5), C.shade);
            stroke(svg("M-62 -56 q14 -24 24 -4 q10 18 22 -6 q8 -8 16 4"), C.cobalt, 5);
            if (ok > 0) at(52, -196, { s: ok }, () => props.tick(0, 0, 24));
          });
        }, { s: pop(b.note) * mix(1, 1.34, hop) * noteGone, shadow: 90 * noteGone }));
      }
      // Zach fetches the pole, plants it, and slides the flag to the mark.
      const n = b.pole;
      const zw = walk(t, [[n - 1.4, -160, 1.1], [n - 0.9, 20, 0.4], [n - 0.35, 92, -0.72], [n + 0.1, 92, -0.72], [n + 0.55, 40, 0.35], [n + 0.85, -80, 1], [b.plant - 0.15, POLE + 92, 1], [L.send.start + 0.1, POLE + 92, 1], [L.send.start + 0.35, POLE + 130, 1.9], [L.send.start + 1.6, 120, 1.9]], { face: (s) => (s < n - 0.5 ? 30 : s < n + 0.15 ? 150 : s < L.send.start ? -40 : 0) });
      const take = between(t, n - 0.4, n, n + 0.08, n + 0.5);
      const planted = t >= b.plant;
      const grip = 118;
      const mark = keys(t, [[b.plant + 0.1, 0.25], [b.flag, MARK, ease.back]]);
      const carry = [-76, -30];
      let left = null;
      if (t < n) left = take > 0 ? hands([-56, -14], toHand(PLACE.pole.x, PLACE.pole.y - grip, zw, 104), take) : null;
      else if (!planted) left = hands(hands(carry, toHand(PLACE.pole.x, PLACE.pole.y - grip, zw, 104), take), [-92, 104 - grip], span(t, b.plant - 0.3, b.plant));
      else left = hands([-92 + 20, 104 - mark * HIGH], [-60, -14], span(t, b.flag + 0.15, b.flag + 0.5));
      if (t < L.send.start + 1.6) things.push(put(cast.zach, t, { ...zw, left, other: t >= n && !planted ? { name: "marking pole", draw: () => at(0, grip, {}, () => props.pole(0.25, null, HIGH)) } : null }));
      if (planted) things.push(thing("marking pole", POLE, 1, 0, () => props.pole(mark, null, HIGH), { thick: 0.05 }));
      const gone = t >= n ? ["pole"] : [];

      // The limits: a line round the shops, a counted pile, and wording that Zach has passed.
      const drawn = span(t, b.limits[0] - 0.2, b.limits[0] + 0.4);
      const lineOn = { z: -0.09, draw: () => {
        if (drawn <= 0) return;
        paint(() => {
          stroke(line([LINE, -34], [LINE - 30 * drawn, -34 + 165 * drawn]), C.paper, 13);
          stroke(line([LINE, -34], [mix(LINE, SHOPS[0].x + 170, drawn), -34]), C.paper, 9);
        });
      } };
      things.push(lineOn);
      const table = pop(b.limits[1] - 0.35) * (1 - span(t, b.picks[2] + 0.12, b.picks[2] + 0.36, ease.in));
      const T = { x: -1255, z: 1.25, top: -66 };
      if (table > 0.01) things.push(thing("a small table", T.x, T.z, 0, () => {
        fill(box(-105, T.top, 210, 15, 6), C.cobalt);
        for (const x of [-80, 80]) stroke(line([x, T.top + 12], [x, -6]), C.cobalt, 13);
      }, { s: table, shadow: 90 * table }));
      const order = [2, 1, 0];
      const lie = (i) => [T.x + (i - 1) * 62, T.z * STEP + T.top];
      const who = ["scout", "checker", "builder"];
      who.forEach((name, i) => {
        const lay = pop(b.limits[1] + 0.1 + i * 0.13);
        const [ex, ey] = lie(i);
        const env = (nm = `note ${i + 1}`) => props.envelope(nm, 56, C.paper, "heart");
        if (t < b.picks[i] && lay > 0) things.push({ z: T.z + 0.02, draw: () => at(ex, ey, { s: lay }, () => deep(T.z - 0.05, T.z + 0.05, () => env())) });
        if (t < b.limits[1] - 0.6 || t > b.carts + 0.6) return;
        const target = SHOPS[order[i]];
        const door = [target.x + 65, -70];
        const post = b.posts[i];
        const p0 = b.picks[i];
        const lane = 1.72 + i * 0.28;
        const beyond = i === 0 ? [[post + 0.25, door[0] + 62, 0.36], [post + 0.85, LINE + 78, 1.1], [post + 1.6, LINE + 78, 1.1]] : [[post + 0.3, door[0] + 62, 0.36], [post + 1.2, door[0] + 230, 0.9]];
        const wait = [-1105 + i * 142, lane];
        const round = [[[p0 + 0.35, T.x - 185, lane]], [[p0 + 0.42, T.x - 190, lane]], [[p0 + 0.4, ex + 30, lane]]][i];
        const w = walk(t, [[b.limits[1] - 0.5, wait[0] + 560, lane], [b.limits[1] + 0.65, ...wait], [p0 - 0.35, ...wait], [p0 - 0.02, ex + 66, lane], [p0 + 0.1, ex + 40, lane], ...round, [post - 0.12, door[0] + 62, 0.36], ...beyond], { face: -45 });
        const hip = HIP[name];
        const got = t >= p0;
        const posted = t >= post;
        const r = got ? 1 - span(t, p0 + 0.05, p0 + 0.35) : span(t, p0 - 0.35, p0);
        const s = between(t, post - 0.35, post, post + 0.05, post + 0.3);
        const up = [-72, -78];
        let hand = null;
        if (!posted && (got || r > 0)) hand = hands(hands(got ? up : [-64, -4], toHand(ex, ey, w, hip), r), toHand(...door, w, hip), s);
        else if (posted && s > 0) hand = hands([-64, -4], toHand(...door, w, hip), s);
        const oops = i === 0 ? between(t, post + 0.8, post + 0.95, post + 1.4, post + 1.6) : 0;
        things.push(put(name === "builder" ? (a, q) => cast.builder(a, q) : cast[name], t, { ...w, left: hand, hop: oops * 12, other: got && !posted ? { name: `note ${i + 1}`, bare: true, draw: () => env() } : null }));
        if (posted) things.push({ z: 0.08, draw: () => at(...door, {}, () => deep(0.07, 0.09, () => env())) });
      });

      // Replies pile up against the mark.
      const carts = pop(b.carts - 0.2);
      if (t > b.carts - 1.6) {
        const away = b.stop + 0.35;
        const cw = walk(t, [[b.carts - 1.6, -80, 1.4], [b.carts + 0.2, CARTS[0] - 150, 1.4], [b.carts + 0.45, CARTS[0] - 128, 1], [away, CARTS[0] - 128, 1], [away + 1.5, CARTS[0] - 128 - 640, 1]], { face: (s) => (s < away - 0.2 ? 40 : -60) });
        const roll = t < away ? 0 : cw.x - (CARTS[0] - 128);
        const no = between(t, b.stop - 0.5, b.stop - 0.35, b.stop + 0.1, b.stop + 0.25);
        things.push(put(cast.critic, t, { ...cw, turn: cw.turn + Math.sin((t - b.stop) * 13) * 40 * no, right: hands([62, -26], [62, 0], span(t, b.carts + 0.4, b.carts + 0.6)), look: 0.4 }));
        if (carts > 0.01) things.push(thing("first cart", CARTS[0] + roll, 1, 0, () => cart("loaf"), { s: carts, shadow: 70 }));
        if (carts > 0.01) things.push(thing("second cart", CARTS[1], 1, 0, () => cart("scissors"), { s: carts, shadow: 70 }));
        const drop = (when, x, i, name) => {
          if (t < when - 0.35) return;
          const f = span(t, when - 0.35, when, (k) => k * k);
          things.push({ z: 1.01 + i * 0.001, draw: () => at(x, STEP + mix(-640, stack(i), f), { r: (1 - f) * 0.4 * (i % 2 ? 1 : -1) }, () => deep(0.95, 1.05, () => letters(name, i % 3 === 1 ? C.sky : i % 3 === 2 ? C.pink : C.paper))) });
        };
        b.few.forEach((when, i) => {
          drop(when, CARTS[0] + roll, i, `first reply ${i + 1}`);
          drop(when + 0.18, CARTS[1], i, `second reply ${i + 1}`);
        });
        b.enough.forEach((when, i) => drop(when, CARTS[1], i + 2, `second reply ${i + 3}`));
        // The mark, level with the flag, across both piles.
        const dash = span(t, b.carts + 0.3, b.carts + 0.7);
        things.push({ z: 0.9, draw: () => paint(() => {
          for (let x = -210; x < 210; x += 30) if (Math.abs(x + 9) < 210 * dash) fill(box(POLE + x, STEP - HIGH * MARK - 3, 18, 6, 3), C.ink);
        }) });
        const bad = pop(b.stop) * (1 - span(t, b.stop + 1.4, b.stop + 1.6));
        if (bad > 0) things.push({ z: 1.4, draw: () => at(CARTS[0] + roll, STEP - 142, { s: bad }, () => paint(() => props.cross(0, 0, 34))) });
        const good = pop(b.enough[3] + 0.1);
        if (good > 0) things.push({ z: 1.4, draw: () => at(CARTS[1], STEP - 240, { s: good }, () => paint(() => props.tick(0, 0, 36, C.paper))) });
      }
      const open = keys(t, [[n - 1.35, 0], [n - 0.95, 1], [b.plant + 0.2, 1], [b.plant + 0.6, 0]]);
      yard({ ...FRESH, open, gone, things, clock: 0.45 });
    });
    headline(t, "A page. / *A short note.*", L.small.start, L.mark.start - 0.25, { y: 180, size: 112, accent: C.paper });
    headline(t, "Zach sets / *the pass mark.*", L.mark.start + 0.2, b.limits[0] - 0.05, { y: 180, size: 104, accent: C.paper });
    const c = testCamera(t, b, L);
    headline(t, "Zach sets *the limits.*", b.limits[0], L.send.start - 0.2, { y: 180, size: 112, accent: C.paper });
    const names = [["Who", -1840, -300], ["How many", -1255, -335], ["What it says", -985, -455]];
    names.forEach(([words, x, y], i) => i !== 1 && plate(t, words, b.limits[i], L.send.start + 0.1, ...onScreen(c, x, y + (i === 2 ? 75 : 0)), { size: 40 }));
    plate(t, "How many", b.limits[1], L.send.start + 0.1, ...onScreen(c, -1255, 118), { size: 40 });
    headline(t, "Agents send *the notes.*", L.send.start - 0.05, b.carts - 0.15, { y: 180, size: 112, accent: C.paper });
    plate(t, "Pass mark", b.carts + 0.45, b.zach[1] + 0.3, ...onScreen(c, POLE, STEP - HIGH - 30), { size: 40 });
    plate(t, "Replies", b.carts + 0.25, b.zach[1] + 0.3, ...onScreen(c, POLE, STEP + 34), { size: 40 });
    headline(t, "Too few? / *It can stop.*", L.stop.start, b.enough[2] - 0.1, { y: 180, size: 112, accent: C.paper });
    headline(t, "*Enough?*", b.enough[2], b.zach[1] + 0.4, { y: 180, size: 128, accent: C.paper });
    invented(t, "The shops, the page and the note are invented.", b.web, b.zach[1]);
  });
}

// ---------- the build ----------

const SITE = -720;
const UNDER = -1290;
const GATE = -1722;
const LIVE = -2260;
const APP = { w: 300, h: 232 };
/** How near the builders stand: a step in front of the trolley, so they reach over to it and never walk through it. */
const FRONT = 1.34;
export function trolley(roll = 0) {
  fill(box(-164, -40, 328, 16, 7), C.ink);
  for (const x of [-120, 120]) {
    fill(disc(x, -15, 15), C.ink);
    paint(() => {
      fill(disc(x, -15, 6), C.paper);
      at(x, -15, { r: roll / 15 }, () => stroke(line([-10, 0], [10, 0]), "#6E66A8", 3));
    });
  }
}
/** The board of five lamps, middle of its top edge at (0, 0). */
export function checkBoard(states, { pulse = [], r = 44, gap = 150, labels = true, back = C.cobalt } = {}) {
  const w = gap * 5 + 10;
  const h = labels ? r * 3.9 : r * 2.9;
  fill(box(-w / 2, 0, w, h, r * 0.6), back);
  paint(() =>
    states.forEach((state, i) =>
      at((i - 2) * gap, r * 1.45, { s: 1 + (pulse[i] ?? 0) * 0.16 }, () => {
        lampWithRing(state, r, pulse[i] ?? 0);
      }),
    ),
  );
  if (labels) paint(() => props.CHECKS.forEach((name, i) => text(name, (i - 2) * gap, r * 3.5, 34, C.paper, { align: "center", weight: 800 })));
}
function lampWithRing(state, r, k) {
  props.lamp(state, r, { off: tint("#8FA3F7", C.paper, k), ring: C.ink });
}

export function buildCamera(t, b, L) {
  return cam(t, [
    [b.crate + 0.6, -330, -345, 0.95],
    [b.fit + 0.3, -650, -205, 1.4],
    [L.checks.start - 0.7, -650, -205, 1.4],
    [L.checks.start + 0.5, -1330, -318, 1.08],
    [b.gate + 0.25, -1330, -318, 1.08],
    [b.live + 0.1, -2200, -290, 1.12],
  ]);
}
export function badOnScreen(t, b, L) {
  return onScreen(buildCamera(t, b, L), LIVE + 340, STEP - 40 - 116);
}
export function buildScene(t, b, L) {
  world("the building yard", () => {
    flood(C.sky);
    const pop = (s) => span(t, s, s + 0.45, ease.back);
    const c = buildCamera(t, b, L);
    camera(c, () => {
      const things = [];
      const n = b.crate;
      // Two builders fetch the template crate and carry it out between them.
      const carry = [[n - 1.15, -40, 1.1], [n - 0.75, 0, 0.45], [n - 0.55, 6, -0.22], [n - 0.35, 40, -0.72], [n + 0.1, 40, -0.72], [n + 0.36, 0, -0.25], [n + 0.6, 0, 0.32], [n + 0.95, -60, FRONT], [b.set - 0.12, SITE, FRONT]];
      const middle = walk(t, carry, {});
      const lift = between(t, n, n + 0.2, b.set - 0.25, b.set);
      const has = t >= n && t < b.set;
      const spread = 134 + 52 * span(t, b.fit - 0.1, b.fit + 0.25);
      const rolling = walk(t, [[L.checks.start - 0.75, SITE, 1], [L.checks.start + 0.45, UNDER, 1], [b.gate + 0.42, UNDER, 1], [b.live - 0.1, LIVE, 1]]);
      const appX = rolling.x;
      const crateAt = has ? [middle.x, middle.z, mix(-58, -92, lift)] : null;
      const work = between(t, b.fit + 0.5, b.fit + 0.7, L.checks.start - 1, L.checks.start - 0.8);
      const mend = between(t, b.fix - 0.55, b.fix - 0.25, b.fix + 0.1, b.fix + 0.4);
      [-1, 1].forEach((side) => {
        const until = b.set - 0.12;
        let w;
        if (t < L.checks.start - 0.8) {
          w = { ...middle, x: middle.x + side * spread, turn: middle.going > 0.05 || t < n + 0.1 ? middle.turn : side * -40 };
          if (t >= until) w.turn = mix(-80, side * -40, span(t, until, until + 0.4));
        } else if (side > 0) {
          // This one pushes the trolley, and straightens the part that failed.
          w = walk(t, [[L.checks.start - 0.75, SITE + 186 + 24, FRONT], [L.checks.start + 0.45, UNDER + 210, FRONT], [b.fix - 0.75, UNDER + 210, FRONT], [b.fix - 0.35, UNDER + 190, 1.75], [b.fix + 0.25, UNDER + 190, 1.75], [b.gate + 0.2, UNDER + 210, FRONT], [b.gate + 0.42, UNDER + 210, FRONT], [b.live - 0.1, LIVE + 210, FRONT], [b.live + 0.2, LIVE + 210, FRONT], [b.live + 0.55, LIVE + 330, 2.1], [b.live + 1, LIVE + 620, 2.1]], { face: -45 });
        } else w = walk(t, [[L.checks.start - 0.8, SITE - 186, FRONT], [L.checks.start - 0.3, SITE - 300, 1.9], [L.checks.start + 0.7, UNDER - 40, 2.1], [L.checks.start + 1, UNDER - 235, 1.6], [b.gate + 0.3, UNDER - 235, 1.6], [b.live - 0.4, LIVE - 300, 1.9]], { face: 30 });
        const crateTop = crateAt ? crateAt[2] : -58;
        const handle = [side * -(spread - 82), 40 + crateTop - 62];
        const grab = t < n ? span(t, n - 0.35, n - 0.02) : 1 - span(t, b.set, b.set + 0.3);
        const inner = { [side < 0 ? "right" : "left"]: grab > 0 && t < b.set + 0.3 ? hands([side * -64, -4], t < n ? toHand(PLACE.crate.x + side * 80, PLACE.crate.y - 62, w, 40) : handle, grab) : null };
        const tap = work * (Math.sin(t * 17 + side) * 0.5 + 0.5);
        if (work > 0) inner[side < 0 ? "right" : "left"] = hands([side * -64, -4], [side * -72, -90 - tap * 34], work);
        if (side > 0 && t > L.checks.start - 0.7) {
          const pushing = 1 - Math.max(span(t, b.fix - 0.75, b.fix - 0.6) * (1 - span(t, b.gate + 0.1, b.gate + 0.25)), span(t, b.live, b.live + 0.2));
          if (pushing > 0) inner.left = hands([-64, -4], [-52, -20], pushing);
          if (mend > 0) inner.left = hands([-64, -4], toHand(UNDER + 88, STEP - 40 - 40, w, 40), mend);
        }
        const joy = between(t, b.green[4], b.green[4] + 0.1, b.green[4] + 0.6, b.green[4] + 0.7) * Math.abs(Math.sin((t - b.green[4]) * 10)) * 26;
        const sad = between(t, b.red[2], b.red[2] + 0.15, b.fix - 0.9, b.fix - 0.7);
        things.push(put((a, q) => (side < 0 ? cast.builder(a, q) : cast.builder(a, q, "second builder", C.cobalt)), t, { ...w, ...inner, hop: joy + work * tap * 8, squash: sad * 0.08, look: sad * 0.4 }));
      });
      const gone = has || t >= n ? ["crate"] : [];
      if (has) {
        const fromWall = 1 - span(t, n, n + 0.2);
        things.push(thing("template crate", middle.x, middle.z, mix(crateAt[2], PLACE.crate.y - middle.z * STEP, fromWall), () => props.crate(), { s: 0.97 }));
      }
      const roll = appX - SITE;
      if (t > n - 1.6) things.push(thing("trolley", appX - (t >= b.second ? slide(t, b) : 0), 1, 0, () => trolley(roll - slide(t, b)), { shadow: 160 }));
      if (t >= b.set && t < b.fit + 0.02) things.push(thing("template crate", SITE, 1, -40, () => props.crate(), { sx: 0.97 * (1 + 0.1 * Math.sin(clamp((t - b.set) / 0.2) * Math.PI)), sy: 0.97 * (1 - 0.12 * Math.sin(clamp((t - b.set) / 0.2) * Math.PI)) }));
      const code = span(t, b.fit + 0.6, L.checks.start - 0.9, ease.linear);
      const wrong = 0.32 * (1 - span(t, b.fix - 0.12, b.fix + 0.08, ease.back));
      if (t >= b.fit) things.push(thing("Ruth's app", appX - slide(t, b), 1, -40, () => props.app("Ruth's app", { ...APP, code, crooked: t > b.red[0] - 0.4 ? wrong * span(t, b.red[0] - 0.4, b.red[0] - 0.2) : 0, version: t > b.live + 0.3 ? 1 : 0 }), { s: mix(0.52, 1, span(t, b.fit, b.fit + 0.45, ease.back)), bare: true }));

      // The five checks, and the gate they open.
      const state = [0, 1, 2, 3, 4].map((i) => {
        if (t < b.fix - 0.1) return i < 3 ? span(t, b.red[i], b.red[i] + 0.18, ease.back) * (i === 2 ? -1 : 1) : 0;
        return (t < b.fix + 0.1 ? (i < 3 ? (1 - span(t, b.fix - 0.1, b.fix + 0.1)) * (i === 2 ? -1 : 1) : 0) : 0) + span(t, b.green[i], b.green[i] + 0.18, ease.back);
      });
      const pulse = b.names.map((s) => between(t, s - 0.05, s + 0.12, s + 0.3, s + 0.6));
      if (t > L.checks.start - 0.35) {
        const rise = pop(L.checks.start - 0.35);
        things.push(thing("check board posts", UNDER, 0.3, 0, () => {
          for (const x of [-350, 350]) stroke(line([x, -4], [x, -420]), C.navy, 22);
        }, { thick: 0.04, sx: 1, sy: rise }));
        things.push(thing("check board", UNDER, 0.45, -585 * rise, () => checkBoard(state, { pulse }), { thick: 0.05, s: rise }));
        const up = span(t, b.gate, b.gate + 0.4);
        const shake = between(t, b.red[2], b.red[2] + 0.05, b.red[2] + 0.3, b.red[2] + 0.4) * Math.sin(t * 60) * 5;
        things.push(thing("gate", GATE + shake, 1, -up * 298, () => {
          const pass = state[4] > 0.5;
          fill(box(-26, -320, 52, 320, 8), pass ? C.mint : C.tomato);
          paint(() => {
            for (let y = -293; y < -20; y += 62) fill(box(-26, y, 52, 28), C.paper);
            at(0, -186, {}, () => {
              if (pass) return props.tick(0, 0, 50, C.mint);
              fill(disc(0, 0, 50), C.ink);
              fill(disc(0, 0, 42), C.tomato);
              fill(box(-25, -8, 50, 16, 4), C.paper);
            });
          });
        }, { thick: 0.3, sx: 1, sy: rise }));
        things.push(thing("gate post", GATE, 0.25, 0, () => stroke(line([0, -4], [0, -612]), C.ink, 26), { thick: 0.05, sx: 1, sy: rise }));
      }
      // Where live apps stand.
      if (t > b.gate - 0.5) {
        const lit = span(t, b.live - 0.1, b.live + 0.15) * (1 - between(t, b.bad, b.bad + 0.15, b.rolled - 0.15, b.rolled + 0.05));
        const bad = between(t, b.bad, b.bad + 0.15, b.rolled - 0.3, b.rolled);
        things.push(thing("live frame", LIVE, 0.4, 0, () => {
          stroke(poly([[-196, 0], [-196, -390], [196, -390], [196, 0]], false), C.ink, 26);
          const color = bad > 0.5 ? C.tomato : tint("#8FB7CF", C.mint, lit);
          at(0, -400, { s: 1 + 0.12 * Math.sin(clamp((t - b.live + 0.1) / 0.4) * Math.PI) }, () => {
            fill(box(-100, -48, 200, 92, 46), C.ink);
            paint(() => {
              fill(box(-88, -36, 176, 68, 34), color);
              text("Live", 0, 14, 52, C.ink, { align: "center", weight: 900 });
            });
          });
        }, { thick: 0.05 }));
      }
      // A second release comes in, goes bad, and rolls itself back.
      if (t > b.second - 0.75) {
        const come = span(t, b.second - 0.7, b.second - 0.02, ease.out);
        const x = mix(LIVE + 1250, LIVE + 340, come) - slide(t, b);
        const err = t > b.bad ? 1 : 0;
        const jolt = between(t, b.bad, b.bad + 0.04, b.bad + 0.25, b.bad + 0.35) * Math.sin(t * 70) * 6;
        things.push(thing("second trolley", x, 1, 0, () => trolley(x), { shadow: 160 }));
        things.push(thing("the next release", x + jolt, 1, -40, () => props.app("the next release", { ...APP, version: 2, error: err }), { bare: true }));
      }
      const open = keys(t, [[n - 1.3, 0], [n - 0.85, 1], [b.fit + 1, 1], [b.fit + 1.5, 0]]);
      yard({ ...DAY, open, gone, things, clock: 0.62 });
    });
    headline(t, "Agents build / *from a template.*", L.code.start - 0.1, L.checks.start - 0.35, { y: 180, size: 104 });
    if (t < L.checks.start) [["Sign-in", -84], ["Database", 0], ["Payments", 84]].forEach(([words, x], i) => plate(t, words, b.fit + 0.35 + i * 0.22, L.checks.start - 0.85, ...onScreen(c, SITE + x * 1.32, STEP + 20 + (i === 1 ? 32 : 0)), { size: 32 }));
    headline(t, "Five checks, *every change.*", L.checks.start, L.live.start - 0.2, { y: 160, size: 112 });
    headline(t, "One red? *It stays out.*", L.live.start, b.green[0] - 0.1, { y: 160, size: 112 });
    headline(t, "All green? *It goes live.*", b.green[0] + 0.05, L.back.start - 0.25, { y: 160, size: 112 });
    headline(t, "Gone bad? / *It rolls back.*", L.back.start, b.zach[2] + 0.5, { y: 180, size: 100 });
    plate(t, "v1 is back", b.rolled - 0.05, b.zach[2] + 0.5, ...onScreen(c, LIVE, 100), { size: 44, back: C.mint, color: C.ink });
    invented(t, "Ruth's app is invented.", b.fit, b.zach[2] + 0.4);
  });
}
/** How far the row of releases has moved along the live frame. */
function slide(t, b) {
  return 340 * (span(t, b.second, b.second + 0.55) - span(t, b.rolled - 0.6, b.rolled));
}
export { alpha, through };

/** Opening the app, the night it stops answering, the letters, and everything back in its place. */
import * as cast from "./cast.js";
import { cam, decisionTag, FULL, hands, onScreen, TAG_AT, tagToShed, through } from "./day.js";
import { alpha, at, between, box, C, camera, clamp, clip, deep, disc, ease, fill, flood, keys, line, mix, paint, poly, solid, span, stroke, text, tint, widthOf, world } from "./draw.js";
import * as props from "./props.js";
import { outline, PLACE, put, STEP, thing, WINDOW, yard } from "./shed.js";
import { headline, invented, plate } from "./type.js";
import { carrier, checkBoard, toHand } from "./work.js";

const { walk } = cast;
const APPX = -1180;
const FOOT = 96;
const BOARD = -760;
const TRAY = -132;
const SLOT = [APPX + 104, -26];
const BOX = { x: -300, z: 1.3 };
const ZACH = { x: 150, z: 1.6 };
const CARD = { x: 520, y: 190, s: 2.05 };

/** Stars, scattered by the golden ratio and kept out from under the big type. */
const STARS = Array.from({ length: 44 }, (_, i) => [((i * 0.618034) % 1) * 1920, 30 + ((i * 0.754878 + 0.31) % 1) * 560, 2 + (i % 3)]).filter(([x, y]) => (x > 1060 || y > 330) && Math.hypot(x - 1000, y - 170) > 90);

export function nightCamera(t, b, L) {
  return cam(t, [
    [b.shutter - 1.2, APPX + 40, -262, 1.62],
    [b.start.ops - 0.15, APPX + 40, -262, 1.7, ease.linear],
    [b.start.ops + 1.1, -560, -350, 0.82],
    [b.spare + 0.6, -560, -350, 0.82],
    [b.open - 0.1, -985, -262, 1.3],
    [b.fitted + 0.5, -985, -262, 1.3],
    [b.fitted + 1.5, -560, -350, 0.82],
    [b.stow - 0.3, -560, -350, 0.82],
    [b.stow + 0.8, -330, -300, 1],
    [L.most.start - 0.5, -330, -300, 1],
    [L.most.start + 0.6, -390, -340, 0.93],
  ]);
}

function stand(on, openness, b, t, post) {
  for (const x of [-196, 196]) stroke(line([x, -4], [x, -404]), post, 26);
  stroke(line([-196, -404], [196, -404]), post, 26);
  at(0, -414, { s: 1 + 0.12 * Math.sin(clamp((t - b.fitted) / 0.4) * Math.PI) }, () => {
    fill(box(-106, -48, 212, 92, 46), C.ink);
    paint(() => {
      fill(box(-94, -36, 188, 68, 34), tint("#5A529E", C.mint, on));
      text(openness > 0.5 ? "Open" : "Soon", 0, 14, 52, C.ink, { align: "center", weight: 900 });
    });
  });
}
/** The app's plinth, with the settings behind a panel. One slot of the five is empty until the fix goes in. */
function plinth(panel, filled, missing) {
  fill(box(-166, -FOOT, 332, FOOT, 10), C.cobalt);
  paint(() => {
    fill(box(-142, -80, 284, 66, 8), C.ink);
    for (let i = 0; i < 5; i++) {
      at((i - 2) * 52, -26, { s: 0.8 }, () => {
        if (i < 4 || filled) props.part(null, 1);
        else {
          fill(box(-27, -44, 54, 44, 9), "#2E2670");
          if (missing > 0) stroke(box(-27, -44, 54, 44, 9), C.tomato, 6 * missing);
        }
      });
    }
    // The panel turns on its left edge.
    at(-142, 0, { sx: mix(1, 0.1, panel), sy: 1 }, () => {
      fill(box(0, -80, 284, 66, 8), C.sky);
      fill(disc(262, -48, 11), C.ink);
      fill(box(24, -56, 150, 14, 7), "#8FC0E4");
    });
  });
}
function mailbox() {
  stroke(line([0, -4], [0, -70]), C.ink, 15);
  fill(box(-58, -164, 116, 96, [48, 48, 10, 10]), C.sky);
  paint(() => {
    fill(box(38, -138, 20, 52, 5), C.ink);
    fill(box(-48, -112, 60, 10, 5), "#8FC0E4");
  });
}
/** A short report: three lines and a tick. */
function report(ok = 1) {
  fill(box(-34, -88, 68, 88, 6), C.paper);
  paint(() => {
    for (let i = 0; i < 3; i++) fill(box(-24, -76 + i * 15, [44, 48, 30][i], 7, 3), C.shade);
    if (ok) props.tick(0, -18, 12);
  });
}

function sky(t, b, dawn) {
  const s = b.start.ops - 0.15;
  const dark = tint(tint("#17114A", "#3A2A8C", dawn), "#FFB59A", clamp(dawn * 2 - 1));
  flood(dark);
  if (t > s) {
    const stars = span(t, s + 0.7, s + 1.4) * (1 - dawn);
    alpha(stars, () => { for (const [x, y, r] of STARS) fill(disc(x, y, r), C.sky); });
  }
  // The evening is the third hole's gold, and it closes into the moon. One turn of the moon is another night.
  const k = span(t, s, s + 1.05);
  const turn = span(t, b.locked + 0.2, b.dark - 0.05, ease.soft);
  const a = 0.035 + (turn < 0.5 ? turn * 2.6 : (turn - 1) * 2.6);
  const moon = [1035 + Math.sin(a) * 1150, 1300 - Math.cos(a) * 1130];
  fill(disc(mix(960, moon[0], k), mix(540, moon[1], k), mix(FULL / 2, 58, k)), tint(C.gold, C.paper, k * (1 - dawn) * 0.55));
}

export function nightScene(t, b, L) {
  const s = b.start.ops - 0.15;
  const night = span(t, s, s + 1.05);
  const dawn = span(t, b.stow, b.back + 1.4, ease.linear);
  const dark = night * (1 - dawn);
  world("the yard at night", () => {
    sky(t, b, night * dawn);
    const c = nightCamera(t, b, L);
    const things = [];
    const gone = [];
    const post = tint(C.ink, "#6C63D2", dark);
    camera(c, () => {
      const answering = t < b.dark || t > b.fitted + 0.08;
      const on = answering ? 1 : 0;
      const shutter = span(t, b.shutter, b.shutter + 0.6);
      const missing = between(t, b.open + 1, b.open + 1.2, b.fitted - 0.05, b.fitted);
      const flick = t > b.dark - 0.35 && t < b.dark ? (Math.sin(t * 70) > 0 ? 1 : 0) : on;
      things.push(thing("the app's stand", APPX, 0.4, 0, () => stand(on * shutter, shutter, b, t, post), { thick: 0.05 }));
      things.push(thing("plinth", APPX, 0.6, 0, () => plinth(span(t, b.open + 0.55, b.open + 0.95) - span(t, b.fitted + 0.25, b.fitted + 0.6), t >= b.fitted, missing * (0.6 + 0.4 * Math.sin(t * 9))), { thick: 0.06, shadow: 180 }));
      const pop = 1 + 0.06 * Math.sin(clamp((t - b.fitted) / 0.35) * Math.PI);
      things.push(thing("Ruth's app", APPX, 0.6, -FOOT, () => props.app("Ruth's app", { on: flick, w: 300, h: 232, dim: "#241C6B" }), { bare: true, s: pop, thick: 0.06 }));
      if (shutter < 1) things.push(thing("shutter", APPX, 0.8, 0, () => {
        const low = mix(-FOOT - 4, -372, shutter);
        fill(box(-180, -388, 360, low + 388, 6), C.sky);
        paint(() => { for (let y = low - 14; y > -384; y -= 26) stroke(line([-168, y], [168, y]), "#8FC0E4", 5); });
      }, { thick: 0.04 }));

      // Ruth sees it open, then goes home.
      if (t < b.start.ops + 3) {
        const w = walk(t, [[b.shutter - 1.2, APPX + 330, 1.4], [b.start.ops + 0.1, APPX + 330, 1.4], [b.start.ops + 2.9, APPX - 760, 1.4]], { face: -40 });
        const glad = between(t, b.shutter + 0.35, b.shutter + 0.65, b.start.ops - 0.1, b.start.ops + 0.15);
        things.push(put(cast.ruth, t, { ...w, smile: 0.5 + glad, ...(glad > 0 ? { left: hands([-56, -14], [-78, -170], glad), right: hands([56, -14], [70, -150], glad) } : {}) }));
      }

      // The board of checks, small, beside the app.
      const states = b.pass.map((p) => span(t, p, p + 0.18, ease.back) - span(t, b.fitted + 0.9, b.fitted + 1.2));
      const board = 1 - span(t, b.back - 0.55, b.back - 0.05, ease.in);
      if (board > 0.01) things.push(thing("check board posts", BOARD, 0.3, 0, () => {
        for (const x of [-172, 172]) stroke(line([x, -4], [x, -270]), post, 15);
      }, { s: board, thick: 0.04 }));
      if (board > 0.01) things.push(thing("check board", BOARD, 0.42, -296 * board, () => checkBoard(states, { r: 25, gap: 70, labels: false, back: C.cobalt }), { s: board, thick: 0.05 }));
      if (board > 0.01) things.push(thing("tray", BOARD, 0.42, TRAY * board, () => {
        fill(box(-60, 0, 120, 12, 5), C.sky);
        for (const x of [-46, 46]) stroke(line([x, 0], [x, -92]), C.sky, 5);
      }, { s: board, thick: 0.05 }));

      // The checker brings the lantern round.
      const n = b.start.ops - 0.3;
      const red = t >= b.alarm && t < b.well - 0.5;
      const cpath = [[n, -112, -0.72], [n + 0.75, -110, 0.45], [n + 1.05, -170, 1.1], [b.answers - 0.45, APPX + 300, 1.2], [b.alarm + 0.75, APPX + 300, 1.2], [b.alarm + 1.45, APPX + 170, 1.9], [b.alarm + 3.1, APPX - 330, 1.9], [b.fetch + 2.5, APPX - 860, 1.7], [b.fitted + 0.75, APPX - 860, 1.4], [b.well - 0.25, APPX - 295, 1.2], [b.stow + 0.6, APPX - 295, 1.2]];
      const lanternBack = b.back + 0.95;
      if (t >= n && t < b.stow + 0.6) {
        const w = walk(t, cpath, { face: (u) => (u > b.fitted ? 40 : u > b.alarm + 0.4 ? 20 : -40) });
        const look = Math.max(between(t, b.answers - 0.3, b.answers, b.locked + 0.25, b.locked + 0.5), between(t, b.alarm - 0.3, b.alarm, b.alarm + 0.7, b.alarm + 0.9), between(t, b.well - 0.3, b.well, b.well + 1, b.well + 1.3));
        const side = t > b.fitted ? 1 : -1;
        const hand = hands([side * 62, -20], [side * 84, -112], look);
        const tool = { name: "lantern", s: 0.93, r: Math.sin(t * 5) * 0.07, draw: () => {
          paint(() => alpha(dark * 0.9, () => fill(disc(0, 48, 74 + Math.sin(t * 6) * 3), red ? "rgba(255,81,54,0.35)" : "rgba(255,184,28,0.3)")));
          props.lantern(red ? C.tomato : C.gold);
        } };
        const jump = between(t, b.alarm, b.alarm + 0.1, b.alarm + 0.12, b.alarm + 0.3) * 30;
        things.push(put(cast.checker, t, { ...w, hop: jump, ...(side < 0 ? { left: hand, other: tool } : { right: hand, tool }) }));
      }
      if (t >= n && t < lanternBack) gone.push("lantern");

      // The ops agent wakes, fetches the wrench and the spare part, and makes the fix.
      const at1 = APPX + 275;
      const wake = b.alarm + 0.25;
      const o = walk(t, [
        [wake + 0.2, 350, 1], [b.fetch - 0.95, 90, 0.45], [b.fetch - 0.35, 50, -0.72], [b.fetch + 0.12, 50, -0.72], [b.spare - 0.28, -130, -0.72], [b.spare + 0.12, -130, -0.72], [b.spare + 0.38, -92, -0.2], [b.spare + 0.64, -92, 0.4],
        [b.open - 0.15, at1, 1.2], [b.opened + 0.3, at1, 1.2], [b.hung - 0.25, BOARD - 92, 1.2], [b.take + 0.1, BOARD - 92, 1.2], [b.fitted - 0.25, APPX + 25, 1.5], [b.fitted + 0.45, APPX + 25, 1.5],
        [b.stow - 0.95, -120, 0.75], [b.stow - 0.35, 50, -0.72], [b.stow + 0.12, 50, -0.72], [b.stow + 0.6, 45, 0.4], [b.report - 0.3, ZACH.x - 150, ZACH.z], [b.report + 0.4, ZACH.x - 150, ZACH.z],
        [b.letters[0] + 0.1, BOX.x + 160, 1.3], [b.letters[1] + 0.35, BOX.x + 160, 1.3], [b.money - 0.3, ZACH.x - 150, ZACH.z], [b.money + 0.4, ZACH.x - 150, ZACH.z],
        [b.back + 0.35, 60, 0.45], [b.back + 0.62, 90, -0.4], [b.back + 0.95, 250, -0.6], [b.back + 1.2, 330, -0.6],
      ], { face: (u) => {
        const beside = (from, to) => u > from && u < to;
        if (beside(b.fetch - 0.5, b.spare + 0.2) || beside(b.fitted - 0.4, b.fitted + 0.4) || beside(b.stow - 0.5, b.stow + 0.2)) return 180;
        if (beside(b.open - 0.4, b.opened + 0.3)) return -45;
        if (beside(b.report - 0.6, b.report + 0.4) || beside(b.money - 0.5, b.money + 0.5)) return 50;
        if (beside(b.opened + 0.3, b.take + 0.2)) return 35;
        return u > b.report ? -40 : 0;
      } });
      const HIP = 42;
      const reach = (when, x = 0.4) => between(t, when - x, when, when + 0.08, when + 0.45);
      const wrench = t >= b.fetch && t < b.stow;
      const inHand = (t >= b.spare && t < b.hung) || (t >= b.take && t < b.fitted);
      if (wrench) gone.push("wrench");
      if (t >= b.spare) gone.push("part");
      let left = null;
      let right = null;
      let other = null;
      let tool = null;
      const wall = Math.max(reach(b.fetch), reach(b.stow));
      const work = between(t, b.open - 0.1, b.open + 0.1, b.open + 0.6, b.open + 0.85);
      if (wrench || wall > 0) {
        left = hands([-66, -30], toHand(PLACE.wrench.x, PLACE.wrench.y, o, HIP), wall);
        left = hands(left, toHand(APPX + 120 + 63, -48 + 0.6 * STEP, o, HIP), work);
        if (wrench) other = { name: "wrench", s: 0.93, r: mix(-0.2 * (1 - wall), -Math.PI / 2 + Math.sin((t - b.open) * 14) * 0.3, work), draw: () => props.wrench() };
      }
      const partWall = reach(b.spare, 0.3);
      const tray = Math.max(reach(b.hung), reach(b.take, 0.3));
      const fit = reach(b.fitted, 0.35);
      const proud = between(t, b.opened - 0.35, b.opened, b.hung - 0.4, b.hung);
      if (inHand || partWall > 0 || tray > 0 || fit > 0) {
        right = hands([66, -34], toHand(PLACE.part.x, PLACE.part.y, o, HIP), partWall);
        right = hands(right, [82, -118], proud);
        right = hands(right, toHand(BOARD, TRAY + 0.42 * STEP, o, HIP), tray);
        right = hands(right, toHand(SLOT[0], SLOT[1] + 0.6 * STEP, o, HIP), fit);
        if (inHand) tool = { name: "spare part", s: mix(0.93, 0.8, fit), draw: () => props.part() };
      }
      if (t >= b.hung && t < b.take) things.push(thing("spare part", BOARD, 0.5, TRAY - 0.08 * STEP, () => props.part(), { s: 0.93, thick: 0.04 }));

      // The report, the letter it answers, and the letter it hands on.
      const [l0, l1] = b.letters;
      const slide = (l) => mix(BOX.x + 10, BOX.x + 88, span(t, l - 0.35, l));
      const mouth = (l) => toHand(slide(l), BOX.z * STEP - 92, o, HIP);
      const give = (when) => between(t, when - 0.3, when, when + 0.04, when + 0.35);
      const pass = [78, -50];
      if (t > b.stow + 0.5 && t < b.report + 0.4) {
        right = hands([60, -30], pass, give(b.report));
        if (t < b.report) tool = { name: "report", s: 0.8 * span(t, b.stow + 0.5, b.stow + 0.8, ease.back), draw: () => report() };
      }
      if (t > l0 - 0.4 && t < b.reply + 0.35) {
        const has = t >= l0;
        const got = span(t, l0 + 0.1, l0 + 0.5);
        const send = span(t, b.reply - 0.25, b.reply);
        left = hands(hands(hands([-64, -4], mouth(l0), span(t, l0 - 0.35, l0)), [-66, -66], has ? got : 0), [-92, -140], send * (1 - span(t, b.reply, b.reply + 0.35)));
        if (has && t < b.reply) other = { name: "support letter", bare: true, draw: () => {
          props.envelope("support letter", 64, C.paper, "heart");
          const ok = span(t, l0 + 0.6, l0 + 0.85, ease.back);
          if (ok > 0) at(24, -36, { s: ok }, () => paint(() => props.tick(0, 0, 13)));
        } };
      }
      if (t >= b.reply && t < b.reply + 1.2) {
        const k = (t - b.reply) / 1.2;
        things.push({ z: 1.45, draw: () => at(BOX.x + 160 - 92 - k * 1500, 1.3 * STEP - 42 - 140 - Math.sin(k * 2.4) * 260, { r: -0.25 - k * 0.5 }, () => deep(1.4, 1.5, () => { props.envelope("reply", 64, C.paper, "heart"); at(24, -36, {}, () => paint(() => props.tick(0, 0, 13))); })) });
      }
      if (t > l1 - 0.4 && t < b.money + 0.4) {
        const has = t >= l1;
        const swap = span(t, l1 + 0.15, l1 + 0.6);
        const env = { name: "letter about money", bare: true, draw: () => props.envelope("letter about money", 64, C.pink, "money") };
        if (swap < 0.5) {
          left = hands(hands([-64, -4], mouth(l1), span(t, l1 - 0.35, l1)), [0, -40], has ? swap * 2 : 0);
          if (has) other = env;
        } else {
          left = hands([0, -40], [-64, -4], (swap - 0.5) * 2);
          right = hands(hands([0, -40], [62, -44], (swap - 0.5) * 2), pass, give(b.money));
          if (t < b.money) tool = env;
        }
        if (!has) { const w = left; left = w; }
      }
      const inBox = [l0, l1].find((l) => t > l - 0.35 && t < l);
      if (inBox) things.push(thing(inBox === l0 ? "support letter" : "letter about money", slide(inBox), BOX.z - 0.02, -92 + 0.02 * STEP, () => props.envelope(inBox === l0 ? "support letter" : "letter about money", 64, inBox === l0 ? C.paper : C.pink, inBox === l0 ? "heart" : "money"), { bare: true, thick: 0.02 }));
      const mail = span(t, b.report + 0.1, b.report + 0.5, ease.back) * (1 - span(t, b.back - 0.1, b.back + 0.25));
      if (mail > 0) things.push(thing("mailbox", BOX.x, BOX.z, 0, mailbox, { s: mail, thick: 0.05, shadow: 50 * mail }));

      const asleep = 1 - span(t, wake - 0.2, wake);
      const hop = between(t, wake, wake + 0.1, wake + 0.12, wake + 0.25) * 22 + between(t, b.fitted + 0.1, b.fitted + 0.2, b.fitted + 0.22, b.fitted + 0.38) * 20;
      const no = between(t, l1 + 0.1, l1 + 0.2, l1 + 0.6, l1 + 0.75) * Math.sin((t - l1) * 16) * 30;
      if (t > s && t < b.back + 1.2) things.push(put(cast.ops, t, { ...o, turn: o.turn + no, left, right, other, tool, hop, lid: 1 - asleep, squash: asleep * (0.07 + 0.03 * Math.sin(t * 2.2)), look: t > b.hung && t < b.take ? 0.3 : 0 }));

      // Zach comes by in the early morning.
      if (t > b.stow - 0.6) {
        const z = walk(t, [[b.stow - 0.5, 760, 1.6], [b.report - 0.35, ZACH.x, ZACH.z], [b.back + 0.15, ZACH.x, ZACH.z], [b.back + 1.35, -560, 1.7]], { face: (u) => (u < b.back + 0.2 ? -42 : 18) });
        const zPass = [-72, 104 - 42 - 50];
        const read = span(t, b.report + 0.05, b.report + 0.5);
        const away = span(t, l0 - 0.1, l0 + 0.4);
        let zl = null;
        let zr = null;
        let zOther = null;
        let zTool = null;
        const sheet = { name: "report", s: 0.8, draw: () => report() };
        if (t > b.report - 0.35 && away < 0.5) {
          zl = hands(hands(hands([-56, -14], zPass, span(t, b.report - 0.3, b.report)), [-52, -70], t >= b.report ? read : 0), [0, -40], away * 2);
          if (t >= b.report) zOther = sheet;
        } else if (away >= 0.5 && t < b.back + 0.6) {
          zr = hands([0, -40], [62, -34], (away - 0.5) * 2);
          zTool = sheet;
          zl = hands([0, -40], [-56, -14], (away - 0.5) * 2);
        }
        if (t > b.money - 0.35 && t < b.back + 0.6) {
          zl = hands(hands([-56, -14], zPass, span(t, b.money - 0.3, b.money)), [-56, -76], span(t, b.money + 0.05, b.money + 0.45));
          if (t >= b.money) zOther = { name: "letter about money", bare: true, draw: () => props.envelope("letter about money", 64, C.pink, "money") };
        }
        const show = span(t, b.back + 1.3, b.back + 1.75, ease.back);
        if (t >= b.back + 0.6) {
          const put2 = span(t, b.back + 0.6, b.back + 0.95);
          zl = put2 < 1 ? hands([-56, -76], [-30, -20], put2) : show > 0.02 ? hands([-56, -14], [-96, -112], show) : null;
          zr = put2 < 1 ? hands([62, -34], [30, -20], put2) : null;
          if (put2 < 1) {
            zOther = { name: "letter about money", bare: true, draw: () => at(0, 0, { s: 1 - put2 }, () => props.envelope("letter about money", 64, C.pink, "money")) };
            zTool = { ...sheet, s: 0.8 * (1 - put2) };
          } else zOther = show > 0.02 ? { name: "Zach's tag", s: show * 0.86, r: -0.05, draw: () => decisionTag(3, 3, dawnSky(1)) } : null;
        }
        const nod = between(t, b.money + 0.35, b.money + 0.5, b.money + 0.55, b.money + 0.75) * 0.12;
        things.push(put(cast.zach, t, { ...z, left: zl, right: zr, other: zOther, tool: zTool, nod: -nod }));
      }

      // First light: the tools go home. The scout and the critic were out with theirs all night.
      const e = b.back;
      const lensAt = e + 2;
      const scalesAt = e + 2.95;
      if (t < lensAt) gone.push("lens");
      if (t < scalesAt) gone.push("scales");
      if (t > e - 0.7) {
        // Along the front of the shed, in through the middle of the doorway, to the hook, then aside for the next one.
        const inn = (x0, z0, xt, t1, out, deep = -0.6) => [[t1 - 2.7, x0, z0], [t1 - 0.85, -70, 0.47], [t1 - 0.58, -76, -0.3], [t1 - 0.35, xt, -0.72], [t1 + 0.12, xt, -0.72], [t1 + 0.6, out, deep]];
        const wallFace = (t1) => (u) => (u > t1 - 0.6 && u < t1 + 0.15 ? 180 : 0);
        things.push(carrier(t, { who: "scout", path: inn(-1560, 1.3, -112, lensAt, -330), face: wallFace(lensAt), tool: "lens", pick: -1, back: lensAt, rest: [-70, -40], turn: -0.25 }).thing);
        things.push(carrier(t, { who: "checker", path: [[lanternBack - 2.3, -1475, 1.05], ...inn(-1475, 1.05, -104, lanternBack, -385, -0.93).slice(1)], face: wallFace(lanternBack), tool: "lantern", pick: -1, back: lanternBack, rest: [58, -18], side: 1 }).thing);
        const p = PLACE.scales;
        const w = walk(t, inn(-1560, 1.3, -60, scalesAt, 60), { face: wallFace(scalesAt) });
        const k = between(t, scalesAt - 0.4, scalesAt - 0.02, scalesAt, scalesAt + 0.35);
        things.push(put(cast.critic, t, { ...w, left: hands([-96, -36], toHand(p.x, p.y, w, 40), k), other: t < scalesAt ? { name: "scales", s: 0.95 * 0.93, draw: () => props.scales(0) } : null }));
      }
      const open = keys(t, [[n - 0.4, 0], [n + 0.1, 1], [n + 1.4, 1], [n + 2, 0], [wake + 0.1, 0], [wake + 0.6, 1], [b.shut - 0.15, 1], [b.shut + 0.3, 0]]);
      yard({
        ground: tint(tint("#E07A3C", "#3D369C", night), "#7CCB9B", night * dawn * 0.85), hill: tint(tint("#F09A2E", "#241C6B", night), "#C58BC0", night * dawn),
        color: tint(C.tomato, "#7A2350", dark * 0.55), open, gone, things, lit: 1, clock: keys(t, [[b.locked, 0.1], [b.dark, 2.1, ease.linear]]), face: tint(C.sky, "#FFE3A0", dark),
        clockGlow: t > b.alarm - 0.1 ? -between(t, b.alarm, b.alarm + 0.15, b.fitted, b.fitted + 0.3) * (0.75 + 0.25 * Math.sin(t * 9)) : 0,
        glow: 0, built: t < b.shut + 0.35 ? 1 : 1 - span(t, b.shut + 0.35, b.shut + 0.7, ease.linear) * 0.999,
      });
      if (asleep > 0 && t > s) paint(() => {
        for (let i = 0; i < 3; i++) {
          const k = (t * 0.55 + i / 3) % 1;
          alpha(Math.sin(k * Math.PI) * asleep * night, () => text("z", 400 + k * 46 + i * 4, -120 - k * 130, 26 + k * 26, C.paper, { weight: 900 }));
        }
      });
    });
    const big = { y: 170, size: 104, color: C.paper, accent: C.gold };
    headline(t, "Open *to everyone.*", b.shutter - 0.1, b.start.ops - 0.1, { y: 150, size: 112, accent: C.brick });
    headline(t, "A check / *comes round.*", L.round.start + 0.1, L.down.start - 0.1, big);
    plate(t, "It answers", b.answers, L.down.start - 0.1, ...onScreen(c, APPX - 60, -500), { size: 38, back: C.mint, color: C.ink });
    plate(t, "Private pages: locked", b.locked - 0.15, L.down.start - 0.05, ...onScreen(c, APPX + 375, -500), { size: 38, back: C.mint, color: C.ink });
    headline(t, "*No answer.*", b.dark, L.fetch.start - 0.1, { ...big, size: 128, accent: C.tomato });
    headline(t, "Nobody / *has to ask.*", L.fetch.start, b.open - 0.35, big);
    headline(t, "It finds / *the cause.*", b.open, b.opened - 0.55, { ...big, y: 150, size: 96 });
    plate(t, "One setting missing", b.open + 1.15, b.opened - 0.1, ...onScreen(c, SLOT[0] - 60, 78), { size: 34, back: C.tomato });
    headline(t, "It opens / *its own fix.*", b.opened - 0.5, L.pass.start - 0.1, { ...big, y: 150, size: 96 });
    headline(t, "Same five checks. / *Then live.*", L.pass.start, b.fitted + 0.7, { ...big, y: 150, size: 96 });
    headline(t, "*All well.*", b.well - 0.1, b.stow + 0.1, { ...big, size: 128 });
    headline(t, "Zach gets / *a report.*", b.stow + 0.35, L.mail.start - 0.1, big);
    headline(t, "Support mail? / *Answered.*", L.mail.start, b.letters[1] - 0.05, { ...big, size: 92 });
    headline(t, "Money? / *Ask Zach.*", b.letters[1] + 0.1, b.back + 0.1, big);
    headline(t, "Agents do the work. / *Zach decides.*", L.most.start, b.shut + 0.4, { y: 170, size: 90, accent: C.brick });
    invented(t, "Ruth and her app are invented.", b.shutter - 0.6, b.shut + 0.4);
  });
}
const dawnSky = () => "#FFB59A";

/** The shed becomes a tag again, tied to the coat that lost one. */
export function endScene(t, b, L) {
  const from = b.shut + 0.55;
  const k = clamp((t - from - 0.15) / 1);
  const c = nightCamera(t, b, L);
  const at1 = onScreen(c, WINDOW.x, WINDOW.y);
  world("the end", () => {
    const grow = span(t, from, from + 0.8, ease.in);
    through(...at1, Math.max(1, grow * FULL), () => {
      flood(C.gold);
      const down = span(t, from + 0.35, from + 1.1, ease.back);
      const sway = Math.sin((t - from - 1.1) * 2.1) * 0.035 * Math.exp(-Math.max(0, t - from - 1.1) * 0.4);
      at(0, (down - 1) * 1100, {}, () => {
        fill(box(-50, CARD.y - 12, 2020, 18, 9), C.ink);
        at(CARD.x, CARD.y, { s: CARD.s, r: sway }, () => props.coat("Ruth's coat", "coat", C.mint, C.leaf, { blank: 1 - span(t, from + 1.15, from + 1.45), flat: C.amber }));
      });
      headlineCard(t, b);
    });
    const swing = Math.sin((t - from) * 2.6) * 0.05 * Math.exp(-Math.max(0, t - from - 1.1) * 0.5);
    const x = CARD.x + TAG_AT[0] * CARD.s;
    const y = CARD.y + TAG_AT[1] * CARD.s;
    if (k < 1) tagToShed(1 - k, { x, y, r: 0, s: CARD.s }, { points: outline.map(([px, py]) => onScreen(c, px, py)), hole: [...at1, WINDOW.r * c.zoom] }, C.tomato, { holeColor: C.mint, name: "the shed that becomes the tag" });
    else at(x, y, { s: CARD.s, r: swing }, () => props.tag("Ruth's tag", { words: ["Ines", "Mon"], string: 46 * span(t, from + 1.15, from + 1.35), hole: C.leaf }));
  });
}
function headlineCard(t, b) {
  headline(t, "Autoshed", b.title + 0.35, 1e4, { x: 860, y: 480, size: 220 });
  headline(t, "Small web apps / for small businesses.", b.title + 1.1, 1e4, { x: 872, y: 600, size: 68, accent: C.ink });
  const k = span(t, b.address, b.address + 0.45, ease.back);
  if (k > 0) at(872, 800, {}, () => {
    const w = widthOf("autoshed.app", 88, 900) + 90;
    at(w / 2, 0, { s: k }, () => {
      fill(box(-w / 2, -72, w, 144, 72), C.ink);
      paint(() => text("autoshed.app", 0, 28, 88, C.paper, { align: "center", weight: 900 }));
    });
  });
}
export { clip, poly, solid };

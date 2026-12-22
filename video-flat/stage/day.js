/** The first three scenes: Ruth's tags, the tag that becomes the shed, and the scout inside its own lens. */
import * as cast from "./cast.js";
import { alpha, arc, at, between, box, C, camera, clamp, clip, curve, deep, disc, ease, fill, flood, keys, line, mix, paint, poly, solid, span, stroke, svg, text, tint, world } from "./draw.js";
import * as props from "./props.js";
import { outline, PLACE, put, STEP, thing, WINDOW, yard } from "./shed.js";
import { headline, invented, plate } from "./type.js";

const { walk } = cast;
export const VIEW = { atX: 960, atY: 560 };
export const cam = (t, frames) => ({ ...VIEW, x: keys(t, frames.map(([s, x, , , e]) => [s, x, e])), y: keys(t, frames.map(([s, , y, , e]) => [s, y, e])), zoom: Math.exp(keys(t, frames.map(([s, , , z, e]) => [s, Math.log(z), e]))) });
export const onScreen = (c, x, y) => [c.atX + (x - c.x) * c.zoom, c.atY + (y - c.y) * c.zoom];
/** Opens a round hole in what is drawn so far and draws the next scene through it. */
export function through(x, y, r, fn) {
  if (r <= 0) return;
  clip(disc(x, y, r), fn);
}
export const FULL = 2250;

// ---------- Ruth ----------

const RAIL = 452;
export const COATS = [
  { x: 930, kind: "coat", color: C.cobalt, dark: C.navy, who: "Mae", when: "Fri" },
  { x: 1160, kind: "dress", color: C.tomato, dark: C.brick, who: "Otis", when: "Tue" },
  { x: 1382, kind: "coat", color: C.mint, dark: C.leaf, who: "Ines", when: "Mon" },
  { x: 1632, kind: "jacket", color: C.pink, dark: C.rose, who: "Sol", when: "Thu" },
  { x: 1850, kind: "dress", color: C.paper, dark: C.shade, who: "Bea", when: "Fri" },
];
const LOST = 2;
export const TAG_AT = [34, 128];

export function ruthScene(t, b, L) {
  world("Ruth's shop", () => {
    flood(C.gold);
    const c = cam(t, [[0, 960, 560, 1], [L.tags.start - 0.35, 960, 560, 1], [L.tags.start + 1, 1230, 640, 1.42], [b.snap + 0.2, 1262, 640, 1.46], [b.land - 0.2, 960, 560, 1]]);
    camera(c, () => {
      fill(box(-2000, 900, 6000, 1500), C.amber);
      deep(-0.4, -0.3, () =>
        solid("rail", () => {
          for (const x of [800, 1985]) {
            stroke(line([x, RAIL], [x, 912]), C.ink, 14);
            stroke(line([x - 42, 914], [x + 42, 914]), C.ink, 14);
          }
          stroke(line([770, RAIL], [2100, RAIL]), C.ink, 14);
        }),
      );
      const w = walk(t, [[-0.3, 150, 1], [2.05, 730, 1]], { face: 55 });
      const lift = span(t, 1.9, b.hang);
      const S = 1.35;
      const feet = 938;
      const hookX = mix(w.x + 118 * S, COATS[0].x, lift);
      const hookY = mix(feet - 262 * S + Math.sin(w.dist / 24) * 3, RAIL - 2, lift);
      const swing = (i) => Math.sin(t * 1.7 + i * 1.3) * 0.018 + (i === 0 ? Math.sin((t - b.hang) * 6) * 0.07 * Math.exp(-Math.max(0, t - b.hang) * 1.4) * (t > b.hang ? 1 : 0) : 0);
      COATS.forEach((one, i) => {
        const [x, y, z] = i ? [one.x, RAIL - 2, 0] : [hookX, hookY, mix(1.3, 0, lift)];
        at(x, y, { s: 1.14, r: swing(i) }, () =>
          deep(z - 0.1, z + 0.1, () => {
            props.coat(`coat ${i + 1}`, one.kind, one.color, one.dark, { blank: i === LOST ? span(t, b.snap + 0.1, b.snap + 0.7) : 0 });
            if (i === LOST && t >= b.snap) return;
            at(...TAG_AT, { r: Math.sin(t * 2.3 + i) * 0.05 + (i === LOST ? Math.sin(t * 30) * 0.08 * span(t, b.snap - 0.4, b.snap) : 0) - swing(i) }, () =>
              deep(z + 0.1, z + 0.14, () => props.tag(`coat ${i + 1}'s tag`, { words: [one.who, one.when], string: 46 })),
            );
          }),
        );
      });
      const back = span(t, b.hang + 0.1, b.hang + 0.5);
      const shock = span(t, b.snap + 0.25, b.snap + 0.6, ease.back);
      const hand = t < b.hang + 0.1 ? [(hookX - w.x) / S, (hookY - feet) / S + 92 + 8] : [mix((hookX - w.x) / S, mix(50, 40, shock), back), mix((RAIL - feet) / S + 100, mix(-22, -128, shock), back)];
      at(w.x, feet, { s: S }, () => {
        paint(() => fill(disc(0, 2, 64, 11), C.amber));
        deep(0.87, 1.13, () => cast.ruth(t, { ...w, right: hand, left: shock > 0 ? [mix(-52, -40, shock), mix(-22, -128, shock)] : null, smile: 1 - shock * 1.9, bend: 26 }));
      });
      // The loose tag swings down like a leaf and lies on the floor.
      if (t >= b.snap && t < b.rise) {
        const p = lostTag(t, b);
        // It turns over on the way and lands with its writing down, so nobody can read whose coat it was.
        const turned = Math.cos(span(t, mix(b.snap, b.land, 0.35), mix(b.snap, b.land, 0.8)) * Math.PI);
        at(p.x, p.y, { r: p.r, sx: 1.14 * Math.max(0.06, Math.abs(turned)), sy: 1.14 }, () => deep(1.6, 1.7, () => props.tag("the lost tag", { words: turned > 0 ? ["Ines", "Mon"] : [], string: 46 * (1 - span(t, b.snap, b.snap + 0.2)) })));
      }
    });
    headline(t, "Ruth alters clothes.", 0.55, L.tags.start - 0.1, { y: 300, size: 168, accent: C.paper });
    headline(t, "Every job hangs on a paper tag.", L.tags.start, L.lost.start - 0.05, { y: 210, size: 112 });
    headline(t, "Whose coat is this?", b.land - 0.5, b.rise + 0.35, { y: 300, size: 168 });
    invented(t, "Ruth and her shop are invented.", 0.4, b.rise + 0.2);
  });
}
export function lostTag(t, b) {
  const k = clamp((t - b.snap) / (b.land - b.snap));
  const from = [COATS[LOST].x + TAG_AT[0] * 1.14, RAIL - 2 + TAG_AT[1] * 1.14];
  const drop = k * k * (2.2 - 1.2 * k);
  return { x: from[0] + Math.sin(k * 7.4) * 105 * (1 - k * 0.3), y: mix(from[1], 962, drop), r: Math.sin(k * 7.4 + 0.9) * 0.75 * (1 - k) + 1.62 * ease.in(k) };
}

/** From the lost tag to the shed, point by point. `k` 0 is the tag on Ruth's floor, 1 the shed. */
export function tagToShed(k, from, to, color, { name = "the tag that becomes the shed", holeColor = C.amber, lines = 1 } = {}) {
  const small = props.tagPoints(92 * from.s, 150 * from.s, 150 * 0.27 * from.s);
  const r = from.r * (1 - ease.io(clamp(k * 1.5)));
  const grow = ease.io(clamp((k - 0.16) / 0.84));
  const hop = Math.sin(clamp(k * 1.15) * Math.PI) * (from.hop ?? 0);
  const place = ([x, y], i) => {
    const [bx, by] = [from.x + x * Math.cos(r) - y * Math.sin(r), from.y - hop + x * Math.sin(r) + y * Math.cos(r)];
    return [mix(bx, to.points[i][0], grow), mix(by, to.points[i][1], grow)];
  };
  const shape = poly([[0, 1, 2, 3, 4].map((i) => place(small[i], i))][0]);
  solid(name, () => {
    fill(shape, tint(C.paper, color, clamp(k * 1.7 - 0.45)));
    stroke(shape, tint(C.paper, color, clamp(k * 1.7 - 0.45)), 10 * (1 - grow));
    paint(() => {
      const hole = [mix(from.x, to.hole[0], grow), mix(from.y - hop, to.hole[1], grow)];
      fill(disc(...hole, mix(9.2 * from.s, to.hole[2], grow)), tint(holeColor, C.sky, clamp(k * 2 - 0.6)));
      alpha(lines * (1 - clamp(k * 2.4)), () => {
        at(...place([0, 0], 0).map((v, i) => (i ? from.y - hop : from.x)), { r, s: from.s }, () => ["Ines", "Mon"].forEach((word, i) => text(word, 0, 150 * (0.4 + i * 0.24), i ? 28 : 34, i ? C.brick : C.ink, { align: "center" })));
      });
    });
  });
}

// ---------- the yard by day ----------

export const DAY = { ground: "#7CCB9B", hill: "#A8DCF7" };
export const hands = (from, to, k) => [mix(from[0], to[0], k), mix(from[1], to[1], k)];
/** Reaching for a tool on the wall: the hand's place, so that the grip meets the tool exactly. */
export function reachFor(name, w, hip, s = 1) {
  const p = PLACE[name];
  return [(p.x - w.x) / s, (p.y - w.z * STEP) / s + hip];
}

export function shedCamera(t, b, L) {
  return cam(t, [
    [b.stand, 0, -350, 0.93],
    [L.look.start + 1.1, 0, -350, 0.93],
    [L.look.start + 2, -375, -350, 0.93],
    [L.tools.start - 0.5, -375, -350, 0.93],
    [L.tools.start + 0.9, -250, -270, 1.36],
    [L.punch.start - 0.45, -250, -270, 1.36],
    [L.punch.start + 0.7, -840, -108, 1.95],
    [L.trade.start - 0.6, -850, -108, 1.95],
    [L.trade.start + 0.7, -420, -330, 0.98],
    [b.lens + 0.3, -420, -330, 0.98],
    [b.look + 0.75, -210, -330, 1.9, ease.in],
  ]);
}

export function shedScene(t, b, L) {
  const c = shedCamera(t, b, L);
  const k = clamp((t - b.rise) / (b.stand - b.rise));
  const spread = span(t, b.rise + 0.12, b.stand - 0.25, ease.in);
  const lying = lostTag(b.rise, b);
  world("the yard", () => {
    const scenery = () => {
      flood(C.sky);
      camera(c, () => {
        const up = (1 - span(t, b.stand - 0.7, b.stand + 0.1, ease.out)) * 700;
        at(0, up, {}, () => {
          fill(disc(-1500, 260, 900, 620), DAY.hill);
          fill(disc(1250, 330, 1100, 640), DAY.hill);
          fill(box(-6000, -34, 12000, 3000), DAY.ground);
        });
      });
    };
    if (k < 1) {
      through(lying.x, lying.y - 60, spread * FULL, scenery);
      const world2 = ([x, y]) => onScreen(c, x, y);
      const w = onScreen(c, WINDOW.x, WINDOW.y);
      tagToShed(k, { x: lying.x, y: lying.y, r: lying.r, s: 1.14, hop: 210 }, { points: outline.map(world2), hole: [...w, WINDOW.r * c.zoom] }, C.tomato);
      return;
    }
    flood(C.sky);
    camera(c, () => yardByDay(t, b, L));
  });
  const T = (key, from, to, o) => headline(t, o.words, from, to, o);
  headline(t, "Could a small / *web app* help?", b.puff - 0.2, L.who.start - 0.25, { y: 180, size: 108 });
  headline(t, "One developer, / *Zach.* / A crew of agents.", L.who.start - 0.1, L.tools.start - 0.3, { y: 180, size: 100 });
  plate(t, "Columbus, Ohio", L.who.start + 1.7, L.tools.start - 0.3, 110, 460, { align: "left", size: 38 });
  headline(t, "The tools live / in *the shed.*", L.tools.start - 0.05, L.punch.start - 0.2, { x: 90, y: 170, size: 96 });
  headline(t, "Only Zach has / *the punch.*", L.punch.start, L.trade.start - 0.45, { x: 90, y: 190, size: 112 });
  headline(t, "Zach picks / *the trades.*", L.trade.start - 0.05, b.strike - 0.1, { y: 180, size: 112 });
  headline(t, "The scout goes / *on a schedule.*", b.strike, b.look + 0.3, { y: 180, size: 104 });
  invented(t, "Ruth and her app are invented.", b.puff, L.who.start - 0.2);
}

export function sign(name, _x, kind, { chosen = 0, dim = 0 } = {}) {
  solid(name, () => {
    stroke(line([0, -34], [-26, 0]), C.ink, 5);
    stroke(line([0, -34], [26, 0]), C.ink, 5);
    fill(box(-50, 0, 100, 92, 16), tint(chosen ? C.gold : C.paper, DAY.ground, dim * 0.45));
    paint(() => {
      const ink = tint(C.ink, DAY.ground, dim * 0.4);
      if (kind === "scissors") {
        for (const s of [-1, 1]) {
          stroke(disc(s * 15, 66, 10), ink, 7);
          stroke(line([s * 9, 57], [-s * 13, 18]), ink, 8);
        }
      } else if (kind === "loaf") {
        fill(svg("M-30 62 v-20 q-10 -20 14 -22 h32 q24 2 14 22 v20 q0 8 -8 8 h-44 q-8 0 -8 -8z"), ink);
        for (const x1 of [-12, 4, 20]) stroke(line([x1, 32], [x1 - 7, 46]), C.paper, 5);
      } else {
        stroke(disc(-13, 56, 14), ink, 7);
        stroke(disc(21, 56, 14), ink, 7);
        stroke(poly([[-13, 56], [-2, 34], [16, 34], [21, 56]], false), ink, 6);
        stroke(line([-13, 56], [4, 56], [16, 34]), ink, 6);
      }
    });
  });
}

/** Zach's decision tag: three rings, and a hole wherever he has punched. */
export function decisionTag(holes = 0, glow = -1, back = C.sky, string = 0) {
  if (string) stroke(line([0, 0], [0, -string]), C.ink, 5);
  const p = poly(props.tagPoints(150, 236, 56));
  fill(p, C.paper);
  stroke(p, C.paper, 12);
  paint(() => {
    fill(disc(0, 0, 11), back);
    ["Test", "Build", "Open"].forEach((word, i) => {
      const y = 62 + i * 54;
      if (i < holes) fill(disc(-44, y, 17), back);
      else {
        fill(disc(-44, y, 17), [C.mint, C.sky, C.gold][i]);
        stroke(disc(-44, y, 17), C.ink, glow >= i ? 8 : 4);
      }
      text(word, -16, y + 12, 34, C.ink, { weight: 800 });
    });
  });
}

/** The punch in Zach's hand: at his side, or held out to be seen. */
const beltPunch = (show, bite) => ({ name: "Zach's punch", s: 0.42, r: mix(1.2, Math.PI + 0.12, show), draw: () => at(-200, 0, {}, () => props.punch(bite)) });

function yardByDay(t, b, L) {
  const built = clamp((t - b.stand) / 0.9);
  const things = [];
  const out = b.out;
  const open = keys(t, [
    [out - 0.55, 0], [out - 0.05, 1], [L.punch.start + 1.4, 1], [L.punch.start + 2, 0],
    [b.strike + 0.1, 0], [b.strike + 0.55, 1],
  ]);
  const gone = [];

  // Ruth's coat with no tag, then a small app that would have kept its name.
  const leave = 1 - span(t, L.who.start - 0.55, L.who.start - 0.2, ease.in);
  const pop = (from) => span(t, from, from + 0.45, ease.back) * leave;
  if (pop(b.puff) > 0.01) {
    things.push(thing("a coat stand", -985, 0.9, -8, () => {
      stroke(line([0, 0], [0, -372]), C.ink, 9);
      stroke(line([-40, 0], [40, 0]), C.ink, 11);
    }, { s: pop(b.puff) }));
    things.push(thing("Ruth's coat", -985, 1.15, -372 * pop(b.puff) - 14, () => props.coat("coat 3", "coat", C.mint, C.leaf, { blank: 1, flat: C.gold }), { s: pop(b.puff), bare: true, thick: 0.06 }));
  }
  if (pop(b.page) > 0.01) things.push(thing("Ruth's app", -700, 1.1, 0, () => props.app("Ruth's app", { parts: 0, code: span(t, b.page + 0.2, b.page + 1.4, ease.linear), w: 340, h: 256 }), { s: pop(b.page), bare: true, shadow: 150 * pop(b.page) }));

  if (t > out - 0.6 && t < L.trade.start + 0.2) {
    const gate = L.punch.start - 0.55;
    // Everyone waits inside in two files, comes out by the doors two abreast behind Zach, the one with the furthest
    // to go first, and walks off when it is Zach's turn.
    const crew = (row, side, home, z) => {
      const t0 = out + 0.45 + row * 0.62;
      const from = [side * 104, [-0.6, -0.9, -0.6][row]];
      return [
        ...(row === 2 ? [[t0 - 0.55, side * 330, -0.6]] : [[t0 - 0.5, ...from]]),
        [t0, ...from], [t0 + 0.4, side * 104, 0.15], [t0 + 0.75, side * 112, z], [t0 + 0.75 + Math.abs(home - side * 112) / 460, home, z],
      ];
    };
    const zachWalk = walk(t, [[out, 0, -0.3], [out + 0.35, -20, 0.6], [out + 0.75, -90, 1.6], [out + 2.1, -640, 1.6], [L.punch.start - 0.4, -640, 1.6], [L.punch.start + 0.4, -700, 1.6]], { face: 12 });
    const wave = between(t, out + 2.3, out + 2.6, out + 3.6, out + 3.9);
    const show = span(t, L.punch.start + 0.25, L.punch.start + 0.7, ease.back) * (1 - span(t, L.trade.start - 0.5, L.trade.start - 0.12, ease.io));
    const bite = Math.max(...b.rings.map((r) => between(t, r - 0.09, r, r + 0.06, r + 0.2)));
    const lit = b.rings.filter((r) => t >= r).length - 1;
    if (t < L.trade.start) things.push(put(cast.zach, t, {
      ...zachWalk,
      right: hands([62, -30], [118, -92], show),
      tool: beltPunch(show, bite),
      left: wave > 0 ? [mix(-56, -88, wave), mix(-14, -196 + Math.sin(t * 13) * 10, wave)] : show > 0 ? hands([-56, -14], [-96, -108], show) : null,
      other: show > 0.02 ? { name: "Zach's tag", s: show * 0.86, r: -0.05, draw: () => decisionTag(0, lit, C.sky) } : null,
    }));

    const spell = L.tools.start;
    // As the crew is named, each of them gives a little hop in turn, so the row is never quite still.
    const hop = (i) => ({ hop: 26 * Math.sin(Math.PI * clamp((t - L.who.end + 0.75 - i * 0.27) / 0.42)) });
    if (t < gate + 1.2) {
      const exit = (path, i) => [...path, [gate - 0.1, path.at(-1)[1], path.at(-1)[2]], [gate + 1.1, path.at(-1)[1] + 1500 + i * 130, path.at(-1)[2]]];
      const scoutW = walk(t, exit(crew(0, -1, -455, 0.95), 0), { face: (s) => (s > spell ? 60 : 0) });
      things.push(put(cast.scout, t, { ...scoutW, ...hop(0) }));
      things.push(put(cast.critic, t, { ...walk(t, exit(crew(1, -1, -315, 0.62), 1), { face: (s) => (s > spell ? 60 : 0) }), ...hop(1) }));
      things.push(put(cast.builder, t, { ...walk(t, exit(crew(2, 1, 292, 0.95), 2), { face: (s) => (s > spell ? -60 : 0) }), ...hop(3) }));
      things.push(put((s, w) => cast.builder(s, w, "second builder", C.cobalt), t, { ...walk(t, exit(crew(1, 1, 428, 0.62), 3), { face: (s) => (s > spell ? -60 : 0) }), ...hop(4) }));

      // The ops agent fetches the wrench, the checker the lantern.
      const g = b.wrench;
      const opsPath = [...crew(0, 1, 566, 1.35), [g - 2.5, 566, 1.35], [g - 1.15, 140, 1.35], [g - 0.35, 66, -0.72], [g + 0.2, 66, -0.72], [g + 0.75, 104, 0.4], [g + 1.3, 120, 1.5], [g + 1.8, 190, 1.5]];
      const o = walk(t, exit(opsPath, 4), { face: (s) => (s > g - 0.5 && s < g + 0.25 ? 205 : 0) });
      const oReach = between(t, g - 0.4, g, g + 0.1, g + 0.45);
      const hasWrench = t >= g;
      if (hasWrench) gone.push("wrench");
      things.push(put(cast.ops, t, { ...o, ...hop(5), left: hasWrench || oReach > 0 ? hands([-66, -30], reachFor("wrench", o, 42), oReach) : null, other: hasWrench ? { name: "wrench", s: 0.93, r: -0.2 * (1 - oReach), draw: () => props.wrench() } : null }));

      const h = b.lantern;
      const checkPath = [...crew(2, -1, -165, 0.95), [h - 1.35, -165, 0.95], [h - 0.85, -120, 0.35], [h - 0.35, -112, -0.72], [h + 0.2, -112, -0.72], [h + 0.75, -110, 0.45], [h + 1.2, -90, 1.2]];
      const q = walk(t, exit(checkPath, 5), { face: (s) => (s > h - 0.5 && s < h + 0.25 ? 170 : 0) });
      const qReach = between(t, h - 0.4, h, h + 0.1, h + 0.45);
      const has = t >= h;
      if (has) gone.push("lantern");
      const up = span(t, h + 0.8, h + 1.15, ease.back);
      things.push(put(cast.checker, t, { ...q, ...hop(2), right: has || qReach > 0 ? hands([mix(58, 62, up), mix(-18, -108, up)], reachFor("lantern", q, 34), qReach) : null, tool: has ? { name: "lantern", s: 0.93, r: Math.sin(t * 5) * 0.08 * (1 - qReach), draw: () => props.lantern() } : null }));
    }
  }

  // Zach picks a trade; the clock strikes; the scout goes in for the lens.
  if (t > L.trade.start - 0.55) {
    const rise = span(t, L.trade.start, L.trade.start + 0.45, ease.back);
    if (rise > 0.01) things.push(thing("sign rack", -905, 0.6, 0, () => {
      for (const x of [-190, 190]) stroke(line([x, 0], [x, -400]), C.ink, 13);
      stroke(line([-215, -400], [215, -400]), C.ink, 13);
    }, { thick: 0.05, sx: 1, sy: rise }));
    const took = span(t, b.pick, b.pick + 0.35);
    const zw = walk(t, [[L.trade.start - 0.5, -700, 1.6], [L.trade.start, -700, 1.6], [b.pick - 0.25, -760, 1.6], [b.pick + 0.45, -760, 1.6], [b.pick + 1.1, -640, 1.6]], { face: (s) => (s < L.trade.start + 0.1 ? 12 : s < b.pick + 0.3 ? -40 : 45) });
    const hang = (i) => [-905 + (i - 1) * 125, -362];
    ["loaf", "scissors", "bicycle"].forEach((kind, i) => {
      const out = span(t, L.trade.start + 0.3 + i * 0.1, L.trade.start + 0.65 + i * 0.1, ease.back);
      if (out < 0.01 || (i === 1 && t >= b.pick)) return;
      things.push(thing(`${kind} sign`, hang(i)[0], 0.75, hang(i)[1], () => sign(`${kind} sign`, 0, kind, { dim: i === 1 ? 0 : took }), { bare: true, s: out, r: Math.sin(t * 2 + i) * 0.03, thick: 0.05 }));
    });
    const grab = between(t, b.pick - 0.35, b.pick, b.pick + 0.05, b.pick + 0.5);
    const holdUp = span(t, b.pick + 0.7, b.pick + 1.1, ease.back);
    const reach = [(hang(1)[0] - zw.x), hang(1)[1] - 34 + 0.75 * STEP - zw.z * STEP + 104];
    const rest = [mix(-70, -104, span(t, b.pick + 0.3, b.pick + 0.8)), mix(-60, mix(-60, -150, holdUp), span(t, b.pick + 0.3, b.pick + 0.8))];
    const right = t > b.pick + 0.2;
    if (t >= L.trade.start) things.push(put(cast.zach, t, {
      ...zw,
      right: [62, -30],
      tool: beltPunch(0, 0),
      left: t < b.pick + 0.55 ? hands([-66, -40], reach, grab) : null,
      other: t >= b.pick && t < b.pick + 0.55 ? { name: "scissors sign", bare: true, draw: () => at(0, 34, {}, () => sign("scissors sign", 0, "scissors", { chosen: 1 })) } : null,
      ...(right && t >= b.pick + 0.55 ? { left: rest, bend: -10, other: { name: "scissors sign", bare: true, draw: () => at(0, 34, {}, () => sign("scissors sign", 0, "scissors", { chosen: 1 })) } } : {}),
    }));
    const n = b.lens;
    const s = walk(t, [[L.trade.start - 0.3, 760, 0.95], [L.trade.start + 1.8, -330, 0.95], [n - 1.5, -330, 0.9], [n - 1.02, -170, 0.6], [n - 0.4, -112, -0.72], [n + 0.16, -112, -0.72], [n + 0.6, -90, 0.35], [n + 1.05, -130, 1.3]], { face: (u) => (u < L.trade.start + 1.7 ? 0 : u < n - 1.5 ? -50 : u > n - 0.5 && u < n + 0.2 ? 200 : 0) });
    const r = between(t, n - 0.35, n, n + 0.08, n + 0.4);
    const has = t >= n;
    if (has) gone.push("lens");
    const raise = span(t, n + 0.75, n + 1.15, ease.back);
    const hop = between(t, b.strike, b.strike + 0.12, b.strike + 0.14, b.strike + 0.32) * 26;
    things.push(put(cast.scout, t, { ...s, hop, left: has || r > 0 ? hands([mix(-70, -58, raise), mix(-40, -96, raise)], reachFor("lens", s, 62), r) : null, other: has ? { name: "lens", s: 0.93, r: mix(-0.25, 0, Math.max(r, raise)), draw: () => props.lens() } : null }));
  }
  const strike = between(t, b.strike - 0.05, b.strike + 0.1, b.strike + 1.2, b.strike + 1.7);
  yard({ ...DAY, built, open, gone, things, clock: keys(t, [[L.trade.start, 0.72], [b.strike, 1, ease.linear]]), clockGlow: strike });
}
/** Where the scout's lens is on screen when the picture goes into it. */
export function lensOnScreen(t, b, L) {
  const c = shedCamera(t, b, L);
  const s = 0.93;
  const [x, y] = onScreen(c, -130 - 58, 1.3 * STEP - 62 - 96 - 66 * s);
  return { x, y, r: 36 * s * c.zoom };
}

// ---------- inside the lens ----------

const PAGES = [430, 1240, 2050];
export const FOUND = [
  { words: "Lost a tag again", big: ["lost a", "tag again"], date: "3 Nov" },
  { words: "Whose coat is it?", big: ["whose", "coat is it?"], date: "19 Oct" },
  { words: "Tags fall off", big: ["tags", "fall off"], date: "7 Sep" },
];
export function lensScene(t, b, L) {
  world("inside the lens", () => {
    flood(C.cobalt);
    const stop = [0, 1, 2].map((i) => b.finds[i] - 0.28);
    const go = [0, 1, 2].map((i) => b.finds[i] + 0.62);
    const x = (i) => PAGES[i] - 205;
    const path = [[b.look - 0.4, x(0) - 420, 1], [stop[0], x(0), 1], [go[0], x(0), 1], [stop[1], x(1), 1], [go[1], x(1), 1], [stop[2], x(2), 1], [go[2] + 0.1, x(2), 1], [go[2] + 1.6, x(2) + 420, 1]];
    const w = walk(t, path, { face: 50 });
    const c = { atX: 960, atY: 540, x: keys(t, [[b.look, 560], [go[0], 620], [stop[1], 1330], [go[1], 1390], [stop[2], 2130], [go[2] + 1, 2200]]), y: -398, zoom: 1 };
    camera(c, () => {
      fill(box(-3000, 0, 9000, 900), C.navy);
      for (const [i, px] of PAGES.entries()) page(i, px, t, b);
      const S = 1.3;
      const got = b.finds.filter((f) => t >= f + 0.62).length;
      const lift = Math.max(...b.finds.map((f) => between(t, f - 0.4, f - 0.12, f + 0.55, f + 0.8)));
      const near = b.finds.findIndex((f) => t < f + 0.75);
      const which = near < 0 ? 2 : near;
      at(w.x, 34, { s: S }, () => {
        paint(() => fill(disc(0, 2, 66, 11), "rgba(19,14,56,0.35)"));
        // What it has found so far, piled on its hat.
        const bob = Math.abs(Math.sin((w.dist / 148) * 2 * Math.PI)) * 7 * w.going;
        for (let i = 0; i < got; i++) at((i % 2) * 6 - 3, -62 - bob - 142 - i * 15, { s: 0.36, r: (i % 2 ? 1 : -1) * 0.04 }, () => deep(0.76, 0.86, () => solid(`finding ${i + 1}`, () => fill(box(-150, -18, 300, 36, 8), [C.paper, C.gold, C.pink][i]))));
        deep(0.87, 1.13, () =>
          cast.scout(t, {
            ...w,
            right: [mix(72, 104, lift), mix(-44, -118, lift)],
            tool: { name: "lens", s: 2.35, r: mix(0.5, 0.12, lift), draw: () => {
              props.lens();
              if (lift > 0.05) paint(() => clip(disc(0, -66, 34), () => alpha(lift * (1 - Math.max(...b.finds.map((f) => between(t, f, f + 0.12, f + 0.55, f + 0.7)))), () => {
                fill(disc(0, -66, 40), C.paper);
                at(0, -66, { r: -0.12 }, () => FOUND[which].big.forEach((word, i) => text(word, 0, -4 + i * 15, 14, i ? C.tomato : C.ink, { align: "center", weight: 900 })));
              })));
            } },
          }),
        );
      });
      b.finds.forEach((f, i) => {
        if (t < f || t >= f + 0.62) return;
        const grow = span(t, f, f + 0.24, ease.back);
        const fly = span(t, f + 0.4, f + 0.62, ease.in);
        const [x0, y0] = [w.x + 250, -470];
        const [x1, y1] = [w.x + 330, -420];
        const [x2, y2] = [w.x, 34 - (62 + 142 + i * 15) * S];
        at(mix(mix(x0, x1, grow), x2, fly), mix(mix(y0, y1, grow), y2, fly) - Math.sin(fly * Math.PI) * 60, { s: mix(mix(0.5, 1.12, grow), 0.47, fly) }, () => deep(1.35, 1.45, () => props.slip(`finding ${i + 1}`, FOUND[i].words, FOUND[i].date, { w: 350 })));
      });
    });
    headline(t, "Problems, with *links and dates.*", L.read.start - 0.05, b.close + 0.2, { y: 190, size: 108, color: C.paper, accent: C.gold });
    invented(t, "The examples are invented.", L.read.start, b.close + 0.2);
  });
}
function page(i, x, t, b) {
  const pop = span(t, b.finds[i] - 0.9 - (i ? 0 : 1), b.finds[i] - 0.3 - (i ? 0 : 1), ease.back);
  at(x, 0, { s: 1, sy: mix(0.72, 1, pop), sx: 1 }, () =>
    deep(-0.1, 0, () =>
      solid(`page ${i + 1}`, () => {
        fill(box(-300, -640, 600, 640, [26, 26, 0, 0]), C.sky);
        paint(() => {
          const bar = (bx, y, w, color = C.haze, h = 20) => fill(box(bx, y, w, h, 10), color);
          if (i === 0) {
            text("Forum", -260, -572, 52, C.ink, { weight: 900 });
            for (const [y, left, color] of [[-530, 0, C.haze], [-365, 1, C.pink], [-200, 0, C.haze]]) {
              const bx = left ? -170 : -260;
              fill(box(bx, y, 430, 130, 30), color);
              fill(poly([[bx + (left ? 380 : 40), y + 120], [bx + (left ? 420 : 14), y + 156], [bx + (left ? 330 : 90), y + 120]]), color);
              for (const [n, w] of [300, 350, 210].entries()) bar(bx + 34, y + 28 + n * 32, w, C.paper, 16);
            }
          } else if (i === 1) {
            text("Reviews", -260, -572, 52, C.ink, { weight: 900 });
            for (const [r, y] of [-520, -330, -140].entries()) {
              for (let s = 0; s < 5; s++) star(-238 + s * 52, y + 20, 23, s < [2, 1, 3][r] ? C.gold : C.haze);
              for (const [n, w] of [500, 430].entries()) bar(-260, y + 66 + n * 34, w);
            }
          } else {
            text("Trade news", -260, -572, 52, C.ink, { weight: 900 });
            fill(box(-260, -530, 520, 200, 16), C.gold);
            stroke(svg("M-150 -390 q60 -90 130 -30 t170 -40"), C.tomato, 14);
            fill(disc(170, -470, 28), C.paper);
            for (let n = 0; n < 7; n++) for (const s of [0, 1]) bar(-260 + s * 270, -295 + n * 40, n === 6 ? 150 : 250);
          }
        });
      }),
    ),
  );
}
export function star(x, y, r, color) {
  fill(poly(Array.from({ length: 10 }, (_, i) => [x + Math.sin((i * Math.PI) / 5) * (i % 2 ? r * 0.45 : r), y - Math.cos((i * Math.PI) / 5) * (i % 2 ? r * 0.45 : r)])), color);
}
export { arc, curve };

/* The moving: who is where at each moment. seek(t) sets the whole picture from the time alone, so frames can be drawn
   in any order by several pages at once. */
import * as THREE from "three";

import { beats } from "./beats.js";
import { back, clamp, fall, io, makeLook, mix, out, part, rail, soft, track } from "./look.js";
import { build, C, random, X } from "./world.js";

const $ = (id) => document.getElementById(id);
const { PI, abs, cos, exp, hypot, max, min, sin } = Math;

/** A jump from one place to another, `high` above the straight line. */
const leap = (k, from, to, high) => {
  const p = mix(from, to, k);
  return [p[0], p[1] + 4 * high * k * (1 - k), p[2]];
};
/** Rings out like a struck thing: 1 at the hit, then dying swings. */
const ring = (since, speed = 18, fade = 4) => (since < 0 ? 0 : cos(since * speed) * exp(-since * fade));
/** Up and back down once, starting at 0. */
const pulse = (since, length = 0.5) => (since < 0 || since > length ? 0 : sin((since / length) * PI));
const put = (o, p, ry) => {
  o.position.set(...p);
  if (ry !== undefined) o.rotation.y = ry;
};

window.start = async ({ scenes, address, poster = false }) => {
  await Promise.all(
    ["700 64px 'Bricolage Grotesque Variable'", "800 64px 'Bricolage Grotesque Variable'", "600 64px 'Bricolage Grotesque Variable'", "500 64px 'Bricolage Grotesque Variable'", "64px 'Patrick Hand'"].map((f) => document.fonts.load(f, "abcXYZ019?,.")),
  );
  const w = build();
  const look = makeLook(w, $("set"));
  const b = beats(scenes);
  const at = b.at;
  const s = b.start;
  $("card").querySelector("b").textContent = address;

  const rnd = random(8);
  const hang = w.slips.map((_, i) => {
    const angle = (i / w.slips.length) * PI * 1.25 - 0.35;
    const wide = 2 + rnd() * 2.6;
    return { to: [-16.5 + cos(angle) * wide * 1.05, 1.75 + abs(sin(angle)) * wide * 0.85 + rnd() * 0.5, 1.4 + rnd() * 1.6], turn: [(rnd() - 0.5) * 0.5, (rnd() - 0.5) * 0.7, (rnd() - 0.5) * 0.7], sway: rnd() * 6 };
  });
  w.key.rotation.order = "ZYX";
  const goodColour = new THREE.Color(C.good);
  const badColour = new THREE.Color(C.bad);
  const off = new THREE.Color("#000000");

  /* ---------- small movers ---------- */

  const drive = (a, t, x, z, ry, moving = 0) => {
    a.position.set(x, 0, z);
    a.rotation.y = ry;
    a.body.position.y = 0.012 * sin(t * 7 + x) + moving * 0.03 * abs(sin(t * 17));
    a.body.rotation.z = moving * 0.03 * sin(t * 13);
    a.head.rotation.set(0, 0.1 * sin(t * 0.9 + z), 0.05 * sin(t * 1.3 + x));
    for (const wheel of a.wheels) wheel.rotation.z = -(x * cos(ry) - z * sin(ry)) / 0.21;
  };
  const roll = (wagon, x) => {
    wagon.position.set(x, 0, 0);
    wagon.rotation.z = 0;
    for (const wheel of wagon.wheels) wheel.rotation.z = -x / 0.17;
  };
  const speed = (marks, t, ease) => min(1, abs(track(t + 0.05, marks, ease) - track(t - 0.05, marks, ease)) * 4);
  const person = (p, t, spot, ry, lean = 0) => {
    put(p, spot, ry);
    p.rotation.z = lean;
    p.head.rotation.set(0.05 * sin(t * 1.1 + ry), 0.12 * sin(t * 0.7 + spot[0]), 0.04 * sin(t * 1.7));
    p.hands[0].position.set(-0.6, 0.72 + 0.015 * sin(t * 2), 0.16);
    p.hands[1].position.set(0.6, 0.72 + 0.015 * sin(t * 2 + 1), 0.16);
    p.hands[1].visible = true;
  };
  /** Zach's hand puts the key in a door, turns it, and the leaf swings. */
  const unlock = (t, door, when) => {
    const hole = door.localToWorld(door.keyhole.clone());
    const near = [hole.x - 0.8, hole.y + 1.5, hole.z + 0.7]; // over the card, not across it
    const home = [hole.x - 0.42, hole.y, hole.z];
    const k = io(part(t, when - 0.75, when));
    put(w.key, mix(near, home, k));
    w.key.rotation.set(0, (PI / 2) * io(part(t, when + 0.1, when + 0.42)) + 0.5 * (1 - k), PI / 2);
    const gone = part(t, when + 0.62, when + 1);
    if (gone > 0) put(w.key, mix(home, near, io(gone)));
  };
  const swing = (t, door, when) => {
    const since = t - when - 0.55;
    door.leaf.rotation.y = since < 0 ? 0 : 1.42 * back(part(since, 0, 0.95));
  };

  /* ---------- the camera: one take ---------- */

  const camera = rail(
    [
      // time, from x y z, looking at x y z, lens, blur
      [0, -13.6, 5.4, 4.2, -15.4, 5.1, -4.8, 32, 26],
      [at("meet", 0.95), -14.6, 5.6, 6.2, -15.6, 4.75, -4.8, 33, 24],
      [b.hop + 0.85, -17.4, 3.0, 11.2, -17.2, 1.9, 1.6, 34, 20],
      [at("box", 1), -17.0, 3.1, 12.6, -16.6, 2.9, 1.6, 36, 18],
      [b.slam, -16.4, 2.5, 17.2, -14.4, 3.7, 1.6, 36, 14],
      [at("big", 1), -16.8, 2.3, 17.6, -14.6, 3.7, 1.6, 36, 14],
      [at("look", 0.3), -9.6, 3.2, 14.5, -5.5, 2.7, 0, 38, 14],
      [b.caught, 4.9, 3.0, 9.6, 6.0, 2.0, -1.4, 36, 18],
      [at("who", 0.3), 4.6, 2.6, 7.2, 5.4, 1.75, -1.5, 35, 20],
      [at("who", 1), 8.6, 3.1, 9.6, 8.6, 1.75, -1.5, 36, 18],
      [at("key", 0.2), 7.0, 4.2, 14, 9.6, 2.2, -1.2, 37, 14],
      [at("key", 0.56), -2.5, 9.6, 22, 21, 3.0, -1, 36, 5],
      [at("key", 0.68), -2.2, 9.4, 21.4, 21.6, 3.0, -1, 36, 5],
      [at("key", 0.97), 4.9, 2.9, 4.4, 5.2, 2.45, -1.4, 34, 26],
      [s.scout + 0.1, 5.1, 2.9, 4.6, 5.3, 2.5, -1.4, 34, 26],
      [at("wind", 0.12), 6.6, 3.7, 9.6, 7.0, 3.1, -1.8, 36, 14],
      [at("wind", 0.46), 6.8, 3.6, 9.2, 7.1, 3.05, -1.8, 36, 14],
      [b.wind, 7.9, 2.4, 5.4, 7.7, 1.5, -1.7, 34, 24],
      [at("wind", 1), 8.4, 2.6, 6.6, 8.7, 1.8, -1.9, 35, 22],
      [b.sheets[0] + 0.3, 10.2, 2.5, 7.4, 11.0, 2.8, -4.4, 37, 14],
      [b.sheets[1] + 0.3, 13.4, 2.5, 7.4, 14.3, 2.9, -4.4, 37, 14],
      [b.sheets[2] + 0.3, 15.6, 2.7, 7.0, 16.6, 2.6, -3.2, 37, 16],
      [b.strips[0], 14.6, 2.5, 6.0, 15.1, 1.55, 0, 34, 22],
      [at("read", 1), 14.9, 2.5, 5.6, 15.3, 1.5, 0, 34, 22],
      [at("none", 0.35), 13.6, 2.7, 8.4, 13.8, 1.7, 0, 35, 18],
      [at("none", 0.9), 15.0, 2.8, 8.6, 15.9, 1.8, 0, 35, 18],
      [at("doubt", 0.25), 21.4, 3.2, 6.9, 22.3, 2.0, -1.2, 35, 18],
      [at("doubt", 1), 22.4, 3.0, 6.6, 22.9, 1.85, -1.8, 35, 18],
      [at("ask", 0.12), 22.0, 3.4, 8.6, 22.8, 2.55, -2.0, 37, 16],
      [at("ask", 0.85), 22.8, 3.5, 8.8, 23.0, 2.6, -2.0, 37, 16],
      [b.fail - 0.2, 21.0, 3.5, 9.4, 22.0, 2.3, -0.8, 36, 16],
      [b.drop, 21.2, 2.9, 9.4, 22.4, 1.2, -0.2, 36, 16],
      [b.drop + 0.95, 22.2, 0.6, 9.8, 23.2, -1.5, 0.2, 38, 14],
      [at("drop", 1) + 0.35, 24.0, 0.5, 11.4, 24.6, -1.4, 0.2, 38, 12],
      [at("choose", 0.08), 18.8, 3.4, 8.8, 26.2, 2.3, 0.5, 34, 18],
      [b.key1 - 0.2, 20.4, 3.0, 6.8, 26.8, 1.95, 0.9, 32, 22],
      [b.key1 + 0.6, 20.6, 3.0, 6.9, 27.0, 2.0, 0.8, 32, 22],
      [s.test + 0.2, 26.6, 3.4, 8.8, 30.2, 2.3, -1.2, 36, 16],
      [b.page + 0.45, 33.8, 3.1, 5.0, 32.8, 2.35, -3.3, 35, 18],
      [b.early + 0.8, 34.4, 3.1, 4.8, 33.7, 2.25, -3.2, 35, 18],
      [b.notes + 0.6, 30.6, 4.4, 8.6, 30.1, 1.4, 1.9, 34, 20],
      [at("mark", 0.02), 31.2, 4.3, 8.6, 30.5, 1.5, 1.9, 34, 20],
      [at("mark", 0.42), 37.5, 4.7, 3.5, 37.9, 2.75, -2.4, 35, 18],
      [at("mark", 0.98), 37.9, 4.6, 3.2, 37.9, 2.75, -2.4, 35, 18],
      [b.stamps[0] - 0.05, 30.4, 4.3, 8.6, 30.1, 1.5, 1.9, 35, 20],
      [b.stamps[2] + 0.1, 31.0, 4.0, 9.2, 31.2, 2.0, 1.4, 36, 16],
      [at("send", 1) + 0.15, 36.0, 3.8, 9.2, 37.0, 3.7, -3.6, 38, 12],
      [at("stop", 0.2), 36.4, 3.6, 9.4, 37.0, 2.9, -2.0, 38, 13],
      [b.stop, 35.4, 1.6, 11.2, 35.6, 0.9, -0.4, 38, 10],
      [at("stop", 0.85), 35.2, 1.2, 11.6, 35.4, 0.1, 0, 38, 10],
      [at("stop", 1) + 0.25, 34.8, 1.9, 10.6, 35.8, 1.0, -0.2, 37, 12],
      [b.key2 - 0.2, 33.6, 3.2, 7.4, 40.1, 2.3, 0.7, 33, 20],
      [b.key2 + 0.7, 34.8, 3.1, 7.4, 40.8, 2.3, 0.4, 33, 18],
      [at("code", 0.02), 43.0, 3.3, 11.6, 44.8, 2.6, 0, 35, 16],
      [at("code", 0.45), 45.4, 3.3, 10.6, 45.3, 2.55, 0, 35, 18],
      [at("code", 0.95), 46.6, 3.1, 9.6, 45.3, 2.35, 0, 35, 20],
      [b.arches[0], 47.6, 3.7, 13.2, 49.6, 3.6, 0, 38, 12],
      [b.arches[3], 53.6, 3.8, 13.2, 55.2, 3.6, 0, 38, 12],
      [b.taps[0], 57.8, 3.4, 8.4, 57.2, 2.75, 0, 36, 16],
      [b.taps[2], 58.4, 3.4, 8.2, 57.2, 2.8, 0, 36, 16],
      [b.red, 61.0, 4.0, 11.0, 57.9, 3.55, 0, 37, 14],
      [b.fix, 61.4, 3.9, 11.2, 57.9, 3.45, 0, 37, 14],
      [b.again + 0.2, 58.4, 4.0, 13.6, 56.6, 3.1, 0, 37, 11],
      [b.again + 1.15, 58.0, 4.0, 13.8, 58.4, 3.0, 0, 37, 11],
      [at("open", 0.35), 59.2, 4.0, 12.0, 67.2, 3.2, 0, 37, 11],
      [at("open", 0.9), 62.4, 3.6, 10.8, 69.2, 3.55, 0.2, 36, 14],
      // Real life: Nell's app stays out of the picture.
      [at("young", 0.22), 67.7, 3.6, 9.8, 71.9, 2.9, -0.2, 36, 14],
      [at("young", 0.9), 67.9, 3.3, 9.0, 71.8, 2.7, -0.4, 36, 14],
      [at("invite", 0.4), 66.6, 2.6, 4.9, 69.9, 1.8, -0.9, 36, 18],
      [at("invite", 1), 66.8, 2.5, 4.3, 69.9, 1.75, -0.9, 36, 18],
      [at("round", 0.15), 60.6, 4.6, 12.6, 65.8, 2.5, -0.2, 36, 13],
      [at("round", 0.55), 63.2, 3.8, 11.0, 66.8, 3.0, -0.6, 36, 13],
      [at("round", 1), 64.4, 3.5, 10.6, 67.0, 3.1, -0.6, 36, 13],
      [b.bell - 0.1, 63.0, 3.6, 12.2, 65.0, 3.4, -0.2, 37, 13],
      [at("bell", 0.8), 62.4, 3.5, 11.8, 64.2, 3.4, 0, 37, 13],
      [at("earn", 0.05), 61.8, 4.0, 11.8, 63.6, 2.0, 1.0, 37, 13],
      [at("earn", 0.95), 62.4, 4.2, 13.4, 63.8, 1.9, 0.8, 37, 11],
      [at("most", 0.14), 47, 5.4, 26, 42, 0.6, -1, 38, 4],
      [at("most", 0.46), 21, 4.6, 25, 17, 0.4, -1, 38, 4],
      [at("most", 0.84), -9, 5.6, 14, -14.2, 4.2, -4.4, 36, 12],
      [at("most", 1) + 0.2, -13.4, 5.6, 7.4, -15.4, 4.9, -4.8, 34, 18],
      [b.title + 0.45, -14.6, 4.6, 9.8, -15.8, 8.5, -4.8, 38, 12],
      [b.end, -16.6, 4.3, 11.4, -15.9, 9.1, -4.8, 38, 12],
    ],
  );

  const daylight = [
    [0, "gold"],
    [at("look", 0.2), "gold"],
    [at("who", 0.3), "dusk"],
    [at("key", 0.6), "dusk"],
    [at("wind", 0.5), "evening"],
    [at("drop", 0.9), "evening"],
    [at("choose", 0.6), "morning"],
    [s.test + 1, "morning"],
    [at("mark", 0.5), "noon"],
    [b.arches[0], "noon"],
    [at("open", 0.2), "sunset"],
    [at("invite", 0.9), "sunset"],
    [at("round", 0.25), "night"],
    [at("bell", 0.7), "night"],
    [at("earn", 0.55), "dawn"],
    [b.end + 1, "dawn"],
  ];

  /* ---------- who is where ---------- */

  const wagonRuns = {
    nell: [[b.sheets[1], 6.5], [b.strips[0] - 0.1, 15.2], [at("read", 1) + 0.1, 15.2], [at("none", 0.9), 20.4], [at("ask", 0.88), 20.4], [b.fail - 0.75, 25.55], [b.key1 + 0.85, 25.55], [b.page + 0.35, 38.3], [b.key2 + 0.85, 38.3], [at("code", -0.02), 42.4]],
    empty: [[at("read", 0.95), 5.5], [at("none", 0.95), 16.6], [at("doubt", 0.3), 17.5]],
    soot: [[at("ask", 0.78), 12], [b.fail - 0.2, 20.4]],
    ladder: [[at("mark", 0.4), 24], [at("mark", 0.95), 31.85]],
  };
  const appRun = [[b.go, 45], [b.arches[0], X.arches[0], (k) => k * k], [b.arches[3], X.arches[3], (k) => k], [b.arches[3] + 0.75, 57.05, out], [b.again + 0.8, 57.05], [at("open", 0.45), X.app]];
  const scoutRun = [[b.wind + 0.55, 7.7], [b.sheets[0], 11.0], [b.sheets[0] + 0.55, 11.3], [b.sheets[1], 14.2], [b.sheets[1] + 0.55, 14.5], [b.sheets[2], 17.3], [b.end, 17.5]];

  function people(t) {
    const { nell, zach, key } = w;
    /* Nell */
    const roofTop = [-15.95, 3.98, -4.75];
    nell.visible = t < s.scout || t > at("earn", 0.5);
    nell.brush.visible = t < s.scout || t > at("earn", 0.5);
    w.list.visible = t > at("earn", 0.5);
    if (t < s.scout) {
      const hop = part(t, b.hop, b.hop + 0.75);
      const land = ring(t - b.hop - 0.75, 16, 7);
      person(nell, t, leap(soft(hop), roofTop, [-18.9, 0, 1.9], 1.6), track(t, [[b.hop, 0.35], [b.hop + 0.7, 0.5]]));
      nell.scale.set(1 + 0.12 * land, 1 - 0.16 * land, 1 + 0.12 * land);
      const sweep = 0.38 * sin(t * 5.2);
      const lift = io(part(t, b.hop - 0.5, b.hop));
      nell.brush.position.set(...mix([0.95, 1.55 + sweep, 0.35], [0.72, 1.2, 0.3], lift));
      nell.brush.position.x += 0.45 * sin(lift * PI);
      nell.brush.rotation.set(0, 0, -PI * (1 - lift) - 0.12 * lift);
      const spread = 0.5 + 0.5 * io(part(lift, 0.25, 0.7));
      nell.brush.bristles.scale.set(spread, 1, spread);
      // The hand stays on the pole while the brush swings from the chimney to her side.
      const grip = mix(0.3, -0.25, lift);
      const lean = nell.brush.rotation.z;
      nell.hands[1].position.copy(nell.brush.position).add(new THREE.Vector3(-sin(lean) * grip, Math.cos(lean) * grip, 0.02));
      const shrink = part(t, b.slam, b.slam + 0.3);
      nell.head.rotation.x += mix(0, -0.42, io(shrink));
      nell.head.rotation.y += mix(mix(0, 0.5, part(t, b.lid - 0.3, b.lid)), 0.9, shrink);
      if (t > b.slam) nell.position.y += 0.35 * pulse(t - b.slam, 0.35);
    } else if (t < at("round", 0.4)) {
      const inside = io(part(t, b.hatch + 0.25, b.hatch + 1.25));
      const away = io(part(t, at("round", -0.02), at("round", 0.2)));
      const x = mix(mix(73, 68.0, inside), 73, away);
      const walking = pulse(inside, 1) + pulse(away, 1);
      person(nell, t, [x, 0.12 * abs(sin(t * 11)) * walking, -1.05], away > 0 ? PI / 2 : -PI / 2 + 0.7 * soft(part(t, b.hatch + 1.2, b.hatch + 1.6)), 0.05 * sin(t * 11) * walking);
      nell.scale.setScalar(0.98);
      if (inside === 1 && !away) nell.hands[1].position.y += 0.5 + 0.2 * sin(t * 9);
    } else {
      person(nell, t, roofTop, 0.3);
      nell.scale.setScalar(1);
      nell.brush.bristles.scale.setScalar(1);
      nell.brush.position.set(-0.72, 1.25, 0.2);
      nell.brush.rotation.set(0, 0, 0.14 + 0.05 * sin(t * 1.9));
      const cheer = pulse(t - b.address, 0.55) + 0.7 * pulse(t - b.address - 0.6, 0.45);
      nell.brush.position.y += 0.5 * cheer;
      nell.hands[0].position.set(-0.7, 0.98 + 0.5 * cheer, 0.22);
      nell.hands[1].position.set(0.72, 1.0, 0.52);
      put(w.list, [roofTop[0] + 1.05, roofTop[1] + 1.38, roofTop[2] + 0.45], 0.05);
      w.list.rotation.z = -0.06 + 0.02 * sin(t * 1.4);
    }

    /* Zach, and the one key */
    zach.visible = true;
    key.visible = true;
    key.scale.setScalar(1);
    key.hand.visible = false;
    const hold = (local, scale = 0.85, turn = 0) => {
      zach.hands[1].position.set(...local);
      zach.updateMatrixWorld();
      key.position.copy(zach.localToWorld(new THREE.Vector3(...local)));
      key.position.y += 0.02;
      key.rotation.set(0, turn, 0);
      key.scale.setScalar(scale);
    };
    /** The hand away from the key pulls the lever that opens the floor. */
    const pull = (lever, when) => {
      const reach = io(part(t, when - 0.55, when - 0.25)) * (1 - io(part(t, when + 0.5, when + 0.9)));
      lever.arm.rotation.z = 0.75 - 1.5 * soft(part(t, when - 0.22, when));
      // It stands there only while it is needed.
      lever.scale.setScalar(Math.max(0.001, back(part(t, when - 1.5, when - 1.15)) * (1 - io(part(t, when + 0.9, when + 1.2)))));
      lever.visible = t > when - 1.5 && t < when + 1.2;
      lever.updateMatrixWorld();
      zach.updateMatrixWorld();
      const knob = zach.worldToLocal(lever.knob.getWorldPosition(new THREE.Vector3()));
      zach.hands[0].position.lerp(knob, reach);
    };
    const usesHand = (from, to) => t > from && t < to && ((key.hand.visible = true), (zach.hands[1].visible = false));
    for (const lever of w.levers) lever.visible = false;
    if (t < b.pick) {
      const caught = part(t, b.caught - 0.5, b.caught);
      person(zach, t, [4.9, 0.14 * pulse(t - b.caught + 0.2, 0.4), -1.5], 0.35 - 0.7 * (1 - caught));
      zach.hands[0].position.set(...track(t, [[b.caught - 0.6, [-0.6, 0.72, 0.16]], [b.caught, [-0.72, 1.8, 0.4]], [at("who", 0.3), [-0.72, 1.8, 0.4]], [at("who", 0.5), [-0.5, 0.78, 0.5]], [at("wind", 0.02), [-0.5, 0.78, 0.5]], [b.pick, [-0.6, 0.72, 0.16]]]));
      zach.hands[0].position.x += 0;
      const up = io(part(t, at("key", 0.6), at("key", 0.78)));
      hold(mix([0.62, 0.8, 0.3], [0.85, 1.62, 0.55], up), mix(0.55, 1, up), 0.35 * sin(t * 1.6) * up + 0.2);
      const choose = io(part(t, at("wind", 0.02), b.pick - 0.2));
      if (choose > 0) hold(mix([0.85, 1.62, 0.55], [0.75, 2.0, 0.2], choose), mix(1, 0.7, choose), 0.2);
    } else if (t < at("read", 0.5)) {
      person(zach, t, [6.0, 0, -1.7], 1.2);
      const from = zach.localToWorld(new THREE.Vector3(0.75, 1.9, 0.3)).toArray();
      const back2 = [7.58, 0, -1.7];
      const down = io(part(t, b.wind - 0.65, b.wind - 0.2));
      const outward = io(part(t, b.wind + 0.45, b.wind + 0.8));
      const y = mix(2.5, 1.24, down);
      const rest = zach.localToWorld(new THREE.Vector3(0.7, 0.95, 0.4)).toArray();
      put(key, leap(outward, mix(from, [back2[0], y, back2[2]], io(part(t, b.pick + 0.05, b.wind - 0.35))), rest, 0.6));
      key.rotation.set(0, 6.5 * (soft(part(t, b.wind - 0.2, b.wind + 0.12)) + soft(part(t, b.wind + 0.12, b.wind + 0.45))), 0);
      usesHand(0, b.end);
    } else if (t < b.key1 + 1.5) {
      // He looks over at the weak card, nods and pulls the lever: the critic says drop it, he decides.
      const look = io(part(t, at("drop", 0.02), at("drop", 0.2))) * (1 - io(part(t, s.door1 - 0.7, s.door1)));
      person(zach, t, [25.5, 0, 2.75], mix(1.25, -1.2, look));
      zach.head.rotation.x += 0.42 * pulse(t - b.drop + 1.05, 0.5);
      pull(w.levers[0], b.drop);
      if (t > b.key1 - 0.8) {
        unlock(t, w.doors[0], b.key1);
        usesHand(0, b.end);
      } else hold([0.62, 0.9, 0.35], 0.8, 0.4);
    } else if (t < b.stop - 0.75) {
      const path = [[b.key1 + 1.5, [25.5, 0, 2.75]], [b.key1 + 1.95, [26.3, 0, 1.25]], [s.test + 1.5, [30, 0, 1.35]]];
      const going = pulse(part(t, b.key1 + 1.5, s.test + 1.5), 1);
      person(zach, t, track(t, path, soft), 1.25 * (1 - io(part(t, s.test + 0.9, s.test + 1.5))), 0.05 * sin(t * 11) * going);
      zach.position.y = 0.1 * abs(sin(t * 11)) * going;
      key.visible = t < s.test + 1.2;
      hold([0.62, 0.9, 0.35], 0.8, 0.4);
      if (t > s.test + 3) {
        zach.head.rotation.x += 0.22;
        zach.hands[1].position.set(0.6, 0.72, 0.16);
      }
    } else if (t < at("code", 0.3)) {
      person(zach, t, [38.9, 0, 2.75], mix(-1.2, 1.25, io(part(t, b.stop + 0.9, b.stop + 1.6))));
      pull(w.levers[1], b.stop);
      if (t > b.key2 - 0.8) {
        unlock(t, w.doors[1], b.key2);
        usesHand(0, b.end);
      } else hold([0.62, 0.9, 0.35], 0.8, 0.4);
    } else if (t < at("round", -0.02)) {
      person(zach, t, [69.7, 0, 2.7], 0.75);
      const up = io(part(t, at("open", 0.45), at("open", 0.75))) * (1 - io(part(t, at("young", 0.1), at("young", 0.4))));
      hold(mix([0.62, 0.85, 0.35], [0.85, 1.72, 0.5], up), mix(0.7, 1.05, up), 0.3 + 0.3 * sin(t * 1.5) * up);
    } else if (t < at("round", 0.28)) {
      // Round the front of the app, to doze under the bell.
      const [from, to] = [at("round", -0.02), at("round", 0.28)];
      const path = [[from, [69.7, 0, 2.7]], [mix(from, to, 0.62), [62.8, 0, 3.1], (k) => k], [to, [62.5, 0, -1.0], (k) => k]];
      const going = min(part(t, from, from + 0.2), 1 - part(t, to - 0.2, to));
      const yaw = track(t, [[from, 0.75], [from + 0.3, -PI / 2], [mix(from, to, 0.55), -PI / 2], [mix(from, to, 0.7), -PI], [to - 0.3, -PI], [to, 0.5]]);
      person(zach, t, track(t, path), yaw, 0.05 * sin(t * 11) * going);
      zach.position.y = 0.1 * abs(sin(t * 11)) * going;
      hold([0.62, 0.9, 0.35], 0.7, 0.3);
    } else {
      const woke = part(t, b.bell, b.bell + 0.35);
      person(zach, t, [62.5, 0.3 * pulse(t - b.bell - 0.05, 0.35), -1.0], mix(0.5, 0.9, io(woke)));
      if (!woke) zach.head.rotation.x = 0.3;
      if (t > at("earn", 0)) zach.rotation.y = 0.35;
      // He hears the bell, then lifts the key to send a builder.
      const send = io(part(t, b.sent - 0.4, b.sent)) * (1 - io(part(t, b.mended, b.mended + 0.4)));
      hold(mix([0.62, 0.9, 0.35], [0.8, 1.7, 0.55], send), mix(0.7, 1.05, send), 0.3 + 0.5 * send);
    }
  }

  function agents(t) {
    const line = [["scout", 7.7], ["critic", 9.7], ["checker", 11.7]];
    const meeting = t < b.pick + 0.6;
    // They roll up beside him one after another, then turn to face the bench.
    const rollUp = (beetle, i, z, yaw) => {
      const k = out(part(t, b.roll[i], b.roll[i] + 1.25));
      const turned = soft(part(t, b.roll[i] + 0.8, b.roll[i] + 1.3));
      drive(beetle, t, line[i][1] + 8 * (1 - k), z, mix(-PI, yaw, turned), 5 * (1 - k));
      beetle.position.y = hello(i);
    };
    const hello = (i) => 0.55 * pulse(t - at("who", 0.66) - i * 0.16, 0.42);
    /* the scout */
    if (t < b.wind + 0.5) {
      rollUp(w.scout, 0, -1.7, -0.75 * (1 - io(part(t, b.pick, b.wind - 0.3))));
      w.scout.body.rotation.z += 0.05 * sin(t * 60) * pulse(t - b.wind + 0.25, 0.75);
    } else {
      const x = track(t, scoutRun);
      drive(w.scout, t, x, -2.0, 0.42 * soft(part(t, b.wind + 0.6, b.sheets[0])), speed(scoutRun, t));
    }
    const reading = part(t, b.sheets[0] - 0.7, b.sheets[0]) * (1 - part(t, at("none", 0.5), at("none", 0.9)));
    w.beam.intensity = 20 * reading;
    w.beam.visible = reading > 0;
    if (reading > 0) {
      w.scout.head.rotation.set(0, 0.8 * reading, 0.45 * reading);
      w.scout.updateMatrixWorld();
      w.beam.position.copy(w.scout.head.localToWorld(new THREE.Vector3(0.3, 0.42, 0)));
      const aim = track(t, [[b.sheets[0] - 0.4, [9.6, 3.2, -5.5]], [b.sheets[0], [11.4, 4.0, -5.5]], [b.sheets[1] - 0.55, [11.6, 4.0, -5.5]], [b.sheets[1], [14.55, 4.3, -5.5]], [b.sheets[2] - 0.55, [14.7, 4.3, -5.5]], [b.sheets[2], [17.7, 4.0, -5.5]], [b.end, [17.7, 4.0, -5.5]]]);
      w.beam.target.position.set(...aim);
    }
    w.sheets.forEach(({ plain, marked }, i) => {
      const seen = t > b.sheets[i] + 0.12;
      plain.visible = !seen;
      marked.visible = seen;
      marked.scale.setScalar(1 + 0.07 * pulse(t - b.sheets[i] - 0.12, 0.35));
    });
    w.trades.forEach((sign, i) => {
      const chosen = i === 1 ? back(part(t, b.pick - 0.25, b.pick + 0.15)) : 0;
      sign.position.y = 11 - 4 * out(part(t, at("wind", -0.06) + i * 0.08, at("wind", 0.08) + i * 0.08)) - 0.6 * chosen + (i === 1 ? 0 : 5 * fall(part(t, b.pick + 0.15, b.pick + 0.75))) + 5 * fall(part(t, b.wind + 0.2, b.wind + 0.9));
      sign.rotation.z = 0.05 * ring(t - at("wind", 0.1) - i * 0.1, 7, 1.6);
      sign.plate.material[4].emissiveIntensity = 0.05 + 0.3 * chosen;
      sign.visible = t > at("wind", -0.08) && t < b.wind + 0.9;
    });

    /* the critic */
    if (meeting) {
      rollUp(w.critic, 1, -1.5, -0.95);
    } else if (t < b.fail + 1.6) {
      const closer = io(part(t, at("doubt", 0.12), at("doubt", 0.4))) * (1 - io(part(t, at("ask", 0), at("ask", 0.16))));
      drive(w.critic, t, 23.7 - 1.0 * closer, -1.75 + 1.0 * closer, PI + 0.42 - 0.2 * closer, 0.5 * pulse(closer, 1));
      w.critic.head.rotation.y = 0.1 + 0.35 * sin(t * 2.1) * part(t, at("doubt", 0.3), at("doubt", 0.4)) * (1 - part(t, at("ask", 0), at("ask", 0.1)));
      w.critic.head.rotation.z = -0.12 + 0.1 * sin(t * 3.4);
      if (t > b.fail) w.critic.head.rotation.y = 0.32 * sin((t - b.fail) * 9) * exp(-(t - b.fail) * 1.5);
    } else {
      const [one, two] = b.bump;
      const x = 25.95 + 0.42 * (pulse(t - one + 0.2, 0.3) + pulse(t - two + 0.2, 0.3)) - 0.75 * io(part(t, two + 0.25, two + 0.7));
      drive(w.critic, t, x, 1.05, 0.0 + 0.7 * io(part(t, two + 0.5, two + 0.9)) * -1);
      w.critic.head.rotation.z += 0.35 * io(part(t, two + 0.5, two + 0.9));
    }
    const failing = t > at("ask", 1) + 0.3;
    const heights = failing ? [0.95, 1.5, 2.4, 1.6] : [2.65, 2.2, 2.5, 2.3];
    w.rods.forEach((rod, i) => {
      const when = failing ? b.fail - 0.75 + [0.75, 0.0, 0.16, 0.32][i] : b.score[i] - 0.12;
      const reset = failing ? 1 : 0;
      const k = back(part(t, when, when + 0.5));
      const down = failing ? [2.65, 2.2, 2.5, 2.3][i] : 0.72;
      const settle = io(part(t, at("ask", 1) + 0.3, at("ask", 1) + 0.6));
      rod.bead.position.y = mix(reset ? mix(down, 0.72, settle) : 0.72, heights[i], k);
      const shown = part(t, when + 0.2, when + 0.45);
      const bad = failing && i === 0;
      rod.bead.material.color.set(C.brass).lerp(bad ? badColour : goodColour, shown * 0.9);
      rod.bead.material.emissive.copy(bad ? badColour : off);
      rod.bead.material.emissiveIntensity = bad ? shown * 1.6 : 0;
      rod.bead.scale.setScalar(1 + (bad ? 0.35 : 0.2) * pulse(t - when - 0.25, 0.4));
    });

    /* the builders */
    const posts = [[42.9, 1.95, -0.25], [47.5, 1.75, PI - 0.5], [47.7, -1.7, PI + 0.1]];
    w.builders.forEach((a, i) => {
      a.visible = (t > at("yes", -1) && t < s.launch) || (i === 0 && t > b.sent && t < at("earn", 0.5));
      if (t < b.fix - 1.4) drive(a, t, posts[i][0], posts[i][1], posts[i][2]);
      else {
        const x = track(t, [[b.red + 0.1, 53.4 - i * 1.7], [b.fix - 0.7, 55.7 - i * 1.7], [b.again, 55.7 - i * 1.7], [b.again + 0.6, 54.6 - i * 1.7]]);
        drive(a, t, x, i ? 2.5 : 1.7, 0.35, 0.4);
        // The first one hops up and knocks the loose part straight.
        if (i === 0) a.position.y += 1.25 * max(...b.knocks.map((when) => pulse(t - when + 0.14, 0.28)));
        // At night it comes when Zach sends it, to mend what the check found.
        if (t > s.run) {
          const come = track(t, [[b.sent, 59.4], [b.mended - 0.35, X.app - 2.0]]);
          drive(a, t, come, 1.9, 0.35, t < b.mended - 0.4 ? 0.5 : 0);
          a.position.y += 0.5 * pulse(t - b.mended + 0.2, 0.3);
        }
      }
      a.body.arm.rotation.y = 0;
      a.body.arm.rotation.z = 0;
    });

    /* the checker */
    const walk = track(t, [[s.run - 0.4, 0.2], [at("round", 1), 1.72, (k) => k], [b.bell + 0.4, 1.93, out], [b.end, 1.93]]);
    const angle = -walk * 2 * PI + 1.3;
    if (meeting) {
      rollUp(w.checker, 2, -1.5, -1.1);
    } else if (t < at("earn", 0)) {
      w.checker.visible = t > at("round", 0);
      const [cx, cz] = [X.app + cos(angle) * 2.62, sin(angle) * 2.62];
      const waiting = io(part(t, b.bell + 0.3, b.bell + 0.8));
      drive(w.checker, t, cx, cz, -angle + PI / 2 + waiting * 0.2, t < b.bell ? 0.6 : 0);
      if (t > at("round", 0.3)) w.checker.head.rotation.y = 0.7;
    } else {
      // Up the steps, one at a time.
      const spots = [[55.1, 0], [56.6, 0.55], [58.1, 1.1]];
      let i = 0;
      while (i < 2 && t > b.steps + i * 0.62) i++;
      const from = spots[max(0, i - 1)];
      const k = i ? soft(part(t, b.steps + (i - 1) * 0.62, b.steps + (i - 1) * 0.62 + 0.42)) : 0;
      const [x, y] = leap(k, [from[0], from[1], 0], [spots[i][0], spots[i][1], 0], 0.5);
      drive(w.checker, t, x, 2.1, 0);
      w.checker.position.y = y;
      w.checker.head.rotation.z = 0.2;
    }
    w.lantern.intensity = 9 * part(t, at("round", -0.05), at("round", 0.15)) * (1 - part(t, at("earn", 0), at("earn", 0.5)));
    w.lantern.position.copy(w.checker.position).add(new THREE.Vector3(0, 1.5, 0.3));
    w.steps.forEach((step, i) => {
      const k = back(part(t, at("earn", 0.08) + i * 0.14, at("earn", 0.2) + i * 0.14));
      step.visible = k > 0;
      step.scale.y = max(0.01, k);
      step.position.y = (0.55 * (i + 1) * k) / 2;
    });
  }

  function railway(t) {
    for (const [name, run] of Object.entries(wagonRuns)) {
      const wagon = w.wagons[name];
      wagon.visible = t > run[0][0];
      roll(wagon, track(t, run));
    }
    w.wagons.empty.visible = t > at("read", 0.9) && t < at("doubt", 0.6);
    w.wagons.nell.visible = t > b.sheets[1] && t < b.arches[1];
    w.cards.nell.strips.forEach((strip, i) => {
      const k = part(t, b.strips[i], b.strips[i] + 0.22);
      strip.visible = k > 0;
      // The critic goes over the sources: each one jumps as it is checked.
      const checked = pulse(t - at("doubt", 0.44) - i * 0.42, 0.4);
      strip.scale.setScalar((k > 0 ? 2.2 - 1.2 * out(k) : 1) + 0.22 * checked);
      strip.position.z = 0.045 + 0.7 * (1 - out(k));
    });
    // Weak ideas: the floor opens, the wagon tips, the card falls into the drawer.
    const tip = (wagon, card, flaps, x, when) => {
      const open = part(t, when - 0.12, when + 0.12);
      const shut = io(part(t, when + 1.5, when + 1.9));
      const down = -1.5 * out(open) * (1 - shut) - 0.12 * ring(t - when - 0.12, 20, 5) * (1 - shut) * (open === 1 ? 1 : 0);
      flaps[0].rotation.z = down;
      flaps[1].rotation.z = -down;
      const lean = io(part(t, when, when + 0.3)) * (1 - io(part(t, when + 0.8, when + 1.2)));
      const since = max(0, t - when - 0.22);
      if (t > when - 0.2) {
        wagon.rotation.z = -0.36 * lean;
        wagon.position.y = 0.3 * lean;
      }
      const stamped = back(part(t, when + 1.02, when + 1.24));
      card.stamp.visible = stamped > 0;
      card.stamp.scale.setScalar(max(0.01, 1.9 - 0.9 * stamped));
      card.stamp.rotation.z = 0.16;
      if (t < when + 0.22) {
        card.position.set(0, 0, 0);
        card.rotation.set(0, 0, 0);
        if (card.parent !== wagon.load) wagon.load.add(card);
        return;
      }
      if (card.parent !== w.scene) w.scene.add(card);
      const landed = 0.72;
      const k = min(1, since / landed);
      card.position.set(x - 2.2 + 2.0 * out(k), 0.75 + 1.1 * k - 4.85 * k * k, 0.15 + 0.6 * k);
      card.rotation.set(-0.25 * k, 0.12 * k, -1.15 * sin(k * PI) - 0.1 * k + 0.12 * ring(since - landed, 22, 7));
    };
    tip(w.wagons.soot, w.cards.soot, w.traps[0], X.trap1, b.drop);
    tip(w.wagons.ladder, w.cards.ladder, w.traps[1], X.trap2, b.stop);

    w.doors.forEach((door, i) => {
      const flash = pulse(t - b.doors[i] + 0.15, 0.5) + (i === 2 ? 0.8 * part(t, at("open", 0.3), at("open", 0.6)) * (1 - part(t, at("invite", 0.8), at("invite", 1))) : 0);
      door.sign.material[4].emissiveIntensity = 0.2 + 0.7 * flash;
      door.sign.scale.setScalar(1 + 0.18 * pulse(t - b.doors[i] + 0.15, 0.5));
    });
    swing(t, w.doors[0], b.key1);
    swing(t, w.doors[1], b.key2);
    if (t < b.key1) w.doors[0].leaf.rotation.y = 0.02 * (ring(t - b.bump[0], 40, 12) + ring(t - b.bump[1], 40, 12));
    w.hatch.rotation.y = 1.7 * (back(part(t, b.hatch, b.hatch + 0.5)) - io(part(t, at("round", 0.2), at("round", 0.3))));
    const real = out(part(t, b.hatch + 0.3, b.hatch + 1)) * (1 - io(part(t, at("invite", 1) - 0.1, at("invite", 1) + 0.4)));
    w.realApp.visible = real > 0;
    w.realApp.position.set(mix(71, 69.55, real), 0.05, -0.95);
    // Light through the opening doors.
    const spill = [[b.key1, 29.4], [b.key2, 43]].map(([when, x]) => [part(t, when + 0.55, when + 1.1) * (1 - part(t, when + 2.2, when + 3.2)), x]).find(([k]) => k > 0) ?? [0, 0];
    w.fill.intensity = 16 * spill[0];
    w.fill.position.set(spill[1], 2.6, 0.3);
  }

  function town(t) {
    for (const puff of w.puffs) {
      const k = (t * 0.17 + puff.phase) % 1;
      puff.position.set(puff.base.x + 0.9 * k * k + 0.1 * sin(k * 9), puff.base.y + 2.6 * k, puff.base.z);
      puff.scale.setScalar(0.35 + 1.0 * k);
      puff.material.opacity = 0.7 * min(1, k * 8) * (1 - k) ** 1.2;
    }
    const jolt = t > b.slam ? pulse(t - b.slam, 0.3) : 0;
    put(w.shoebox, [-16.5, 0.18 * jolt + 0.05 * abs(sin(t * 38)) * pulse(t - b.lid + 0.45, 0.45), 1.8]);
    const flown = part(t, b.lid, b.lid + 0.85);
    put(w.lid, flown === 0 ? [-16.5, 1.12 + w.shoebox.position.y, 1.8] : leap(flown, [-16.5, 1.12, 1.8], [-14.6, 0.35, 2.9], 3.2));
    w.lid.rotation.set(flown * 6.6, 0, -flown * 6.0);
    w.slips.forEach((slip, i) => {
      const { to, turn, sway } = hang[i];
      const when = b.lid + 0.02 + (i % 11) * 0.035;
      const k = out(part(t, when, when + 0.9));
      slip.visible = k > 0 && t < s.scout;
      const p = leap(k, [-16.5, 0.6, 1.8], to, 0.7);
      p[0] += 0.12 * sin(t * 1.1 + sway) * k;
      p[1] += 0.14 * sin(t * 1.5 + sway) * k + 0.5 * pulse(t - b.slam, 0.5) * (1 + (i % 3) * 0.4);
      put(slip, p);
      slip.rotation.set(turn[0] + 0.2 * sin(t * 1.3 + sway), turn[1] + 3 * (1 - k), turn[2] + 0.12 * sin(t * 1.7 + sway));
    });
    // The slip that blows down the line to the shed.
    const slip = w.slips[0];
    const leave = at("big", 0.97);
    if (t > leave) {
      const fly = track(t, [[leave, 0], [b.caught, 1]], (k) => mix(k, io(k), 0.6));
      const from = hang[0].to;
      const end = [4.16, 2.1, -0.95];
      const p = mix(from, end, fly);
      p[1] = mix(from[1], end[1], fly) + 0.9 * sin(fly * 9) * (1 - fly) + 0.5 * sin(fly * PI);
      p[2] = mix(from[2], end[2], fly) + 5.2 * sin(fly * PI); // in front of the big box
      put(slip, p);
      slip.rotation.set(0.45 * sin(fly * 14) * (1 - fly), 0.35 + 0.8 * sin(fly * 12) * (1 - fly), 0.55 * sin(fly * 9) * (1 - fly));
      if (t > at("who", 0.3)) {
        const k = io(part(t, at("who", 0.3), at("who", 0.5)));
        put(slip, mix(end, [4.38, 0.98, -0.86], k));
      }
      slip.visible = t < b.pick;
    }
    const drop = part(t, b.slam - 0.55, b.slam);
    w.bigBox.visible = drop > 0 && t < s.scout;
    put(w.bigBox, [-10.6, 13 * (1 - fall(drop)) + 0.12 * pulse(t - b.slam, 0.16), 1.9], -0.12);
    const squash = ring(t - b.slam, 22, 7);
    w.bigBox.scale.set(1 + 0.03 * squash, 1 - 0.04 * squash, 1);
  }

  function test(t) {
    const rise = (object, when, y = 0) => {
      const k = back(part(t, when - 0.1, when + 0.45));
      object.visible = k > 0;
      object.scale.setScalar(max(0.001, k));
      object.position.y = y * k;
    };
    rise(w.page, b.page);
    rise(w.desk, b.notes - 0.4);
    rise(w.early, b.early, 1.12);
    w.early.rotation.x = -0.08;
    w.notes.forEach((note, i) => {
      const dealt = out(part(t, b.notes + i * 0.12, b.notes + 0.4 + i * 0.12));
      note.visible = dealt > 0 && t < s.launch;
      const lie = [28.35 + i * 1.12, 1.17, 2.6];
      const go = b.stamps[i] + 0.22;
      const k = part(t, go, go + 0.95);
      const door = [35.2 + i * 1.5, 4.95, -3.95];
      const p = k > 0 ? leap(io(k), lie, door, 1.7) : mix([lie[0], 3.4, 2.6], lie, dealt);
      put(note, p);
      note.rotation.set(mix(-1.15, 0, io(k)), 0, 0.06 * ((i % 3) - 1) + 6.28 * soft(k));
      note.scale.setScalar(mix(0.92, 0.55, k));
      if (k === 1) {
        note.position.y += 0.05 * ring(t - go - 0.95, 16, 5);
        note.rotation.z = 0.06 * ((i % 3) - 1);
      }
      note.ok.visible = t > b.stamps[i];
    });
    const between = [28.35, ...b.stamps.map((_, i) => 28.35 + i * 1.12)];
    const marks = [[b.stamps[0] - 0.4, between[1]]];
    b.stamps.forEach((when, i) => marks.push([when - 0.12, between[i + 1]], [when + 0.1, between[i + 1]]));
    const x = track(t, marks) + 0.32;
    const hit = max(...b.stamps.map((when) => 1 - min(1, abs(t - when) / 0.15)));
    const down = soft(part(t, b.stamps[3] + 0.3, b.stamps[3] + 0.75)); // put back on the table
    put(w.stamp, [x, mix(mix(2.1, 1.12, fall(max(0, hit))), 1.12, down), 2.62]);
    w.stamp.rotation.x = 0.42 * (1 - down);
    w.stamp.visible = t > b.notes;
    if (t > b.stamps[0] - 0.4 && t < b.stamps[3] + 0.4 && w.zach.visible) w.zach.hands[1].position.set(x - 30, w.stamp.position.y + 0.72, 1.1);
    w.jars.forEach((jar, i) => {
      const k = part(t, b.mark[i] - 0.35, b.mark[i]);
      jar.mark.visible = k > 0;
      const told = i ? b.replies + 0.1 + 6 * 0.11 + 0.4 : b.stop - 0.35;
      jar.told.visible = t > told;
      jar.told.scale.setScalar(1 + 0.3 * pulse(t - told, 0.35));
      jar.mark.position.y = 3.6 * (1 - fall(k)) + 0.07 * ring(t - b.mark[i], 20, 6) * (k === 1 ? 1 : 0);
    });
    w.replies.forEach((set, j) => set.forEach((reply, i) => {
      const when = b.replies + (j ? 0.1 + i * 0.11 : 0.3 + i * 0.6);
      const k = part(t, when, when + 0.42);
      reply.visible = k > 0;
      reply.position.set(reply.rest.x, reply.rest.y + 3.4 * (1 - fall(k)) + 0.1 * pulse(t - when - 0.42, 0.18), reply.rest.z);
      reply.rotation.set(0.6 * (1 - k), reply.turn, 1.4 * (1 - k));
    }));
  }

  function app(t) {
    const x = track(t, appRun);
    roll(w.appWagon, x);
    w.appWagon.visible = t > at("yes", 0);
    // The idea goes into the phone.
    const card = w.cards.nell;
    const into = part(t, at("code", -0.06), at("code", 0.03));
    card.position.set(...leap(io(into), [0, 0, 0], [2.6, 1.6, 0.2], 1.2));
    card.scale.setScalar(max(0.001, 1 - 0.9 * fall(into)));
    card.visible = into < 1;
    const slots = [3.6, 3.0, 2.47, 1.94];
    const wrong = t > b.red && t < b.fix;
    w.app.tiles.forEach((tile, i) => {
      const when = b.tiles[i] + 0.25;
      const k = part(t, when, when + 0.5);
      const side = i % 2 ? 1 : -1;
      const p = leap(io(k), [side * 2.5, 1.7, 1.6], [0, slots[i], 0.2], 0.9);
      if (i === 2 && t > b.red && t < b.again) {
        const straight = b.knocks.reduce((sum, when) => sum + out(part(t, when, when + 0.12)) / 3, 0);
        const slip = out(part(t, b.red, b.red + 0.2)) * (1 - straight);
        p[1] -= 0.2 * slip;
        p[2] += 0.12 * slip;
        tile.rotation.z = -0.3 * slip;
      } else tile.rotation.z = side * 0.5 * (1 - k);
      tile.position.set(...p);
      tile.visible = k > 0;
      tile.scale.setScalar(1 + 0.06 * pulse(t - when - 0.5, 0.3));
      const tapped = b.taps[i - 1] ? pulse(t - b.taps[i - 1], 0.3) : 0;
      tile.material[4].emissiveIntensity = 0.12 + 0.25 * tapped + (wrong && i === 2 ? 0.5 : 0);
      tile.material[4].emissive.set(wrong && i === 2 ? "#ff6a5a" : "#ffffff");
      tile.scale.multiplyScalar(1 - 0.05 * tapped);
    });
    w.app.parts.forEach((p, i) => {
      const hit = pulse(t - b.parts[i], 0.55);
      p.scale.setScalar(1 + 0.12 * hit);
      p.position.z = 0.2 + 0.18 * hit;
      p.material[4].emissiveIntensity = 0.12 + 0.6 * hit;
    });
    // Lamps on the arches: first run, the red one, and the run after the fix.
    w.arches.forEach((arch, i) => {
      const first = i < 4 ? b.arches[i] + 0.12 : Infinity;
      const second = b.again + 0.12 + i * 0.13;
      const green = (t > first && t < b.again) || t > second;
      const red = i === 4 && t > b.red && t < b.again;
      arch.lamp.emissive.copy(red ? badColour : green ? goodColour : off);
      arch.lamp.color.set(red ? C.bad : green ? C.good : "#39404d");
      arch.lamp.emissiveIntensity = red ? 2.6 + 1.2 * sin((t - b.red) * 12) : 1.7;
      arch.light.color.copy(red ? badColour : goodColour);
      arch.light.intensity = red ? 60 : t > second && t < s.launch + 2 ? 16 : 0;
    });
    const shut = back(part(t, b.red - 0.05, b.red + 0.3)) - io(part(t, b.again + 0.3, b.again + 0.62));
    w.barrier.rotation.x = -1.45 * (1 - shut);
    const show = part(t, b.arches[3] + 0.4, b.arches[3] + 0.7) * (1 - part(t, b.red - 0.1, b.red + 0.15));
    w.pointer.visible = show > 0;
    const spots = [[58.6, 1.4], [57.35, 3.45], [57.6, 2.95], [57.3, 2.45]];
    const marks = [[b.arches[3] + 0.4, spots[0]]];
    b.taps.forEach((when, i) => marks.push([when, spots[i + 1]], [when + 0.18, spots[i + 1]]));
    const [px, py] = track(t, marks);
    const press = max(...b.taps.map((when) => pulse(t - when + 0.08, 0.2)));
    w.pointer.position.set(px, py, 1.0 - 0.35 * press);
    w.pointer.scale.setScalar(0.9 * show + 0.001);

    // The night round.
    const night = part(t, at("round", 0.05), at("round", 0.2));
    w.ring.scale.setScalar(max(0.001, back(night)));
    w.ring.visible = night > 0 && t < at("earn", 0.6);
    const shown = back(part(t, at("round", 0.28), at("round", 0.38))) * (1 - fall(part(t, at("earn", 0), at("earn", 0.2))));
    w.checkPost.visible = shown > 0;
    w.checkPost.scale.y = max(0.001, shown);
    w.checkPost.position.y = 2.5 * shown;
    w.checks.forEach((sign, i) => {
      sign.visible = shown > 0.3;
      sign.scale.setScalar(max(0.001, shown) * (1 + 0.12 * pulse(t - b.lamps[i], 0.35)));
      const wrong2 = i === 0 && t > b.alarm && t < b.mended;
      const lit = t > b.lamps[i];
      sign.glow.color.set(wrong2 ? "#7a0f08" : lit ? C.good : "#3a404c");
      sign.glow.emissive.copy(wrong2 ? badColour : lit ? goodColour : off);
      sign.glow.emissiveIntensity = wrong2 ? 0.75 + 0.3 * sin((t - b.alarm) * 12) : 0.8;
    });
    // The cord from the lamps to the bell.
    const a = new THREE.Vector3(X.app + 2.0, 5.32, -1.6);
    const c = new THREE.Vector3(61.9, 5.05, 0.2);
    w.cord.visible = shown > 0.9;
    w.cord.position.copy(a).add(c).multiplyScalar(0.5);
    w.cord.position.y += 0.05 * ring(t - b.alarm, 30, 3);
    w.cord.scale.y = a.distanceTo(c);
    w.cord.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), c.clone().sub(a).normalize());
    w.bell.rotation.z = 0.75 * (t > b.bell ? sin((t - b.bell) * 15) * exp(-(t - b.bell) * 0.9) : 0);
  }

  /* ---------- words ---------- */

  const lines = scenes.flatMap((scene) => scene.lines);
  const spans = lines.map((line) => {
    // A word keeps its accent until the closing star.
    let key = false;
    return line.screen.split(" ").map((word) => {
      const span = document.createElement("span");
      const starts = word.startsWith("*");
      const plain = word.replaceAll("*", "");
      if (starts) key = true;
      // Punctuation after the closing star stays plain.
      const [, inner, tail] = key && word.lastIndexOf("*") > 0 ? word.match(/^\*?(.*)\*(.*)$/) : [null, plain, ""];
      const strong = document.createElement("span");
      strong.textContent = inner.replaceAll("'", "’");
      if (key) strong.className = "key";
      span.append(strong, `${tail} `);
      if (word.lastIndexOf("*") > 0) key = false;
      return span;
    });
  });
  // Top right; `true` puts it down beside the on-screen line, where the top right corner holds a sign.
  const tags = [
    [0.5, at("big", 1), "Nell's story is invented"],
    [at("wind", 0.02), at("stop", 0) - 0.05, "Nell's story is invented"],
    [at("stop", 0.02), at("code", 0) - 0.05, "Nell's story is invented", true],
    [at("code", 0.02), at("checks", 0) - 0.05, "Nell's story is invented"],
    [at("checks", 0.02), at("open", 1), "Nell's story is invented", true],
    [at("young", 0.2), at("invite", 1) + 0.1, "In real life, today"],
    [at("round", 0), at("bell", 1), "Nell's story is invented", true],
    [at("earn", 0.02), at("earn", 1) + 0.1, "Planned"],
    [at("most", 0.02), b.end + 1, "Nell's story is invented"],
  ];
  let shownLine = -1;
  function text(t) {
    let i = lines.findLastIndex((line) => t >= line.start - 0.12);
    const next = lines[i + 1];
    if (i >= 0 && (!lines[i].screen || t > lines[i].end + 0.9)) i = -1;
    if (i !== shownLine) {
      $("line").replaceChildren(...(i < 0 ? [] : spans[i]));
      shownLine = i;
    }
    let strength = 0;
    if (i >= 0) {
      const line = lines[i];
      const gone = min(line.end + 0.9, (next?.start ?? Infinity) - 0.12);
      const leave = part(t, gone - 0.16, gone);
      const step = min(0.05, 0.45 / spans[i].length);
      spans[i].forEach((span, n) => {
        const k = part(t, line.start - 0.1 + n * step, line.start + 0.24 + n * step);
        span.style.opacity = String(min(1, k * 1.8) * (1 - leave));
        span.style.transform = `translateY(${(1 - out(k)) * 44 - leave * 14}px)`;
      });
      strength = min(part(t, line.start - 0.12, line.start + 0.2), 1);
    }
    // The shade stays between lines of one scene and leaves for the end card.
    $("shade").style.opacity = String(i >= 0 && i > 0 ? 1 - part(t, b.title - 0.5, b.title) : strength ? strength : t > 1 && t < b.title - 0.5 ? 1 : 0);
    const tag = tags.find(([from, to]) => t > from && t < to);
    $("tag").style.display = tag ? "block" : "none";
    if (tag) {
      $("tag").textContent = tag[2];
      $("tag").style.top = tag[3] || t > b.title - 0.4 ? "940px" : ""; // and clear of the name on the end card
      $("tag").style.opacity = String(min(part(t, tag[0], tag[0] + 0.3), 1 - part(t, tag[1] - 0.25, tag[1])));
    }
    const card = $("card");
    card.style.display = t > b.title ? "block" : "none";
    const rise = (el, when) => {
      const k = part(t, when, when + 0.55);
      el.style.opacity = String(min(1, k * 1.6));
      el.style.transform = `translateY(${(1 - out(k)) * 46}px)`;
    };
    rise(card.querySelector("h1"), b.title);
    rise(card.querySelector("p"), b.title + 0.7);
    rise(card.querySelector("b"), b.address);
  }

  window.seek = (t) => {
    town(t);
    people(t);
    agents(t);
    railway(t);
    test(t);
    app(t);
    const view = camera(t);
    // A thud shakes the bench a little.
    for (const [when, size] of [[b.slam, 0.16], [b.drop + 0.9, 0.05], [b.bump[0], 0.03], [b.bump[1], 0.03]]) {
      const shake = size * ring(t - when, 42, 7);
      view[1] += shake;
      view[4] += shake * 0.8;
    }
    const far = hypot(view[0] - view[3], view[1] - view[4], view[2] - view[5]);
    const deep = 1 - clamp((view[4] + 1.6) / 1.4);
    w.drawerLight.intensity = 22 * soft(deep);
    w.drawerLight.position.set(view[3], -0.9, 3.2);
    look.light(t, daylight, { x: view[3], z: view[5], span: far > 45 ? 56 : far > 22 ? 32 : 18 });
    text(t);
    if (poster) {
      $("poster").style.display = "block";
      for (const id of ["line", "tag", "shade", "card"]) $(id).style.display = "none";
    }
    look.shoot(view);
  };
  window.seek(0);
};

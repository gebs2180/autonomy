/**
 * The film, shot by shot: who walks where, what they fetch, and when. Every time is worked out from the spoken lines,
 * so a changed line moves the picture with it.
 */
import { name } from "./buildings.mjs";
import { checklist, checks, lineByLine, notices, template, tick, weighing, writing } from "./closeups.mjs";
import { FLOOR } from "./nature.mjs";
import * as P from "./places.mjs";
import { C, GLOW, H, rand, textWidth, W, write } from "./px.mjs";
import {
  actor, clamp, ease, feet, HOLD, leftDoor, mix, part, putBench, putGreen, putLane, putShed, putShop, putYard, rightDoor,
  shopDoor, using, walk,
} from "./stage.mjs";
import { hookAt, tool } from "./tools.mjs";

const still = (hour) => () => ({ from: hour, to: hour, share: 0 });
const turning = (from, to, a, b) => (t) => ({ from, to, share: ease(part(t, a, b)) });
const between = (t, a, b) => t >= a && t < b;

/* ---------------------------------------------------------------- small things that belong to the film */

/** A speech bubble with its tail at x, y. */
function bubble(stage, x, y, text, age, { side = 0, ink = C.k1, fill = C.s5, phone = false } = {}) {
  if (age < 0) return;
  stage.label((g) => {
    const room = phone ? 17 : 0; // for the little telephone in front of what a caller says
    const w = textWidth(text) + 12 + room;
    const left = Math.round(x - w / 2 + side);
    const top = y - 24 - (age < 0.08 ? -3 : 0);
    g.box(left, top + 1, w, 17, fill + GLOW, C.k1 + GLOW);
    g.hline(left + 1, left + w - 2, top, C.k1 + GLOW);
    g.hline(left + 1, left + w - 2, top + 1, fill + GLOW);
    for (let i = 0; i < 5; i++) {
      g.set(x - 3 + i / 2, top + 17 + i, C.k1 + GLOW);
      g.hline(x - 2 + i / 2, x + 3 - i / 2, top + 17 + i, fill + GLOW);
      g.set(x + 3 - i / 2, top + 17 + i, C.k1 + GLOW);
    }
    g.set(x, top + 22, C.k1 + GLOW);
    write(g, text, x + side + room / 2 + 0.5, top + 14, ink + GLOW, { align: 0.5 });
    if (!phone) return;
    g.rect(left + 6, top + 5, 12, 3, C.r2 + GLOW);
    for (const i of [5, 15]) g.rect(left + i, top + 6, 4, 4, C.r2 + GLOW);
    g.rect(left + 9, top + 10, 6, 4, C.r1 + GLOW);
  });
}
const RIM = [-2, 0, 2].flatMap((i) => [-2, 0, 2].map((j) => [i, j])).filter(([i, j]) => i || j);

/** A name over somebody's head. */
function called(stage, x, y, text, age, colour) {
  if (age < 0) return;
  stage.label((g) => {
    const w = textWidth(text) + 8;
    const top = Math.round(y - 16 + (1 - ease(age / 0.25)) * 5);
    g.box(x - w / 2 - 1, top - 1, w + 2, 16, colour + GLOW, C.k1 + GLOW);
    write(g, text, x + 0.5, top + 11, C.s5 + GLOW, { align: 0.5 });
  });
}
const glint = (stage, x, y, age) => {
  if (age < 0 || age > 0.5) return;
  const r = Math.round(Math.sin((age / 0.5) * Math.PI) * 5);
  stage.label((g) => {
    for (let i = -r; i <= r; i++) {
      g.set(x + i, y, C.y4 + GLOW);
      g.set(x, y + i, C.y4 + GLOW);
    }
    if (r > 3) for (const [i, j] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) g.set(x + i, y + j, C.s5 + GLOW);
  });
};
/** Something carried in both hands: puts it on the stage and returns the pose for the carrier. */
function carrying(stage, id, thing, spot, [dx, dy], draw, grips, z = 1.1) {
  const [x, y] = [Math.round(spot.x + dx * spot.dir), feet(spot.z) + dy];
  stage.put(`${thing} held by ${id}`, [spot.z - 1, spot.z + z], (g) => draw(g, x, y), { moves: true });
  return { hands: grips.map(([i, j]) => ({ x: i * spot.dir, y: j })) };
}

/** Every place the camera can see, from one description of how things stand. */
function world(stage, t, cam, { shop, yard = {}, shed = {}, bench = [0, 0, 0, 0, 0], green = {} } = {}) {
  const sees = (a, b) => cam < b && cam + W > a;
  if (sees(0, 380)) putShop(stage, t, shop);
  if (sees(355, 620)) putLane(stage);
  if (sees(600, 990)) putYard(stage, t, yard);
  if (sees(935, 1245)) putShed(stage, t, shed);
  if (sees(1210, 1440)) putBench(stage, bench);
  if (sees(1400, 1640)) putGreen(stage, t, green);
}

/* ---------------------------------------------------------------- the shots */

export function film(scenes, length) {
  const at = {};
  for (const scene of scenes) {
    at[scene.id] = [scene.start, scene.end];
    for (const line of scene.lines) at[line.key] = [line.start, line.end];
  }
  const shots = [];
  const shot = (id, from, to, rest) => shots.push({ id, from, to, ...rest });
  const cues = []; // sounds: { t, what }
  const asides = []; // words on the strip that are not spoken
  const cue = (t, what, more = {}) => cues.push({ t, what, ...more });

  /* ---------------- Rosa's shop */
  {
    const [ready] = at.ready;
    const [big, bigEnd] = at.big;
    const end = at.shop[1];
    // She mends, answers the phone, and looks for the tag.
    const phone = [[0.7, 1.6], [ready - 0.25, ready + 0.8]];
    const call = [ready + 0.8, ready + 2.75];
    const rosa = walk([[0, 128, 2], [ready + 0.1, 128, 2], [ready + 0.7, 143, 2], [call[1] + 0.05, 143, 2], [call[1] + 1.25, 197, 2], [big, 197, 2]]).turn([0, 1]);
    const [grab] = [big - 0.75];
    for (const [a, b] of phone) for (let s = a; s < b - 0.3; s += 0.85) cue(s, "phone");
    const cam1 = () => 6;
    shot("shop inside", 0, big, {
      cam: cam1, hour: still("wet"), rain: () => 0.8, clouds: () => 1, rosa: true, rosaFrom: 0.5,
      build(stage, t) {
        const ringing = phone.some(([a, b]) => between(t, a, b));
        const lifted = between(t, call[0], call[1]);
        world(stage, t, cam1(), { shop: { ringing, lifted, tagGone: t > grab } });
        const spot = rosa(t);
        const mend = { x: 6 + Math.round(Math.sin(t * 9)), y: -21 };
        let pose = {};
        if (t < ready + 0.1) {
          pose = { hands: t > phone[0][0] && t < phone[0][1] ? [{ x: 5, y: -19 }, { x: -3, y: -19 }] : [mend, { x: -2, y: -20 }], nod: t > 0.8 && t < 1.7 ? 0 : 1, lean: 1 };
        } else if (lifted) {
          pose = { hands: [{ x: 7, y: -32 }] };
          stage.put("telephone in Rosa's hand", [2, 3.1], (g) => {
            g.rect(148, feet(2) - 38, 2, 9, C.r2);
            g.rect(147, feet(2) - 39, 2, 3, C.r2);
            g.rect(147, feet(2) - 31, 2, 3, C.r2);
          }, { moves: true });
          bubble(stage, 150, 134, "Is mine ready yet?", t - call[0] - 0.15, { side: 20, phone: true });
        } else if (t > grab - 0.4) {
          pose = { hands: [{ x: mix(4, 8, ease(part(t, grab - 0.4, grab))), y: mix(-14, -38, ease(part(t, grab - 0.4, grab))) }] };
          if (t > grab) stage.put("tag held by Rosa", [2, 3.1], (g) => P.tag(g, 206, feet(2) - 36 - 10), { moves: true });
        }
        if (t > call[1] + 0.1) [0, 1, 2, 3, 4].forEach((i) => glint(stage, [66, 97, 128, 158, 189][i], [128, 131, 129, 131, 128][i], t - call[1] - 0.2 - i * 0.18));
        actor(stage, "Rosa", "rosa", spot, t, pose);
      },
    });
    // Out of the door, to a crate that will never fit through it. The wind takes the tag.
    const out = walk([[big, 197, 2], [big + 0.25, 205, 2], [big + 1.9, 269, 2], [end, 269, 2]]);
    const slip = bigEnd + 0.05;
    const catches = at.shed[0] + 1.5;
    const open = shopDoor([out], [big, end]);
    cue(big + 0.55, "door");
    cue(slip, "gust");
    const flight = (t) => {
      const u = part(t, slip, catches);
      const v = 1 - (1 - u) ** 1.35;
      return [mix(277, P.TAG_PLACE.x, v), 140 - Math.sin(Math.min(1, u * 1.15) * Math.PI) * 62 * (1 - u * 0.25) + u * u * (P.TAG_PLACE.y - 140) + Math.sin(u * 17) * 4 * (1 - u)];
    };
    // It blows out in front of the big crate, and comes back in to the wall at the end.
    const windward = (t) => {
      const z = mix(3.2, 9.4, part(t, slip, slip + 0.05)) - 10.5 * part(t, catches - 0.35, catches - 0.02);
      return [z, z + 1.1];
    };
    const shed0 = at.shed[0];
    const cam = (t) => mix(mix(6, 122, ease(part(t, big + 0.2, big + 1.9))), 330, ease(part(t, slip + 0.25, catches - 0.1)));
    const away = catches + 0.75;
    const there = away + 3.1;
    const cam2 = (t) => mix(cam(t), 898, ease(part(t, away, there)));
    const looking = (stage, t) => {
      const spot = out(t);
      const look = t > big + 2 ? { nod: -1, lean: -1 } : {};
      const drift = t < slip;
      const reach = t > slip ? { hands: [{ x: 10, y: -30 - Math.round(part(t, slip, slip + 0.2) * 5) }] } : { hands: [{ x: 8, y: -20 }] };
      if (drift) stage.put("tag held by Rosa", [2, 3.1], (g) => P.tag(g, Math.round(spot.x) + 9, feet(2) - 20, Math.round(Math.sin(t * 14))), { moves: true });
      else if (t < catches) {
        const [x, y] = flight(t);
        stage.put("tag on the wind", windward(t), (g) => P.tag(g, Math.round(x), Math.round(y), Math.round(Math.sin(t * 11) * 2)), { moves: true });
      } else stage.put("tag on the notice wall", [-1.1, 0], (g) => P.tag(g, P.TAG_PLACE.x, P.TAG_PLACE.y));
      actor(stage, "Rosa", "rosa", spot, t, { ...reach, ...look });
      if (between(t, big + 1.9, slip)) bubble(stage, 270, 121, "?", t - big - 2);
    };
    const flapOpens = [there - 0.25, there + 1.1];
    const [who] = at.who;
    const [tools, toolsEnd] = at.tools;
    cue(flapOpens[0], "flap");
    // Everybody at home; then they go off to their work, and the scout comes in for a tool.
    const zach = walk([[0, 1157, 1.5]], -1);
    const row = [["critic", "critic", 1010, C.p1], ["builder", "builder", 1057, C.y0], ["checker", "checker", 1108, C.g1]];
    const goes = tools - 0.15;
    const crew = row.map(([, , x], i) => walk([[0, x, 8], [goes + (2 - i) * 0.3, x, 8], [goes + (2 - i) * 0.3 + (1300 - x) / 56, 1300, 8]], -1).turn([0, i === 0 ? 1 : -1]));
    const scout = walk([[0, 900, 2], [tools + 1.3, 900, 2], [tools + 3.5, 1006, 2], [at.scout[0], 1006, 2]]);
    const doorL = leftDoor([scout], [shed0, at.scout[0]]);
    const doorR = rightDoor(crew, [shed0, at.scout[0]]);
    cue(tools + 1.4, "door");
    cue(goes + 0.7, "door");
    shot("the crate, the tag and the shed", big, at.scout[0], {
      cam: cam2, hour: (t) => ({ from: "wet", to: "clearing", share: ease(part(t, away - 0.4, there)) }),
      rain: (t) => 0.8 * (1 - part(t, away - 0.8, there - 1)), clouds: (t) => mix(1, 0.5, part(t, away, there)),
      rosa: true, rosaFrom: 0.5, rosaTill: away + 0.4,
      build(stage, t) {
        const c = cam2(t);
        world(stage, t, c, {
          shop: { open: open(t), tagGone: true },
          shed: { front: ease(part(t, ...flapOpens)), left: doorL(t), right: doorR(t) },
        });
        if (c < 400) looking(stage, t);
        else if (c < 560) stage.put("tag on the notice wall", [-1.1, 0], (g) => P.tag(g, P.TAG_PLACE.x, P.TAG_PLACE.y));
        if (c < 700) return;
        const wave = between(t, who + 0.5, who + 2.4) ? { hands: [{ x: -9 + Math.round(Math.sin(t * 11) * 2), y: -36 }] } : { hands: [{ x: -7, y: -20 }, { x: 4, y: -20 }] };
        actor(stage, "Zach", "zach", zach, t, wave);
        called(stage, 1157, 118, "Zach", t < goes ? t - who - 0.9 : -1, C.r1);
        row.forEach(([id, kind, , colour], i) => {
          const pops = who + 3 + i * 0.4;
          const hop = Math.sin(clamp((t - pops) / 0.35) * Math.PI) * 5;
          const spot = crew[i](t);
          actor(stage, id, kind, spot, t, { hop, eyes: between(t, pops, pops + 0.6) ? "happy" : "open" });
          called(stage, spot.x, i === 1 ? 132 : 150, id, t < goes ? t - pops - 0.15 : -1, colour);
        });
        const pose = t > tools + 3.6 ? { eyes: "up" } : {};
        actor(stage, "scout", "scout", scout, t, pose);
        called(stage, 1006, 150, "scout", t - tools - 3.6, C.t1);
        ["lamp", "scales", "stick", "glass", "wrench", "lantern"].forEach((id, i) => glint(stage, hookAt(id).x + 2, hookAt(id).y - 1, t - toolsEnd + 1.9 - i * 0.2));
      },
    });
  }

  /* ---------------- the scout takes the lamp */
  {
    const [s0, s1] = at.scout;
    const [pick, pickEnd] = at.pick;
    const [read] = at.read;
    const [none] = at.none;
    const take = pickEnd - 0.75;
    const rings = mix(pick, pickEnd, 0.36); // "on a schedule": the little clock over the board goes off
    const leaves = walk([[s0, 1006, 2], [take + 0.45, 1006, 2], [take + 2.45, 896, 2]]).turn([s0, 1]);
    const doorL = leftDoor([leaves], [s0, s1]);
    const walkOut = take + 1.75;
    cue(rings, "chime");
    cue(take, "hook");
    cue(take + 0.55, "door");
    shot("Zach picks a trade", s0, walkOut, {
      cam: () => 898, hour: still("clearing"), clouds: () => 0.5,
      build(stage, t) {
        const pose = using(stage, "scout", leaves, t, { tool: "lamp", take, state: { lit: t > take + 0.35 } });
        world(stage, t, 898, { shed: { left: doorL(t), away: t > take ? ["lamp"] : [], alarm: t > rings && t < rings + 1.1 } });
        // Zach only holds up the card. The clock sends the scout, not he.
        const up = ease(part(t, pick - 0.1, pick + 0.35)) - ease(part(t, rings - 0.1, rings + 0.4));
        const card = carrying(stage, "Zach", "card", { x: 1157, z: 1.5, dir: -1 }, [12, Math.round(mix(-19, -31, up))], (g, x, y) => P.card(g, x, y, "clock"), [[12, mix(-19, -31, up)]]);
        actor(stage, "Zach", "zach", { x: 1157, z: 1.5, dir: -1 }, t, { hands: [card.hands[0], { x: 3, y: -19 }], lean: 0 });
        if (between(t, pick + 0.2, rings)) bubble(stage, 1144, 124, "Clock shops", t - pick - 0.25, { side: -26, ink: C.r1 });
        actor(stage, "scout", "scout", leaves, t, { ...pose, eyes: between(t, rings + 0.1, rings + 0.9) ? "up" : t < take - 0.3 ? "open" : "happy", hop: Math.sin(part(t, rings + 0.15, rings + 0.45) * Math.PI) * 4 });
        if (between(t, rings + 0.35, take + 0.5)) bubble(stage, 1006, 150, "Time to look!", t - rings - 0.35, { side: 6, ink: C.t0 });
      },
    });
    // Along the wall of notices, reading as it goes.
    const along = walk([[walkOut - 0.4, 640, 2], [walkOut + 2.2, 512, 2]], -1);
    const near = walkOut + 1.75;
    const laneCam = (t) => mix(330, 312, ease(part(t, walkOut, near)));
    shot("along the wall of notices", walkOut, near, {
      cam: laneCam, hour: still("clearing"), clouds: () => 0.5, rosa: true,
      build(stage, t) {
        world(stage, t, laneCam(t));
        const spot = along(t);
        const [hx, hy] = [Math.round(spot.x - 9), feet(2) - 16];
        stage.put("lamp held by scout", [1, 3.1], (g) => {
          tool(g, "lamp", hx, hy, -1, { lit: true });
          g.rect(hx - 1, hy, 2, 2, C.s5);
        }, { moves: true });
        called(stage, spot.x + 6, 148, "scout", t - walkOut - 0.2, C.t1);
        stage.light(hx - 24, hy - 14, 34, 1.1);
        stage.put("tag on the notice wall", [-1.1, 0], (g) => P.tag(g, P.TAG_PLACE.x, P.TAG_PLACE.y));
        actor(stage, "scout", "scout", spot, t, { hands: [{ x: -9, y: -16 }] });
      },
    });
    // Close up: the lamp's light goes from sheet to sheet, finds the tag, and the idea is written up.
    const sheet = near + 2.5;
    const spots = [[near, 60, 70], [near + 0.5, 68, 66], [near + 0.85, 192, 78], [near + 1.2, 192, 78], [near + 1.5, 308, 70], [near + 1.8, 308, 70], [near + 2.15, 100, 118], [sheet, 100, 118]];
    const last = none - 0.12;
    cue(sheet, "paper");
    cue(at.read[1] - 1.55, "tick");
    cue(at.read[1] - 0.75, "tick");
    shot("the notices, close", near, last, {
      inset: true, hour: still("clearing"), rosa: true, rosaFrom: near - 2,
      build(stage, t) {
        notices(stage, { sheet: ease(part(t, sheet, sheet + 0.45)), links: t > at.read[1] - 0.75 ? 2 : t > at.read[1] - 1.55 ? 1 : 0 });
        if (t < sheet + 0.2) {
          const next = spots.findIndex(([when]) => when > t);
          const i = next < 0 ? spots.length - 1 : Math.max(1, next); // past the last one it stays there
          const [a, b] = [spots[i - 1], spots[i]];
          const u = ease(part(t, a[0], b[0]));
          stage.light(mix(a[1], b[1], u), mix(a[2], b[2], u), 66, 1.35);
        } else stage.light(190, 110, 180, 1.5);
      },
    });
    // Home again. The slate keeps count, the empty trips too.
    const wall = none + 1.05;
    const home = walk([[last - 1.1, 616, 2], [last + 0.95, 734, 2], [wall + 1.05, 734, 2], [s1 + 1.4, 860, 2]]).turn([last + 0.9, -1], [wall + 0.95, 1]);
    const yardCam = (t) => mix(596, 640, ease(part(t, wall + 1, s1)));
    cue(none + 0.25, "chalk");
    cue(wall + 0.05, "chalk");
    shot("home, with one idea", last, s1, {
      cam: yardCam, rosa: true, rosaFrom: last - 2, hour: still("clearing"), clouds: () => 0.45,
      build(stage, t) {
        const slate = ["Scout's trips"];
        if (t > none + 0.2) slate.push({ text: "1: nothing", c: C.s3, shown: Math.ceil((t - none - 0.2) * 24) });
        if (t > wall) slate.push({ text: "2: one idea", c: C.y3, shown: Math.ceil((t - wall) * 24) });
        world(stage, t, yardCam(t), { yard: { slate } });
        const spot = home(t);
        const shrug = between(t, none + 0.35, wall - 0.15);
        const hx = Math.round(spot.x + 9);
        const hy = feet(2) - 14;
        stage.put("lamp held by scout", [1, 3.1], (g) => {
          tool(g, "lamp", hx, hy, 1, { lit: true });
          g.rect(hx, hy, 2, 2, C.s5);
        }, { moves: true });
        const cardUp = ease(part(t, wall + 0.1, wall + 0.4));
        if (t > wall) stage.put("idea held by scout", [1, 3.1], (g) => P.card(g, Math.round(spot.x) - 11, feet(2) - Math.round(mix(8, 19, cardUp)), "clock"), { moves: true });
        actor(stage, "scout", "scout", spot, t, {
          hands: [{ x: 9, y: -14 }, t > wall ? { x: -11, y: -mix(8, 19, cardUp) } : shrug ? { x: -11, y: -17 } : undefined],
          eyes: shrug ? "shut" : t > wall ? "happy" : "open", hop: Math.sin(part(t, wall, wall + 0.35) * Math.PI) * 5,
        });
      },
    });
  }

  /* ---------------- the critic takes the scales */
  {
    const [s0, s1] = at.critic;
    const [fetch] = at.fetch;
    const [ask, askEnd] = at.ask;
    const [drop, dropEnd] = at.drop;
    const hang = s0 + 0.75;
    const take = fetch + 1.75;
    const scout = walk([[s0, 1006, 1], [hang + 0.6, 1006, 1], [hang + 1.3, 1078, 1], [ask, 1078, 1]]).turn([s0, 1], [hang + 1.35, -1]);
    const critic = walk([[s0 - 1.1, 1250, 6.8], [take - 1.3, 1066, 7.4], [take - 0.45, 1045, 4], [take + 0.5, 1045, 4], [take + 1.05, 1022, 7], [take + 3.1, 900, 7]], -1);
    const doorL = leftDoor([critic], [s0, ask], 6);
    const doorR = rightDoor([critic], [s0, ask]);
    cue(s0 + 0.05, "door");
    cue(hang, "hook");
    cue(take, "hook");
    cue(take + 0.9, "door");
    const close = ask - 0.15;
    shot("the critic takes the scales", s0, close, {
      cam: (t) => mix(898, 872, ease(part(t, take + 0.8, close))), rosa: true, rosaFrom: s0 - 2, hour: still("clearing"), clouds: () => 0.4,
      build(stage, t) {
        const cam = this.cam(t);
        const lamp = using(stage, "scout", scout, t, { tool: "lamp", take: s0 - 5, hang, state: { lit: t < hang - 0.3 } });
        const scales = using(stage, "critic", critic, t, { tool: "scales", take, state: { tilt: Math.round(Math.sin(t * 7) * 1.4) } });
        world(stage, t, cam, { shed: { left: doorL(t), right: doorR(t), away: [...(t < hang ? ["lamp"] : []), ...(t > take ? ["scales"] : [])] } });
        actor(stage, "scout", "scout", scout, t, { ...lamp, eyes: t > hang + 1.4 ? "happy" : "open" });
        actor(stage, "critic", "critic", critic, t, scales);
        called(stage, critic(t).x, 148, "critic", t - take - 0.9, C.p1);
        actor(stage, "Zach", "zach", { x: 1157, z: 1.5, dir: -1 }, t, { hands: [{ x: -7, y: -20 }, { x: 4, y: -20 }] });
      },
    });
    // Close up: one stone for each question.
    const each = (askEnd - ask) / 4;
    const weighed = askEnd + 0.28;
    for (let i = 0; i < 4; i++) cue(ask - 0.1 + (i + 0.68) * each, "stone", { n: i });
    shot("four stones, close", close, weighed, {
      inset: true, rosa: true, rosaFrom: s0 - 2, hour: still("clearing"),
      build(stage, t) {
        const stones = clamp((t - ask + 0.1) / each, 0, 4);
        weighing(stage, { stones, shut: (t % 2.9) < 0.12, nod: Math.round(ease(part(stones % 1, 0.7, 0.8)) * 2 * (1 - part(stones % 1, 0.8, 1))) });
      },
    });
    // A weak one. The critic shakes its head; Zach comes, takes the card, and drops it himself.
    const meet = drop + 3.15;
    const gone = dropEnd + 0.1;
    const zach = walk([[weighed - 1.2, 1010, 2], [meet - 0.45, 785, 2], [meet + 0.45, 785, 2], [gone - 0.75, 797, 2], [s1, 797, 2]], -1).turn([meet - 0.4, -1], [gone - 0.7, 1]);
    const yardCam = (t) => mix(616, 636, ease(part(t, weighed, s1)));
    const lid = (t) => ease(part(t, gone - 0.75, gone - 0.35)) - ease(part(t, gone + 0.45, gone + 0.75));
    cue(gone - 0.7, "lid");
    cue(gone + 0.2, "drop");
    cue(gone + 0.7, "lid");
    shot("Zach drops it", weighed, s1, {
      cam: yardCam, rosa: true, rosaFrom: s0 - 2, hour: turning("clearing", "noon", weighed, s1), clouds: () => 0.35,
      build(stage, t) {
        world(stage, t, yardCam(t), { yard: { lid: lid(t), slate: ["Ideas", { text: "Clocks: OK", c: C.g4 }, { text: "Next: light", c: C.r3, shown: Math.ceil((t - drop) * 24) }] } });
        const shake = between(t, drop + 0.5, drop + 1.7) ? Math.round(Math.sin((t - drop) * 13)) : 0;
        stage.put("scales held by critic", [1, 3.1], (g) => {
          tool(g, "scales", 742, feet(2) - 21, -1, { tilt: -Math.round(ease(part(t, weighed + 0.1, weighed + 0.8)) * 4) });
          g.rect(741, feet(2) - 21, 2, 2, C.s5);
        }, { moves: true });
        // The card: in the critic's hand, then in Zach's, then down into the bin.
        const spot = zach(t);
        const given = t > meet;
        if (t < gone) {
          const [x, y] = given ? [Math.round(spot.x + mix(mix(-21, -12, ease(part(t, meet + 0.05, meet + 0.35))), 13, ease(part(t, meet + 0.45, gone - 0.7)))), feet(2) - Math.round(mix(20, 33, ease(part(t, meet + 0.2, gone - 0.4))))] : [764, feet(2) - 20];
          stage.put(given ? "weak card held by Zach" : "weak card held by critic", [1.1, 3.1], (g) => P.card(g, x, y, "bulb"), { moves: true });
        } else if (t < gone + 0.35) {
          const u = part(t, gone, gone + 0.35);
          const top = FLOOR - 25;
          stage.put("weak card falling", [-1.1, 0.4], (g) => {
            const y = Math.round(mix(feet(2) - 33, top + 19, u * u));
            const held = [];
            for (let j = top; j < top + 24; j++) for (let i = 799; i < 822; i++) held.push(g.get(i, j));
            P.card(g, 810, y, "bulb");
            let n = 0;
            for (let j = top; j < top + 24; j++) for (let i = 799; i < 822; i++) g.set(i, j, held[n++]);
          }, { moves: true });
        }
        actor(stage, "critic", "critic", { x: 753, z: 2, dir: t > meet - 1.4 ? 1 : -1 }, t, {
          hands: t > meet - 1.4 ? [given ? { x: mix(11, 6, ease(part(t, meet, meet + 0.3))), y: mix(-20, -8, ease(part(t, meet, meet + 0.3))) } : { x: 11, y: -20 }, { x: -11, y: -21 }] : [{ x: -11, y: -21 }, { x: 11, y: -20 }],
          eyes: between(t, drop + 0.4, drop + 1.8) ? "down" : "open", glance: shake,
        });
        const grab = t > meet - 0.35 && t < meet + 0.45;
        const holds = given && t < gone;
        actor(stage, "Zach", "zach", spot, t, {
          hands: grab || holds ? [{ x: holds ? mix(mix(-15, -9, ease(part(t, meet + 0.05, meet + 0.35))), 13, ease(part(t, meet + 0.45, gone - 0.7))) : -mix(6, 15, ease(part(t, meet - 0.35, meet))), y: holds ? -mix(20, 33, ease(part(t, meet + 0.2, gone - 0.4))) : -20 }] : t >= gone && t < gone + 0.3 ? [{ x: 12, y: -31 }] : [],
        });
        if (between(t, drop + 0.15, meet - 0.9)) bubble(stage, 753, 141, "Drop it?", t - drop - 0.2, { ink: C.p1 });
      },
    });
  }

  /* ---------------- the test, and the measuring stick */
  const STICK = { x: 940, y: feet(2) - 21 };
  const MARK = 10; // the ribbon, in pixels below the top of the stick
  {
    const [s0, s1] = at.test;
    const [small] = at.small;
    const [mark] = at.mark;
    const [send] = at.send;
    const [reach] = at.reach;
    const cam = (t) => mix(790, 748, ease(part(t, mark - 1.2, mark + 0.6)));
    const place = small + 3.7;
    const builder = walk([[s0, 1052, 7], [s0 + 0.5, 1052, 7], [place - 0.75, 911, 2], [place + 0.7, 911, 2], [place + 1.1, 926, 8], [place + 4.3, 1090, 8]], -1);
    const take = small + 4.5;
    const plant = mark + 0.85;
    const zach = walk([
      [s0, 1160, 1.5], [take - 1.9, 1160, 1.5], [take - 0.5, 1052, 1.5], [take + 0.45, 1052, 1.5], [plant - 0.4, 951, 2], [plant + 1.6, 951, 2], [plant + 2.1, 962, 7.5], [s1, 962, 7.5],
    ], -1).turn([plant + 2.15, -1]);
    // The limits, close up, in Zach's own writing. Then an agent posts the notes.
    const limits = send - 0.1;
    const posting = send + 3.6;
    const sender = walk([[posting - 0.6, 922, 1.5], [posting + 0.6, 863, 1.5], [s1, 863, 1.5]], -1).turn([reach + 0.4, 1]);
    const written = [
      { text: "Limits for this test", y: 46, c: C.r1, from: limits - 9, till: limits - 8 },
      { text: "Who: clock shops only", y: 82, from: send + 0.95, till: send + 1.5 },
      { text: "How many: 40 at most", y: 110, from: send + 1.75, till: send + 2.3 },
      { text: "What it says: only this note", y: 138, from: send + 2.5, till: send + 3.25 },
    ];
    for (const { from, till } of written.slice(1)) cue(from, "chalk", { long: till - from });
    const doorL = leftDoor([builder, zach], [s0, s1], 34);
    cue(s0 + 0.35, "door");
    cue(place, "wood");
    cue(take, "hook");
    cue(plant, "wood");
    cue(plant + 0.8, "ribbon");
    const notes = [0, 1, 2, 3].map((i) => posting + 0.95 + i * 0.5);
    notes.forEach((n) => cue(n + 0.1, "post"));
    // Replies: six by "he can stop there", and three more to the mark.
    const falls = [...Array(6)].map((_, i) => reach + 0.2 + i * 0.26).concat([...Array(4)].map((_, i) => reach + 2.75 + i * 0.32));
    falls.forEach((n, i) => cue(n + 0.45, "letter", { n: i }));
    const full = falls.at(-1) + 0.5;
    cue(full, "chime");
    shot("limits, in Zach's hand", limits, posting, {
      inset: true, hour: still("noon"), rosa: true, rosaFrom: s0,
      build(stage, t) {
        writing(stage, t, written, { paper: true });
        stage.light(190, 90, 240, 0.8);
      },
    });
    const yard = {
      cam, hour: still("noon"), clouds: () => 0.3, rosa: true, rosaFrom: s0,
      build(stage, t) {
        const stickPose = using(stage, "Zach", zach, t, { tool: "stick", take: t < plant ? take : -99, hang: t < plant ? Infinity : -50 });
        world(stage, t, cam(t), { shed: { left: doorL(t), away: t > take ? ["stick"] : [], crate: true, lit: 0.6 } });
        // Rosa's page: carried out and stood on the easel.
        const b = builder(t);
        const set = ease(part(t, place - 0.55, place));
        const [px, py] = [Math.round(mix(b.x - 23, P.EASEL.x, set)), Math.round(mix(feet(b.z) - 5, P.EASEL.y, set))];
        const inHand = t < place;
        stage.put(inHand ? "Rosa's page held by builder" : "Rosa's page", inHand ? [Math.max(-1.1, b.z - 1 - set * 3), b.z + 1.1] : [-1.1, -0.4], (g) => P.page(g, px, py), { moves: true });
        const letGo = ease(part(t, place, place + 0.3));
        actor(stage, "builder", "builder", b, t, {
          hands: t < place ? [{ x: px + 14 - b.x, y: py - 6 - feet(b.z) }, { x: px + 14 - b.x, y: py - 20 - feet(b.z) }] : t < place + 0.3 ? [{ x: mix(-11, -6, letGo), y: mix(-20, -7, letGo) }] : [],
          eyes: between(t, place, place + 0.8) ? "happy" : "open", hop: Math.sin(part(t, place + 0.2, place + 0.55) * Math.PI) * 5,
        });
        // The stick, planted; the ribbon, tied.
        if (t >= plant) stage.put("measuring stick", [3.1, 4], (g) => tool(g, "stick", STICK.x, STICK.y + 2, 1, { ribbon: t > plant + 0.8 ? MARK : 0 }));
        const z = zach(t);
        let pose = stickPose;
        if (between(t, s0 + 0.15, s0 + 2)) bubble(stage, 1158, 121, "Clocks: test it!", t - s0 - 0.15, { side: -42, ink: C.r1 });
        if (between(t, plant, plant + 1.5)) {
          const tie = ease(part(t, plant + 0.1, plant + 0.6)) - ease(part(t, plant + 1.15, plant + 1.45));
          pose = { hands: [{ x: mix(-10, -8, tie), y: mix(-24, -32, tie) }, { x: mix(-4, -8, tie), y: mix(-14, -30, tie) }] };
          if (t > plant + 0.95) bubble(stage, 940, 137, "Pass mark: 10 replies", t - plant - 0.95, { ink: C.r1 });
        }
        // The limits hang beside the post box, and the agent posts the notes one at a time.
        if (t >= posting) {
          stage.put("limits on the post box", [-1.1, 0.4], (g) => {
            g.line(837, FLOOR - 32, 829, FLOOR - 26, C.k1);
            P.note(g, 829, FLOOR - 10);
          });
          const a = sender(t);
          const left = notes.filter((n) => t < n).length;
          const n = notes.find((at) => t < at + 0.22) ?? notes.at(-1);
          const go = ease(part(t, n - 0.22, n)) - ease(part(t, n + 0.1, n + 0.24));
          const [hx, hy] = [mix(-9, 847 - a.x, go), mix(-15, FLOOR - 29 - feet(a.z), go)];
          if (left > 0) stage.put("notes held by sender", [a.z - 1, a.z + 1.15], (g) => { for (let k = Math.min(left - 1, 2); k >= 0; k--) P.envelope(g, Math.round(a.x) + 9 + k, feet(a.z) - 11 - k * 2); }, { moves: true });
          if (between(t, n - 0.22, n)) stage.put("note held by sender", [mix(a.z - 1, -1.1, go), a.z + 1.15], (g) => P.envelope(g, Math.round(a.x + hx), feet(a.z) + Math.round(hy) + 3), { moves: true });
          else if (between(t, n, n + 0.14)) {
            const slot = FLOOR - 27;
            stage.put("note in the slot", [-1.1, 0.4], (g) => {
              const down = Math.round(part(t, n, n + 0.14) * 9);
              const held = [];
              for (let j = slot; j < slot + 12; j++) for (let k = 839; k < 854; k++) held.push(g.get(k, j));
              P.envelope(g, 847, slot + 1 + down);
              let m = 0;
              for (let j = slot; j < slot + 12; j++) for (let k = 839; k < 854; k++) g.set(k, j, held[m++]);
            }, { moves: true });
          }
          const busy = between(t, notes[0] - 0.25, notes.at(-1) + 0.26);
          actor(stage, "sender", "mate", a, t, { hands: busy ? [{ x: hx, y: hy }, { x: 9, y: -12 }] : left > 0 ? [undefined, { x: 9, y: -12 }] : [], eyes: t > full ? "happy" : "open" });
        }
        if (between(t, full - 0.1, s1)) pose = { hands: [{ x: -9, y: -36 }] };
        actor(stage, "Zach", "zach", z, t, pose);
        if (t > full + 0.1) bubble(stage, 960, 134, "10! Build it!", t - full - 0.15, { side: 10, ink: C.g1 });
        // The replies, dropping on the pile beside the stick.
        falls.forEach((from, i) => {
          if (t < from) return;
          const u = part(t, from, from + 0.45);
          const y = feet(2) - 1 - i * 3;
          const [x, fy] = [926 + Math.round(rand(i, 7) * 3) + Math.round((1 - u) * -10), Math.round(mix(-12, y, u * u))];
          stage.put(`reply ${i + 1}`, [1, 3], (g) => {
            g.rect(x - 7, fy - 2, 14, 3, C.s5);
            g.hline(x - 7, x + 6, fy, i % 2 ? C.n4 : C.s3);
            g.rect(x - 1, fy - 2, 2, 1, C.r2);
          }, { moves: true });
        });
        if (between(t, falls[5] + 0.55, falls[6] + 0.3)) bubble(stage, 926, 148, "6: not enough", t - falls[5] - 0.6, { side: -10 });
      },
    };
    shot("a page and a mark", s0, limits, yard);
    shot("notes, inside the limits", posting, s1, yard);
  }

  /* ---------------- the builders take the template */
  {
    const [s0, s1] = at.build;
    const [tpl, tplEnd] = at.template;
    const [chk, chkEnd] = at.checks;
    const [red, redEnd] = at.red;
    const word = (from, till, share) => mix(from, till, share);
    const lift = s0 + 0.75;
    const inside = word(tpl, tplEnd, 0.4) - 0.2;
    const path = walk([[s0, P.SHELF.x, 2], [lift + 0.45, P.SHELF.x, 2], [lift + 4.4, 1330, 2]]);
    const pair = [-24, 24].map((d) => (t) => ({ ...path(t), x: path(t).x + d }));
    const doorR = rightDoor(pair, [s0, inside], 0);
    const cam = (t) => mix(960, 1040, ease(part(t, lift + 0.5, inside)));
    cue(lift, "wood");
    cue(lift + 0.6, "door");
    shot("the template leaves the shed", s0, inside, {
      cam, hour: turning("noon", "gold", s0 - 3, s0 + 0.5), clouds: () => 0.3,
      build(stage, t) {
        const up = ease(part(t, lift, lift + 0.45));
        world(stage, t, cam(t), { shed: { right: doorR(t), crate: t < lift, away: ["stick"], lit: 0.8 } });
        const spot = path(t);
        const y = Math.round(mix(P.SHELF.y, feet(2) - 12, up));
        if (t >= lift) stage.put("template held by builders", [mix(-1.1, 1, up), 3], (g) => tool(g, "crate", Math.round(spot.x), y), { moves: true });
        pair.forEach((at, i) => {
          const b = at(t);
          const side = i ? -1 : 1;
          const grip = { x: side * 10, y: y - 6 - feet(2) };
          const ready = ease(part(t, lift - 0.4, lift));
          actor(stage, i ? "second builder" : "builder", i ? "mate" : "builder", { ...b, dir: t < lift + 0.45 ? side : 1 }, t, { hands: [{ x: mix(side * 6, grip.x, ready), y: mix(-7, grip.y, ready) }] });
        });
      },
    });
    const parts = [0.4, 0.51, 0.62].map((u) => word(tpl, tplEnd, u));
    const rest = word(tpl, tplEnd, 0.8);
    parts.forEach((p) => cue(p, "tick"));
    cue(rest + 0.7, "wood");
    const bench = tplEnd + 0.2;
    shot("inside the template, close", inside, bench, {
      inset: true, hour: still("gold"), rosa: true, rosaFrom: rest,
      build(stage, t) {
        template(stage, { shown: parts.filter((p) => t > p).length, rest: part(t, rest - 0.1, rest + 0.85), beat: t - parts[2] });
        stage.light(190, 80, 260, 0.6);
      },
    });
    // At the bench, then the five lamps close up.
    const lampsAt = [0.41, 0.49, 0.56, 0.62].map((u) => word(chk, chkEnd, u));
    const close = word(chk, chkEnd, 0.38) - 0.25;
    const benchCam = () => 1130;
    const onBench = (stage, how) => stage.put("app on the bench", [-1.1, -0.4], (g) => P.app(g, 1327, P.BENCH.top - 1, how), { moves: true });
    const builders = (stage, t, busy) => [[1286, "builder", "builder", 1], [1370, "second builder", "mate", -1]].forEach(([x, id, kind, dir], i) => {
      const tap = busy ? Math.round(Math.abs(Math.sin(t * 7 + i * 1.7)) * 4) : 0;
      actor(stage, id, kind, { x, z: 2, dir }, t, { hands: [{ x: dir * 10, y: -20 - tap }, { x: dir * 8, y: -15 }] });
    });
    for (let s = bench + 0.2; s < close - 0.2; s += 0.45) cue(s, "tap");
    shot("at the bench", bench, close, {
      cam: benchCam, hour: still("gold"), clouds: () => 0.3, rosa: true, rosaFrom: rest,
      build(stage, t) {
        world(stage, t, 1130, { shed: { away: ["stick"], crate: false, lit: 0.9 } });
        onBench(stage, "half");
        builders(stage, t, true);
      },
    });
    const click = word(chk, chkEnd, 0.72);
    const bad = red - 0.15;
    lampsAt.forEach((n, i) => cue(n + 0.25, "lamp", { n: i }));
    cue(click + 0.95, "click");
    cue(bad, "wrong");
    const back = mix(red, redEnd, 0.4);
    shot("five lamps, close", close, back, {
      inset: true, hour: still("gold"), rosa: true, rosaFrom: rest,
      build(stage, t) {
        const state = lampsAt.map((n) => (t > n + 0.25 ? 1 : 0)).concat(t > bad ? 2 : 0);
        // The pointer presses at 0.55; the answer shows with the lamp.
        const p = t > bad ? 0.8 : Math.min(0.7, part(t, click, click + 1.7));
        checks(stage, { state, pointer: p });
        stage.light(190, 80, 260, 0.7);
      },
    });
    // The wrench from the shed puts it right.
    const fix = back + 1.1;
    const live = redEnd - 0.15;
    const mender = walk([[back - 1.8, 1110, 7], [back - 0.1, 1226, 7], [fix - 0.2, 1300, 2.4], [s1, 1300, 2.4]]);
    const benchDoor = rightDoor([mender], [back - 1, s1]);
    const again = [0, 1, 2, 3, 4].map((i) => fix + 0.55 + i * 0.1);
    cue(live, "on");
    for (const d of [0, 0.22, 0.44]) cue(fix + d, "tap");
    again.forEach((n, i) => cue(n, "lamp", { n: i }));
    shot("mended, and put live", back, s1, {
      cam: benchCam, hour: still("gold"), clouds: () => 0.3, rosa: true, rosaFrom: rest,
      build(stage, t) {
        const done = t > again[4];
        world(stage, t, 1130, { shed: { right: benchDoor(t), away: ["stick", "wrench"], crate: false, lit: 0.9 }, bench: t < fix + 0.45 ? [1, 1, 1, 1, 2] : again.map((n) => (t > n ? 1 : 0)) });
        onBench(stage, t > live ? "on" : "half");
        glint(stage, 1348, 130, t - live);
        if (t > live + 0.15) bubble(stage, 1327, 139, "Live!", t - live - 0.15, { ink: C.g1 });
        const spot = mender(t);
        const work = between(t, fix - 0.3, fix + 0.6);
        const wy = work ? Math.round(Math.abs(Math.sin((t - fix) * 14)) * 5) : 0;
        const [hx, hy] = [Math.round(spot.x + 9), feet(spot.z) - 19 - wy];
        stage.put("wrench held by builder", [spot.z - 1, spot.z + 1.1], (g) => {
          tool(g, "wrench", hx, hy, 1);
          g.rect(hx, hy, 2, 2, C.s5);
        }, { moves: true });
        actor(stage, "builder", "builder", spot, t, { hands: [{ x: 9, y: -19 - wy }], eyes: done ? "happy" : "open", hop: Math.abs(Math.sin(part(t, live + 0.1, live + 0.8) * Math.PI * 2)) * 5 });
        actor(stage, "second builder", "mate", { x: 1370, z: 2, dir: -1 }, t, { eyes: done ? "happy" : "open", hop: Math.abs(Math.sin(part(t, live + 0.2, live + 0.9) * Math.PI * 2)) * 5 });
      },
    });
  }

  /* ---------------- the gate */
  {
    const [s0, s1] = at.launch;
    const [gate, gateEnd] = at.gate;
    const [his, hisEnd] = at.his;
    const close = his - 0.15;
    const push = mix(gate, gateEnd, 0.62);
    const opens = (t) => ease(part(t, push, push + 0.9));
    const cam = (t) => mix(1120, 1150, ease(part(t, s0, close)));
    cue(push, "door");
    shot("the shut gate, and Zach", s0, close, {
      cam, hour: turning("gold", "dusk", s0 - 1.5, s0 + 1.8), clouds: () => 0.3, rosa: true, rosaFrom: s0 - 2,
      build(stage, t) {
        world(stage, t, cam(t), { shed: { away: ["stick", "wrench"], crate: false }, green: { open: opens(t), screen: null, wire: true }, bench: [1, 1, 1, 1, 1] });
        stage.put("app on the bench", [-1.1, -0.4], (g) => P.app(g, 1327, P.BENCH.top - 1, "on"));
        stage.light(1327, 140, 50, 0.8);
        const lets = ease(part(t, push, push + 0.25));
        actor(stage, "Zach", "zach", { x: 1411, z: 2, dir: 1 }, t, { hands: [{ x: mix(15, 12, lets), y: mix(-31, -26, lets) }], nod: between(t, push - 0.9, push - 0.1) ? 1 : 0 });
        called(stage, 1432, 126, opens(t) > 0.5 ? "open" : "shut", t - s0 - 0.2, opens(t) > 0.5 ? C.g1 : C.r1);
        actor(stage, "builder", "builder", { x: 1290, z: 2, dir: 1 }, t, { eyes: t > push + 0.6 ? "happy" : "open" });
        actor(stage, "second builder", "mate", { x: 1366, z: 2, dir: 1 }, t, { eyes: t > push + 0.6 ? "happy" : "open" });
      },
    });
    const w = (u) => mix(his, hisEnd, u);
    const kept = [
      { text: "Always Zach's", y: 46, c: C.y3, from: close - 9, till: close - 8 },
      { text: "Money", y: 82, from: w(0), till: w(0.16) },
      { text: "Accounts", y: 110, from: w(0.22), till: w(0.42) },
      { text: "Anything legal", y: 138, from: w(0.5), till: w(0.84) },
    ];
    kept.slice(1).forEach(({ from, till }) => cue(from, "chalk", { long: till - from }));
    shot("what stays with Zach", close, s1, {
      inset: true, hour: still("dusk"),
      build(stage, t) {
        writing(stage, t, kept);
        stage.light(190, 90, 240, 1.35);
      },
    });
  }

  /* ---------------- the night round */
  {
    const [s0, s1] = at.ops;
    const [round] = at.round;
    const [four, fourEnd] = at.four;
    const [dark] = at.dark;
    const [cause] = at.cause;
    const [fix, fixEnd] = at.fix;
    const [well] = at.well;
    const [hand] = at.hand;
    const out1 = ["stick", "wrench"]; // still in use elsewhere
    const greenCam = 1392;
    const shedCam = 950;
    const evening = still("night");
    // 1. The app is online: the gate stands open, the booth is lit.
    const lantern = round + 1.5;
    const rosaLooks = walk([[s0 - 1, 1660, 2], [s0 + 0.6, 1625, 2]], -1);
    shot("Rosa's app is online", s0, lantern, {
      cam: () => greenCam, hour: turning("dusk", "night", s0 - 2, s0 + 1.4), stars: (t) => part(t, s0, s0 + 1.4) * 0.9, clouds: () => 0.2, rosa: true, rosaFrom: s0,
      build(stage, t) {
        world(stage, t, greenCam, { shed: {}, green: { open: 1, screen: "on" } });
        actor(stage, "Rosa", "rosa", rosaLooks, t, {});
      },
    });
    cue(s0 + 0.2, "chime");
    // 2. The checker takes the lantern.
    const take = lantern + 0.5;
    const goes = walk([[lantern, 1086, 1.5], [take + 0.4, 1086, 1.5], [take + 0.85, 1112, 7.5], [take + 2.8, 1230, 7.5]]);
    const doorR = rightDoor([goes], [lantern, take + 4]);
    const walks = take + 1.75;
    const zachDesk = (stage, t, more = {}) => actor(stage, "Zach", "zach", { x: 1157, z: 1.5, dir: -1 }, t, { hands: [{ x: -7, y: -20 }, { x: 4, y: -20 }], nod: 1, ...more });
    cue(take, "hook");
    cue(take + 0.75, "door");
    shot("the checker takes the lantern", lantern, walks, {
      cam: () => shedCam, hour: evening, stars: () => 0.9, clouds: () => 0.2,
      build(stage, t) {
        const pose = using(stage, "checker", goes, t, { tool: "lantern", take, state: { lit: t > take + 0.3 } });
        world(stage, t, shedCam, { shed: { right: doorR(t), away: t > take ? [...out1, "lantern"] : out1, crate: true } });
        const lx = pose.tool;
        if (lx && t > take + 0.3) stage.light(lx.x, lx.y + 8, 44, 1.2);
        zachDesk(stage, t);
        actor(stage, "checker", "checker", goes, t, pose);
        called(stage, goes(t).x - 16, 145, "checker", t < take + 0.7 ? t - lantern - 0.1 : -1, C.g1);
      },
    });
    // 3. Four questions, close up.
    const q = [0.16, 0.64, 0.86, 1.06].map((u) => mix(four, fourEnd, u));
    const night = dark - 0.6;
    q.forEach((n) => cue(n, "tick"));
    shot("four questions, close", walks, night, {
      inset: true, hour: evening, rosa: true, rosaFrom: walks - 0.2,
      build(stage, t) {
        const ticks = q.filter((n) => t > n).length;
        checklist(stage, { ticks, shut: (t % 3.1) < 0.12, sway: Math.round(Math.sin(t * 2.4) * 1.2) });
        stage.light(170, 130, 330, 1.7);
      },
    });
    // 4. A stormy night. The screen goes dark; the checker does not touch it, it rings.
    const out = dark + 0.75;
    const pull = dark + 2.65;
    const comes = walk([[night - 0.5, 1432, 2], [out + 0.35, 1512, 2], [pull - 1.05, 1512, 2], [pull - 0.75, 1511, 2], [pull + 3, 1511, 2]]).turn([out + 0.4, 1], [pull - 0.8, -1]);
    const rings = pull + 0.55;
    const stormy = (t) => ([out - 0.12, out + 0.08, cause + 1.7].some((n) => between(t, n, n + 0.07)) ? 1 : 0);
    cue(out - 0.1, "thunder");
    cue(out, "off");
    cue(pull, "rope");
    shot("the screen goes dark", night, rings, {
      cam: () => greenCam, hour: still("storm"), rain: () => 1, clouds: () => 1, flash: stormy, rosa: true, rosaFrom: walks,
      build(stage, t) {
        const down = ease(part(t, pull - 0.1, pull + 0.1)) * (0.6 + 0.4 * Math.sin((t - pull) * 16));
        const tug = t > pull - 0.1 ? Math.round(clamp(down) * 6) : 0;
        world(stage, t, greenCam, { green: { open: 1, screen: t > out ? "dark" : "on", pull: tug } });
        const spot = comes(t);
        const alarm = t > out + 0.05;
        const reach = ease(part(t, pull - 0.5, pull - 0.1));
        // The lantern is in the hand away from the rope.
        const [hx, hy] = [Math.round(spot.x) + 10, feet(2) - 17];
        stage.put("lantern held by checker", [1, 3.1], (g) => {
          tool(g, "lantern", hx, hy, 1, { lit: true });
          g.rect(hx, hy, 2, 2, C.s5);
        }, { moves: true });
        stage.light(hx, hy + 8, 64, 1.3);
        const lanternHand = { x: 10, y: -17 };
        const free = { x: mix(-5, 1498 - spot.x, reach), y: mix(-7, -27 + tug, reach) };
        actor(stage, "checker", "checker", spot, t, { hands: spot.dir > 0 ? [lanternHand] : [free, lanternHand], eyes: alarm && t < pull - 0.6 ? "wide" : "open", hop: Math.sin(part(t, out + 0.42, out + 0.72) * Math.PI) * 6 });
        if (between(t, out + 0.5, pull - 0.6)) bubble(stage, 1512, 140, "No answer!", t - out - 0.5, { side: 6, ink: C.r1 });
      },
    });
    // 5. The bell rings in the shed. Nobody is at the desk: the ops agent gets up by itself and takes the glass.
    const glass = cause + 1.05;
    const stand = hookAt("glass").x + 9;
    const agent = walk([[rings - 1, 1122, 1.5], [rings + 1.0, 1122, 1.5], [glass - 0.5, stand, 1.5], [glass + 0.4, stand, 1.5], [glass + 0.8, stand + 14, 7.5], [glass + 3.2, 1230, 7.5]], 1).turn([rings + 0.95, -1], [glass + 0.42, 1]);
    const lampOn = rings + 0.75;
    for (const d of [0, 0.4]) cue(rings + d, "bell");
    cue(lampOn, "click");
    cue(glass, "hook");
    const read = glass + 1.75;
    const doorOut = rightDoor([agent], [rings, read]);
    shot("the ops agent picks it up", rings, read, {
      cam: () => shedCam, hour: still("storm"), rain: () => 1, clouds: () => 1, flash: stormy, rosa: true, rosaFrom: walks,
      build(stage, t) {
        const pose = using(stage, "ops", agent, t, { tool: "glass", take: glass });
        const awake = t > lampOn;
        world(stage, t, shedCam, { shed: { right: doorOut(t), away: [...out1, "lantern", ...(t > glass ? ["glass"] : [])], crate: true, lit: awake ? 1 : 0.5, desk: 0.2, ringing: t < rings + 1.1 } });
        const spot = agent(t);
        if (between(t, rings + 0.45, cause - 0.05)) bubble(stage, 1122, 146, "I'm on it.", t - rings - 0.45, { side: -8, ink: C.n1 });
        if (t > cause) called(stage, spot.x, 145, "ops agent", t - cause, C.n1);
        actor(stage, "ops", "ops", spot, t, { ...pose, eyes: t < rings + 0.15 ? "shut" : t < rings + 0.8 ? "wide" : "open", hop: Math.sin(part(t, rings + 0.15, rings + 0.45) * Math.PI) * 5 });
      },
    });
    // 6. The last change, line by line.
    const found = read + 1.35;
    const mended = fix + 0.75;
    const five = mix(fix, fixEnd, 0.36);
    const lensAt = [[read, 90, 60], [read + 0.45, 210, 56], [read + 0.75, 110, 82], [found - 0.1, 206, 110], [mended - 0.25, 206, 110], [mended + 0.15, 300, 160]];
    cue(found, "wrong");
    cue(mended, "tick");
    shot("one bad line, close", read, five, {
      inset: true, hour: still("night"), rosa: true, rosaFrom: read, rosaRight: true,
      build(stage, t) {
        const i = Math.max(1, lensAt.findIndex(([when]) => when > t));
        const [a, b] = t > lensAt.at(-1)[0] ? [lensAt.at(-1), lensAt.at(-1)] : [lensAt[i - 1], lensAt[i]];
        const u = ease(part(t, a[0], b[0] || 1));
        lineByLine(stage, { lens: [Math.round(mix(a[1], b[1], u) + Math.sin(t * 2.4) * 1.4), Math.round(mix(a[2], b[2], u) + Math.sin(t * 3.7) * 1.2)], found: t > found ? 1 : 0, fixed: t > mended });
        stage.light(190, 90, 260, 1.5);
      },
    });
    const ups = [0.2, 0.5, 0.8, 1.1].map((d) => five + d);
    const live = mix(fix, fixEnd, 0.78);
    const lastUp = five + 1.7;
    [...ups, lastUp].forEach((n, i) => cue(n, "lamp", { n: i }));
    shot("the same five checks", five, live, {
      inset: true, hour: still("night"), rosa: true, rosaFrom: five - 0.3,
      build(stage, t) {
        const state = [...ups, lastUp].map((n) => (t > n ? 1 : 0));
        checks(stage, { state, pointer: t > lastUp ? 0.8 : Math.min(0.7, part(t, five + 0.75, lastUp)) });
        stage.light(190, 80, 260, 1.4);
      },
    });
    // 7. Live again; the round comes by, and the app answers.
    const on = live + 0.45;
    const seen = well + 1.3;
    const report = well + 2.35;
    const again = walk([[live - 0.2, 1418, 2], [seen - 0.3, 1514, 2], [report, 1514, 2]]);
    cue(on, "on");
    [0, 1, 2, 3].forEach((i) => cue(seen + 0.1 + i * 0.16, "tick"));
    shot("all well", live, report, {
      cam: () => greenCam, hour: turning("night", "dawn", live - 0.8, report), rain: (t) => 0.5 * (1 - part(t, live, live + 1.6)), clouds: () => 0.5, stars: (t) => 0.5 * (1 - part(t, live, live + 2)), rosa: true, rosaFrom: five - 0.3,
      build(stage, t) {
        world(stage, t, greenCam, { green: { open: 1, screen: t > on ? "on" : "dark" } });
        const spot = again(t);
        const [hx, hy] = [Math.round(spot.x) + 10, feet(2) - 17];
        stage.put("lantern held by checker", [1, 3.1], (g) => {
          tool(g, "lantern", hx, hy, 1, { lit: true });
          g.rect(hx, hy, 2, 2, C.s5);
        }, { moves: true });
        stage.light(hx, hy + 8, 56, 1.1);
        const good = t > seen + 0.8;
        actor(stage, "checker", "checker", spot, t, { hands: [{ x: 10, y: -17 }], eyes: good ? "happy" : "open", hop: Math.sin(part(t, seen + 0.75, seen + 1.05) * Math.PI) * 6 });
        glint(stage, 1580, 128, t - on);
        if (t > seen) stage.label((g) => {
          g.box(1461, 118, 62, 17, C.s5 + GLOW, C.k1 + GLOW);
          for (let i = 0; i < 4; i++) if (t > seen + 0.1 + i * 0.16) tick(g, 1465 + i * 14, 122, C.g2 + GLOW);
        });
      },
    });
    // 8. In the morning Zach gets a short report, and the one thing the agent will not decide.
    const given = report + 1.35;
    const handed = hand + 2.6;
    const enters = walk([[report - 0.8, 1086, 1.5], [report + 0.75, 1126, 1.5], [s1, 1126, 1.5]]);
    const desk = { x: 1157, z: 1.5, dir: -1 };
    cue(given, "paper");
    cue(hand + 0.5, "letter", { n: 0 });
    cue(handed, "paper");
    shot("a report, and a refund", report, s1, {
      cam: () => shedCam, hour: still("dawn"), clouds: () => 0.3, rosa: true, rosaFrom: five - 0.3,
      build(stage, t) {
        world(stage, t, shedCam, { shed: { away: [...out1, "lantern"], crate: true, lit: 0.8 } });
        const spot = enters(t);
        // One paper after the other goes from the agent's hand to Zach's.
        const offer = ease(part(t, given - 0.6, given - 0.2));
        const show = ease(part(t, hand + 0.3, hand + 0.7));
        const offer2 = ease(part(t, handed - 0.5, handed - 0.1));
        const off = ease(part(t, given + 0.05, given + 0.4));
        const aside = ease(part(t, handed - 1.1, handed - 0.6));
        const off2 = ease(part(t, handed + 0.05, handed + 0.4));
        // Both hold a paper by its own edge while it changes hands: the agent on the left, Zach on the right.
        const [MEET, LOW] = [1142, -17];
        const mine = [undefined, undefined];
        const his = [{ x: mix(-5, -7, t < given ? offer : 1 - off), y: -20 }, { x: 4, y: -20 }];
        const paper = (what, who, z, x, y, draw) => stage.put(`${what} held by ${who}`, [z - 1, z + 1.1], (g) => draw(g, Math.round(x), feet(z) + Math.round(y)), { moves: true });
        const reportCard = (g, x, y) => P.note(g, x, y, true);
        if (t < given) {
          const x = mix(spot.x + 8, MEET, offer);
          mine[0] = { x: x - 6 - spot.x, y: LOW - 5 };
          paper("report", "ops", spot.z, x, LOW, reportCard);
        } else {
          const x = mix(mix(MEET, 1151, off), 1169, aside);
          const y = mix(mix(LOW, LOW - 3, off), LOW - 1, aside);
          his[aside > 0 ? 1 : 0] = { x: x + (aside > 0 ? -4 : mix(7, 3, off)) - desk.x, y: y - 5 };
          if (aside > 0) his[0] = { x: mix(-5, -7, clamp(offer2 - off2)), y: mix(-20, -21, off2) };
          paper("report", "Zach", desk.z, x, y, reportCard);
        }
        if (t < handed) {
          const x = mix(mix(spot.x - 8, spot.x + 8, show), MEET, offer2);
          const y = mix(-9, LOW - 1, show);
          mine[show > 0.5 ? 0 : 1] = { x: x - 5 - spot.x, y: y - 3 };
          paper("letter", "ops", spot.z, x, y, P.envelope);
        } else {
          const x = mix(MEET, 1151, off2);
          his[0] = { x: x + mix(6, 2, off2) - desk.x, y: LOW - 4 };
          paper("letter", "Zach", desk.z, x, LOW - 1, P.envelope);
        }
        actor(stage, "ops", "ops", spot, t, { hands: mine, eyes: between(t, given, given + 1.2) ? "happy" : "open" });
        actor(stage, "Zach", "zach", desk, t, { hands: his, nod: between(t, given + 0.5, given + 1.3) || t > handed + 0.4 ? 1 : 0 });
        if (between(t, report + 0.4, hand - 0.1)) bubble(stage, 1126, 146, "Found it, fixed it.", t - report - 0.4, { side: -24, ink: C.n1 });
        if (between(t, hand + 0.6, handed)) bubble(stage, 1126, 146, "A refund request.", t - hand - 0.6, { side: -22, ink: C.n1 });
        if (t > handed + 0.25) bubble(stage, 1157, 122, "That's for me.", t - handed - 0.25, { side: -12, ink: C.r1 });
      },
    });
  }

  /* ---------------- everything back on its hook */
  {
    const [s0] = at.end;
    const [, homeEnd] = at.home;
    const [named] = at.name;
    const [address] = at.address;
    const one = s0 + 1.0;
    const two = s0 + 2.0;
    const three = s0 + 2.9;
    // Zach hangs the stick, the builder the wrench, the checker the lantern; the others are home already.
    const zach = walk([[s0, 1034, 1.5], [one - 0.4, 1046, 1.5], [one + 0.45, 1046, 1.5], [one + 1.1, 1022, 1.5]], 1).turn([one + 1.15, 1]);
    const builder = walk([[s0 - 1, 1140, 7], [two - 0.45, 1072, 4], [two + 0.45, 1072, 4], [two + 0.9, 1060, 7.5]], -1).turn([two + 0.95, 1]);
    const checker = walk([[s0, 1240, 7.4], [three - 0.75, 1122, 7.4], [three - 0.45, 1104, 4], [three + 0.45, 1104, 4], [three + 0.6, 1108, 5]], -1).turn([three + 0.65, -1]);
    const doorR = rightDoor([checker], [s0 - 1, homeEnd + 3]);
    const shuts = [homeEnd + 0.1, homeEnd + 1.35];
    const cam = (t) => mix(872, 898, ease(part(t, s0, homeEnd)));
    const lift = (t) => ease(part(t, shuts[0] + 0.3, named + 0.9)) * 36;
    cue(s0 + 0.1, "door");
    for (const n of [one, two, three]) cue(n, "hook");
    cue(three + 0.25, "chime");
    cue(shuts[0], "flap");
    cue(named + 0.2, "name");
    shot("every tool home", s0, length, {
      cam, lift, hour: still("dawn"), clouds: () => 0.3,
      build(stage, t) {
        const front = 1 - ease(part(t, ...shuts));
        const a = using(stage, "Zach", zach, t, { tool: "stick", take: s0 - 9, hang: one, state: {} });
        const b = using(stage, "builder", builder, t, { tool: "wrench", take: s0 - 9, hang: two });
        const c = using(stage, "checker", checker, t, { tool: "lantern", take: s0 - 9, hang: three, state: { lit: t < three - 0.3 } });
        const away = [];
        if (t < one) away.push("stick");
        if (t < two) away.push("wrench");
        if (t < three) away.push("lantern");
        world(stage, t, cam(t), { shed: { front, right: doorR(t), away, crate: true } });
        if (front < 0.02) return void title(stage, t);
        const glad = t > three + 0.3;
        actor(stage, "Zach", "zach", zach, t, a);
        actor(stage, "builder", "builder", builder, t, { ...b, eyes: glad ? "happy" : "open" });
        actor(stage, "checker", "checker", checker, t, { ...c, eyes: glad ? "happy" : "open" });
        Object.keys(HOLD).forEach((id, i) => glint(stage, hookAt(id).x + 2, hookAt(id).y - 1, t - three - 0.35 - i * 0.09));
        title(stage, t);
      },
    });
    const title = (stage, t) => {
      if (t < named) return;
      stage.label((g) => {
        const cx = 898 + W / 2;
        const drop = Math.round((1 - ease(part(t, named, named + 0.5))) * -44);
        g.oy = 0;
        for (const [i, j] of RIM) name(g, cx + i, 8 + j + drop, 4, C.s5 + GLOW);
        name(g, cx, 8 + drop, 4, C.k1 + GLOW, { split: C.r1 + GLOW });
        const shown = Math.floor((t - named - 0.7) * 40);
        if (shown > 0) for (const [i, j] of [...RIM.map(([i, j]) => [i / 2, j / 2]), [0, 0]]) write(g, "Small web apps for small businesses", cx + i, 51 + j, (i || j ? C.s5 : C.k1) + GLOW, { align: 0.5, shown });
        if (t > address - 0.1) {
          const y = Math.round(mix(H, 186, ease(part(t, address - 0.1, address + 0.35))));
          g.rect(898, y, W, H - y, C.k1 + GLOW);
          g.rect(898, y, W, 1, C.y2 + GLOW);
          write(g, "autoshed.app", cx, y + 22, C.y4 + GLOW, { name: "title", align: 0.5 });
        }
      });
    };
  }

  // Joined end to end, in order.
  shots.sort((a, b) => a.from - b.from);
  shots.forEach((s, i) => {
    const next = shots[i + 1]?.from ?? length;
    if (Math.abs(s.to - next) > 1e-6) throw new Error(`"${s.id}" ends at ${s.to.toFixed(2)}, the next shot starts at ${next.toFixed(2)}`);
  });
  cues.sort((a, b) => a.t - b.t);
  return { shots, cues, asides, at };
}

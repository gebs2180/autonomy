/**
 * Who and what moves. Every function draws in its own small space: x to the right, y down, (0, 0) on the ground
 * between the feet (for things that are carried: at the hand that holds them).
 */
import { arc, bend, box2, clamp, crook, hash, INK, lerp, noise, part, PENCIL, RED, smooth, soft, tube, WASH_LIGHT, WASH_RED, WASH_SHADE } from "./ink.js";
import { letter } from "./letters.js";

const { PI, abs, cos, max, min, sin } = Math;
const mirror = (points, s) => points.map(([x, y]) => [x * s, y]);

/** A limb as a bent tube with an outline; paper inside. */
function limb(pen, points, widths, o = {}) {
  const [left, right] = tube(points, widths);
  pen.solid([...left, ...right.reverse()]);
  pen.stroke(left, o);
  pen.stroke(right, o);
  if (o.shade) pen.wash([...left, ...right], WASH_SHADE, o.shade);
}

/** Where a foot is, for a place in the walk. Planted while u < 0.5, so it doesn't slide. */
export function foot(phase, side, stride, rest, moving, lift) {
  const u = (((phase / 2 + side * 0.5) % 1) + 1) % 1;
  const x = u < 0.5 ? stride * (0.5 - 2 * u) : stride * (-0.5 + 2 * soft((u - 0.5) * 2) * 0.5 * 1);
  const y = u < 0.5 ? 0 : sin((u - 0.5) * 2 * PI) * lift;
  return [lerp(rest, x, moving), y * moving, u < 0.5 ? 0 : cos((u - 0.5) * 2 * PI) * 0.5 * moving];
}

/** Where the hands are: swinging along, or where the pose puts them, or on the way (grip 0..1). */
const held = (pose, rest) =>
  rest.map((r, i) => {
    const h = pose.hands?.[i];
    const k = h ? (pose.grip?.[i] ?? 1) : 0;
    return k ? [lerp(r[0], h[0], k), lerp(r[1], h[1], k)] : r;
  });

/* ---------- agents ---------- */

/**
 * A software agent: a tin with legs. pose: { dir -1..1, phase, moving, stride, hands: [[x, h], [x, h]], look [x, y],
 * hat, blink, tilt, squash, mood, held(pen, hands) }. Hands are offsets from the feet, h up.
 */
export function agent(pen, pose) {
  const { dir = 0, phase = 0, moving = 0, stride = 60, hat, blink = 0, tilt = 0, mood = 0, look = [0, 0], t = 0 } = pose;
  const s = dir < 0 ? -1 : 1;
  const bob = moving * 4 * abs(sin(phase * PI)) + (1 - moving) * 1.2 * sin(t * 2.1 + (pose.seed ?? 0));
  const lean = tilt + moving * 0.07 * s;
  const hips = 50 + bob;
  const swing = moving * 20 * sin(phase * PI);
  const hands = held(pose, [[-57 + swing * s, 36 + abs(swing) * 0.5 + bob], [57 - swing * s, 36 + abs(swing) * 0.5 + bob]]);
  const near = s > 0 ? 0 : 1; // the arm on our side of the tin
  const shoulders = [[-43, 116 + bob], [43, 116 + bob]].map(([x, h]) => [x * cos(lean) + (h - hips) * sin(lean), h - x * sin(lean) * 0.6]);
  const arm = (i) => {
    const [a, b] = [shoulders[i], hands[i]].map(([x, h]) => [x, -h]);
    const elbow = crook(a, b, 48, i);
    limb(pen, [a, elbow, b], [12, 11, 10], { w: 2.3 });
    const turn = Math.atan2(b[1] - elbow[1], b[0] - elbow[0]);
    pen.push(b[0], b[1], turn);
    pen.blob([[-5, -7], [5, -10], [13, -6], [14, 4], [6, 9], [-5, 7]], { w: 2.3 });
    pen.stroke([[4, -9], [8, -13], [12, -11]], { w: 2 });
    pen.pop();
  };
  // Legs.
  [0, 1].forEach((i) => {
    const [fx, fy, turn] = foot(phase, i, stride, (i ? 1 : -1) * 19, moving, 17);
    const from = [(i ? 1 : -1) * 17 + dir * 3, -hips - 3];
    const to = [fx + (i ? 1 : -1) * 5 * (1 - abs(dir)), -fy - 9];
    limb(pen, [from, bend(from, to, 29, 29, -s), to], [13, 11, 10], { w: 2.3 });
    pen.push(to[0], to[1], turn * s, s, 1);
    pen.blob([[-9, 8], [-10, 0], [0, -6], [10, -4], [15, 2], [16, 9], [2, 10]], { w: 2.5 });
    pen.pop();
  });
  if (near === 0) arm(1);
  else arm(0);
  // The tin.
  pen.push(0, -hips, lean);
  const body = [[-41, 2], [-46, -60], [-45, -112], [-30, -121], [0, -124], [30, -121], [45, -112], [46, -60], [41, 2], [24, 9], [0, 11], [-24, 9]];
  pen.solid(body);
  pen.wash([[-45, -110], [-20, -116], [-24, 6], [-41, 1]], WASH_SHADE, 0.42);
  pen.stroke([[-45, -110], [-46.5, -58], [-41, 2]], { w: 3.1 });
  pen.stroke([[45, -110], [46.5, -58], [41, 2]], { w: 3.4 });
  pen.arc(0, 0, 41, 10.5, PI, 0, { w: 3.1 });
  pen.arc(0, -112, 45, 11, 0, 2 * PI, { w: 2.5 });
  pen.arc(0, -101, 46, 11, PI * 0.97, PI * 0.03, { w: 1.6 });
  pen.arc(0, -13, 43, 10.5, PI * 0.97, PI * 0.03, { w: 1.6 });
  pen.hatch([[-44, -92], [-27, -88], [-27, -6], [-41, -9]], { turn: -1.05, gap: 7, w: 1.3 });
  for (const x of [-30, 0, 30]) pen.stroke([[x, -1 + (abs(x) < 5 ? 3 : 0)], [x + 1.5, 0 + (abs(x) < 5 ? 3 : 0)]], { w: 3 });
  // The face slides round the tin as it turns.
  const fx = dir * (hat === "critic" ? 11 : 17) + look[0] * 5;
  const fy = -60 + look[1] * 5;
  const open = 1 - blink;
  for (const e of [-1, 1]) {
    const ex = fx + e * 16 * (1 - 0.18 * abs(dir));
    if (hat === "critic") {
      pen.blob(arc(ex, fy, 13.5, 13.5, 0, 2 * PI, 0, 12), { w: 2.6 });
    }
    if (open < 0.3) pen.stroke([[ex - 6, fy], [ex + 6, fy + 1]], { w: 2.6 });
    else {
      const r = hat === "critic" ? 5.2 : 6.6;
      pen.dot(ex + look[0] * 2, fy + look[1] * 2, r * 0.9, r * 1.15 * open);
    }
    if (mood < -0.2) pen.stroke([[ex - 8 * e, fy - 15], [ex + 7 * e, fy - 12]].map(([x, y]) => [x, y]), { w: 2.2 });
  }
  if (hat === "critic") pen.stroke([[fx - 3, fy - 1], [fx + 3, fy - 1]], { w: 2.4 });
  pen.curve([[fx - 9, fy + 21 - mood * 1], [fx, fy + 22 + mood * 6], [fx + 9, fy + 21 - mood * 1]], { w: 2.5 });
  // On its head.
  const wag = 5 * sin(t * 5 + (pose.seed ?? 0)) * (0.35 + moving);
  if (hat === "scout") {
    // A wide-brimmed hat with a leaf in it.
    pen.blob([[-58, -114], [-30, -124], [0, -127], [30, -124], [58, -114], [32, -106], [0, -103], [-32, -106]], { w: 2.7 });
    pen.shape(smooth([[-29, -121], [-25, -146], [-8, -152], [2, -147], [13, -153], [27, -145], [30, -121], [0, -115]], true), { round: true, w: 2.7 });
    pen.hatch([[-28, -128], [28, -128], [29, -120], [0, -115], [-28, -120]], { turn: -0.6, gap: 4, w: 1.3 });
    pen.curve([[20, -126], [32, -146], [30, -166 + wag * 0.4], [22, -148], [20, -126]], { w: 2 });
  } else if (hat === "paper" || hat === "paper2") {
    // A folded paper hat.
    pen.shape([[-54, -110], [0, -172], [54, -110], [0, -99]], { w: 2.6 });
    pen.stroke([[-54, -110], [0, -126], [54, -110]], { w: 2 });
    pen.stroke([[0, -172], [1, -127]], { w: 1.4 });
    if (hat === "paper2") pen.hatch([[-40, -114], [0, -160], [0, -124]], { turn: 0.9, gap: 6, w: 1.1 });
  } else if (hat === "fixer") {
    // A flat cap.
    pen.blob([[-46, -116], [-38, -140], [-6, -150], [30, -142], [45, -122], [40, -112], [0, -108], [-40, -110]], { w: 2.8 });
    pen.hatch([[-44, -118], [-36, -138], [-4, -148], [28, -140], [42, -122]], { turn: 0.5, gap: 6, w: 1.4 });
    pen.blob([[s * 24, -118], [s * 50, -118], [s * 68, -108], [s * 40, -106], [s * 20, -108]], { w: 2.6 });
  } else if (hat === "critic") {
    // A judge's flat board and a pencil behind it.
    pen.stroke([[-34, -104], [28, -152]], { w: 4.4 });
    pen.shape([[-56, -124], [4, -138], [56, -124], [-2, -110]], { w: 2.7 });
    pen.hatch([[-54, -123], [4, -136], [54, -124], [-2, -111]], { turn: 0.24, gap: 5, w: 1.4 });
    pen.curve([[0, -124], [34, -118], [47, -112], [48, -96 + wag * 0.6]], { w: 2 });
    pen.stroke([[48, -96 + wag * 0.6], [49, -84 + wag * 0.6]], { w: 5 });
  } else {
    // A spring with a bead on it.
    pen.curve([[0, -122], [6, -128], [-6, -134], [6, -140], [-5, -146], [wag, -154]], { w: 2 });
    pen.blob(arc(wag, -160, 6, 6, 0, 2 * PI, 0, 8), { w: 2.4 });
  }
  pen.pop();
  pose.held?.(pen, hands);
  arm(near);
  pose.over?.(pen, hands);
}

/* ---------- people ---------- */

/** Shared by Zach and Rosa. Hands are offsets from the feet, h up. */
function person(pen, pose, look) {
  const { dir = 0, phase = 0, moving = 0, stride = 96, tilt = 0, t = 0, nod = 0 } = pose;
  const s = dir < 0 ? -1 : 1;
  const bob = moving * 6 * abs(sin(phase * PI)) + (1 - moving) * 1.6 * sin(t * 1.7 + look.seed);
  const hip = look.hip + bob;
  const chest = look.chest + bob;
  const lean = tilt + moving * 0.05 * s;
  const at = (x, h) => [x + (h - hip) * sin(lean), -(hip + (h - hip) * cos(lean))];
  const swing = moving * 34 * sin(phase * PI);
  const hands = held(pose, [[-45 + swing * s, hip - 1 + abs(swing) * 0.25], [45 - swing * s, hip - 1 + abs(swing) * 0.25]]);
  const arm = (i) => {
    const a = at((i ? 1 : -1) * look.shoulder, chest - 10);
    const b = [hands[i][0], -hands[i][1]];
    const elbow = crook(a, b, look.arm, i);
    const cuff = [lerp(elbow[0], b[0], 0.72), lerp(elbow[1], b[1], 0.72)];
    limb(pen, [cuff, b], [13, 11], { w: 2.3 });
    limb(pen, [a, elbow, cuff], [27, 25, 20], { w: 2.9, shade: look.sleeve });
    pen.push(b[0], b[1], Math.atan2(b[1] - elbow[1], b[0] - elbow[0]));
    pen.blob([[-6, -8], [6, -10], [15, -6], [17, 3], [9, 9], [-5, 8]], { w: 2.4 });
    pen.stroke([[5, -9], [11, -15], [15, -12]], { w: 2.1 });
    pen.pop();
  };
  [0, 1].forEach((i) => {
    const [fx, fy, turn] = foot(phase, i, stride, (i ? 1 : -1) * 20, moving, 26);
    const from = at((i ? 1 : -1) * 15, hip);
    const to = [fx, -fy - 15];
    const knee = bend(from, to, look.leg, look.leg, -s);
    limb(pen, [from, knee, to], [34, 29, 25], { w: 2.8, shade: look.trousers });
    pen.push(to[0], to[1], turn * s, s, 1);
    pen.blob([[-13, 14], [-14, -2], [-9, -9], [9, -9], [16, -1], [27, 5], [29, 14]], { w: 2.9 });
    pen.stroke([[-14, 10], [28, 11]], { w: 1.6 });
    pen.pop();
  });
  const far = s > 0 ? 1 : 0;
  arm(far);
  pose.behind?.(pen, hands);
  look.torso(pen, { at, hip, chest, dir, s });
  // The head.
  const [hx, hy] = at(dir * 5, chest + 42);
  pen.push(hx, hy, lean + nod * 0.12 * s);
  look.head(pen, { dir, s, pose, t });
  pen.pop();
  pose.held?.(pen, hands);
  arm(1 - far);
  pose.over?.(pen, hands);
}

function face(pen, { dir, pose }, brow = 1) {
  const { look = [0, 0], blink = 0, mood = 0.3, talk = 0 } = pose;
  const fx = dir * 13 + look[0] * 4;
  const fy = look[1] * 4;
  for (const e of [-1, 1]) {
    const ex = fx + e * 12 * (1 - 0.25 * abs(dir));
    if (blink > 0.6) pen.stroke([[ex - 5, fy - 3], [ex + 5, fy - 2]], { w: 2.4 });
    else pen.dot(ex, fy - 4, 3, 4.3 * (1 - blink));
    pen.stroke([[ex - 7, fy - 16 - (mood < 0 ? e * -3 : 1) * brow], [ex + 6, fy - 16 - (mood < 0 ? e * 3 : 0) * brow]], { w: 2.6 });
  }
  const n = dir < 0 ? -1 : 1;
  pen.curve([[fx + n * 2, fy - 2], [fx + n * 11, fy + 6], [fx + n * 5, fy + 10], [fx, fy + 8]], { w: 2.3 });
  if (talk > 0.1) pen.blob([[fx - 8, fy + 17], [fx, fy + 15.5], [fx + 8, fy + 17], [fx, fy + 18 + talk * 9]], { w: 2.2 });
  else pen.curve([[fx - 10, fy + 18 - mood * 2], [fx, fy + 18 + mood * 5], [fx + 10, fy + 17 - mood * 2]], { w: 2.4 });
}

const ZACH = {
  seed: 0,
  hip: 132,
  chest: 246,
  shoulder: 35,
  arm: 53,
  leg: 62,
  sleeve: 0,
  trousers: 0.55,
  torso(pen, { at, hip, chest, dir }) {
    const body = [[-40, chest - 6], [-20, chest + 6], [20, chest + 6], [40, chest - 6], [40, chest - 60], [36, hip - 8], [0, hip - 13], [-36, hip - 8], [-41, chest - 60]].map(([x, h]) => at(x, h));
    pen.blob(body, { w: 3.1 });
    // A knitted jumper: ribs at the hem, a few rows of stitches, a work apron's bib would be too tidy.
    for (let x = -30; x <= 30; x += 7) pen.stroke([at(x, hip + 6), at(x, hip - 8)], { w: 1.4 });
    pen.stroke([at(-36, hip + 7), at(0, hip + 3), at(36, hip + 7)], { w: 1.7 });
    for (let r = 0; r < 4; r++) for (let x = -26 + (r % 2) * 6; x <= 28; x += 12) pen.stroke([at(x + dir * 5 - 3, chest - 25 - r * 17), at(x + dir * 5, chest - 30 - r * 17), at(x + dir * 5 + 3, chest - 25 - r * 17)], { w: 1.3, calm: 0.4 });
    pen.hatch([[-39, chest - 20], [-22, chest - 14], [-24, hip + 8], [-37, hip + 8]].map(([x, h]) => at(x, h)), { gap: 8, w: 1.4 });
    pen.blob([[-17, chest + 4], [0, chest + 13], [17, chest + 4], [14, chest - 4], [0, chest - 9], [-14, chest - 4]].map(([x, h]) => at(x, h)), { w: 2.2 });
  },
  head(pen, state) {
    const { dir, s } = state;
    pen.blob([[-31, -8], [-30, 14], [-18, 31], [0, 36], [18, 31], [30, 14], [31, -8], [20, -28], [-20, -28]], { w: 3 });
    pen.blob([[-s * 29 - dir * 6, -4], [-s * 38 - dir * 6, -4], [-s * 38 - dir * 6, 9], [-s * 29 - dir * 6, 12]], { w: 2.2 });
    face(pen, state);
    // Three days of not shaving.
    for (let i = 0; i < 11; i++) pen.stroke([[-18 + i * 3.7 + dir * 7, 27 + 3 * cos(i * 2.1)], [-17.5 + i * 3.7 + dir * 7, 29.5 + 3 * cos(i * 2.1)]], { w: 1.3, calm: 0.2 });
    // The red hat.
    const hat = smooth([[-36, -16], [-35, -34], [-24, -56], [0, -65], [24, -56], [35, -34], [36, -16], [0, -21]], true);
    pen.solid(hat);
    pen.wash(hat, WASH_RED, 0.95);
    pen.stroke(hat, { w: 3 });
    const cuff = [[-38, -14], [-37, -29], [0, -35], [37, -29], [38, -14], [0, -20]];
    pen.solid(cuff);
    pen.wash(cuff, WASH_RED, 0.8);
    pen.stroke([...cuff, cuff[0]], { w: 2.6 });
    for (let x = -30; x <= 30; x += 8.5) pen.stroke([[x, -31 + abs(x) * 0.09], [x * 1.02, -18 + abs(x) * 0.08]], { w: 1.5 });
    const bobble = arc(-dir * 4, -70, 12, 11, 0, 2 * PI, 0, 9).map(([x, y], i) => [x + (i % 2 ? 2 : -1), y + (i % 3 ? 1 : -2)]);
    pen.solid(bobble);
    pen.wash(bobble, WASH_RED, 0.95);
    pen.stroke([...bobble, bobble[0]], { w: 2.5 });
  },
};
export const zach = (pen, pose) => person(pen, pose, ZACH);

const ROSA = {
  seed: 2,
  hip: 120,
  chest: 226,
  shoulder: 31,
  arm: 49,
  leg: 56,
  sleeve: 0.35,
  trousers: 0,
  torso(pen, { at, hip, chest, dir }) {
    const body = [[-34, chest - 6], [-16, chest + 6], [16, chest + 6], [34, chest - 6], [31, chest - 52], [44, hip - 44], [0, hip - 52], [-44, hip - 44], [-31, chest - 52]].map(([x, h]) => at(x, h));
    pen.blob(body, { w: 3 });
    pen.wash(body, WASH_SHADE, 0.35);
    const apron = [[-18, chest - 22], [18, chest - 22], [24, hip + 24], [33, hip - 40], [0, hip - 46], [-33, hip - 40], [-24, hip + 24]].map(([x, h]) => at(x + dir * 5, h));
    pen.solid(apron);
    pen.stroke([...apron, apron[0]], { w: 2.6 });
    pen.stroke([at(-16 + dir * 5, chest - 22), at(-14, chest + 3)], { w: 2.2 });
    pen.stroke([at(16 + dir * 5, chest - 22), at(14, chest + 3)], { w: 2.2 });
    pen.stroke([at(-25 + dir * 5, hip + 24), at(0 + dir * 5, hip + 20), at(25 + dir * 5, hip + 24)], { w: 2.4 });
    pen.poly([[-13, hip + 6], [14, hip + 6], [13, hip - 18], [-12, hip - 18]].map(([x, h]) => at(x + dir * 5, h)), { w: 2 });
    pen.stroke([at(4 + dir * 5, hip + 6), at(9 + dir * 5, hip + 20)], { w: 3 });
  },
  head(pen, state) {
    const { dir, s } = state;
    // Hair, up in a bun with a pencil through it.
    pen.blob([[-dir * 14 - 15, -44], [-dir * 14 - 4, -57], [-dir * 14 + 12, -53], [-dir * 14 + 16, -40], [-dir * 14, -32]], { w: 2.8 });
    pen.hatch(arc(-dir * 14, -44, 14, 11), { turn: 0.5, gap: 4.5, w: 1.9 });
    pen.stroke([[-dir * 14 - 25, -53], [-dir * 14 + 24, -38]], { w: 3.2 });
    pen.blob([[-30, -8], [-28, 13], [-16, 29], [0, 34], [16, 29], [28, 13], [30, -8], [18, -28], [-18, -28]], { w: 2.8 });
    const hair = [[-33, 12], [-35, -12], [-24, -35], [0, -42], [24, -35], [35, -12], [33, 12], [27 + dir * 3, -6], [14 + dir * 8, -21], [-10 + dir * 8, -19], [-27 + dir * 3, -6]];
    pen.solid(smooth(hair, true));
    pen.stroke(smooth(hair, true), { w: 2.6 });
    pen.hatch(smooth(hair, true), { turn: -0.5 + dir * 0.3, gap: 4, w: 1.9 });
    pen.blob([[-s * 30 - dir * 4, 4], [-s * 37 - dir * 4, 5], [-s * 36 - dir * 4, 14], [-s * 29 - dir * 4, 15]], { w: 2 });
    face(pen, state);
    for (const e of [-1, 1]) pen.stroke([[e * 17 + dir * 8, 9], [e * 20 + dir * 8, 12]], { w: 1.2 });
  },
};
export const rosa = (pen, pose) => person(pen, pose, ROSA);

/* ---------- the check that comes round: a small tin dog ---------- */

/** pose: { dir ±1 (squeezed while it turns), phase, moving, nose: -1 down .. 1 up, bark 0..1, sit 0..1, t } */
export function dog(pen, pose) {
  const { dir = 1, phase = 0, moving = 0, nose = 0, bark = 0, sit = 0, t = 0, stride = 46 } = pose;
  const s = dir < 0 ? -1 : 1;
  const sq = s * max(0.35, abs(dir));
  const bob = moving * 5 * abs(sin(phase * PI)) + bark * 6;
  const X = (x) => x * sq;
  const leg = (x, side, near) => {
    const [fx, fy] = foot(phase, side, stride, 0, moving, 14);
    const top = [X(x), -34 - bob];
    const to = [X(x) + fx, -fy - 4];
    limb(pen, [top, bend(top, to, 18, 17, s), to], [10, 8, 8], { w: near ? 2.5 : 2 });
    pen.blob([[to[0] - 6, 1], [to[0] - 5, -6], [to[0] + s * 5, -7], [to[0] + s * 10, 0]], { w: 2.4 });
  };
  leg(-30 + sit * 12, 1, false);
  leg(32, 0, false);
  // Tail: a spring with a flag of tin.
  const wag = sin(t * (8 + 8 * bark)) * (6 + 5 * (1 - moving));
  pen.curve([[X(-42), -52 - bob], [X(-50), -58 - bob], [X(-46), -64 - bob], [X(-56), -69 - bob], [X(-51), -75 - bob], [X(-60) + wag, -86 - bob]], { w: 2.3 });
  pen.blob(arc(X(-60) + wag, -91 - bob, 5, 5, 0, 2 * PI, 0, 8), { w: 2.2 });
  // Body: a tin on its side.
  pen.push(0, -bob - 44, -sit * 0.32 * s);
  const body = [[-44, 14], [-47, -2], [-42, -18], [0, -20], [38, -18], [44, -2], [39, 15], [0, 17]].map(([x, y]) => [X(x), y]);
  pen.solid(smooth(body, true));
  pen.wash(smooth([[-44, 14], [-46, 2], [0, 5], [42, 3], [39, 15], [0, 17]].map(([x, y]) => [X(x), y]), true), WASH_SHADE, 0.45);
  pen.stroke(smooth(body, true), { w: 3 });
  pen.arc(X(-35), -1, abs(X(6)), 17, -PI / 2, PI / 2, { w: 1.6 });
  pen.arc(X(25), -1, abs(X(6)), 17, -PI / 2, PI / 2, { w: 1.6 });
  pen.hatch([[-30, 4], [20, 4], [20, 14], [-30, 14]].map(([x, y]) => [X(x), y]), { turn: 1.1, gap: 6, w: 1.2 });
  pen.pop();
  leg(-34 + sit * 12, 0, true);
  leg(28, 1, true);
  // Head: a smaller tin, one round eye.
  pen.push(X(50), -72 - bob - sit * 8 - nose * 5, -nose * 0.3 * s);
  pen.stroke([[X(-12), 22], [X(2), 12]], { w: 6 });
  const head = [[-20, 14], [-23, -4], [-16, -20], [4, -22], [16, -14], [18, -4], [36, -1], [39, 8], [32, 14], [4, 17]].map(([x, y]) => [X(x), y]);
  pen.solid(smooth(head, true));
  pen.stroke(smooth(head, true), { w: 2.9 });
  if (bark > 0.05) pen.blob([[6, 13], [32, 13], [36, 16 + bark * 10], [18, 20 + bark * 12]].map(([x, y]) => [X(x), y]), { w: 2.5 });
  else pen.stroke([[X(14), 10], [X(34), 8]], { w: 1.8 });
  pen.blob([[33, -3], [42, -3], [43, 5], [35, 6]].map(([x, y]) => [X(x), y]), { w: 2 });
  pen.dot(X(38), 1, 4, 3.4);
  pen.stroke(arc(X(3), -6, 6.5, 7, 0, 2 * PI, 0, 10), { w: 2.4 });
  pen.dot(X(4), -6, 3.2);
  // Ears: two flaps.
  pen.blob([[-14, -18], [-22, -34], [-6, -36], [0, -21]].map(([x, y]) => [X(x), y - bark * 3]), { w: 2.5 });
  pen.hatch([[-14, -20], [-20, -32], [-8, -34], [-3, -22]].map(([x, y]) => [X(x), y - bark * 3]), { turn: 0.4, gap: 4, w: 1.4 });
  pen.pop();
}

/* ---------- what they carry ---------- */

export function spyglass(pen, turn = 0) {
  pen.push(0, 0, turn);
  for (const [x, l, r] of [[34, 30, 8], [10, 28, 10.5], [-26, 38, 13.5]]) {
    pen.shape(box2(x, -r, l, r * 2), { w: 2.6, over: 1 });
    pen.hatch(box2(x + 2, r * 0.1, l - 4, r * 0.85), { turn: PI / 2, gap: 4, w: 1.2 });
  }
  pen.solid(arc(-27, 0, 5, 14));
  pen.stroke(arc(-27, 0, 5, 14), { w: 2.4 });
  pen.pop();
}

/** Scales, standing on y = 0. tip: -1 left pan down .. 1 right pan down. load(pen, side) draws on a pan. */
export function scales(pen, tip = 0, load) {
  pen.blob([[-30, 0], [-26, -9], [-8, -13], [8, -13], [26, -9], [30, 0]], { w: 2.8 });
  pen.shape([[-4, -12], [4, -12], [3, -84], [-3, -84]], { w: 2.4, over: 1 });
  const a = tip * 0.3;
  const ends = [-1, 1].map((e) => [e * 46 * cos(a), -84 + e * 46 * sin(a)]);
  pen.stroke([ends[0], [0, -87], ends[1]], { w: 4 });
  pen.blob(arc(0, -88, 5.5, 5.5, 0, 2 * PI, 0, 8), { w: 2.4 });
  ends.forEach(([x, y], i) => {
    pen.stroke([[x, y], [x - 19, y + 40]], { w: 1.5 });
    pen.stroke([[x, y], [x + 19, y + 40]], { w: 1.5 });
    if (load) {
      pen.push(x, y + 41);
      load(pen, i);
      pen.pop();
    }
    const pan = smooth([[x - 23, y + 40], [x - 14, y + 50], [x, y + 53], [x + 14, y + 50], [x + 23, y + 40]]);
    pen.solid(pan);
    pen.stroke([...pan, pan[0]], { w: 2.6 });
  });
}

export function lantern(pen, light = 0, swing = 0) {
  pen.push(0, 0, swing);
  pen.arc(0, 11, 11, 13, PI, 2 * PI, { w: 2.2 });
  pen.shape([[-12, 12], [12, 12], [8, 4], [-8, 4]], { w: 2.3, over: 1 });
  const glass = [[-14, 16], [14, 16], [17, 44], [-17, 44]];
  pen.solid(glass);
  if (light) pen.wash(glass, WASH_LIGHT, light);
  pen.poly(glass, { w: 2.5, over: 1 });
  pen.stroke([[0, 40], [-4, 32], [0, 23], [4, 32], [0, 40]], { w: 2 });
  pen.shape([[-20, 44], [20, 44], [17, 53], [-17, 53]], { w: 2.6, over: 1 });
  pen.pop();
}

/** A sheet of writing, centred. mark: a red tick 0..1. */
export function page(pen, { w = 34, h = 44, turn = 0, mark = null, lines = 5, links = false, thin = false } = {}) {
  pen.push(0, 0, turn);
  pen.shape(box2(-w / 2, -h / 2, w, h), { w: thin ? 1.6 : 2.4, over: 1.5 });
  for (let i = 0; i < lines; i++) {
    const y = -h / 2 + ((i + 1) * h) / (lines + 1);
    const end = w * (0.36 - 0.16 * hash(i + lines + w));
    pen.stroke([[-w * 0.36, y], [end, y + 0.5]], { w: 1.5, calm: 0.7 });
    if (links && i % 2) pen.stroke([[-w * 0.36, y + 3.4], [end, y + 3.9]], { w: 1 });
  }
  mark?.(pen);
  pen.pop();
}
/** The way a brush goes for a tick, and for the two strokes of a cross. */
export const tickWay = (x, y, size) => [[-0.42, 0.02], [-0.14, 0.34], [0.5, -0.46]].map(([a, b]) => [x + a * size, y + b * size]);
export const crossWays = (x, y, size) => [-1, 1].map((d) => [[x + (d * size) / 2, y - size / 2], [x - (d * size) / 2, y + size / 2]]);
/** A tick that draws itself. What Zach paints comes from his brush instead: see paintAt in beats.js. */
export function tick(pen, x, y, size, k, c = RED, w = size * 0.2) {
  if (k <= 0) return;
  const p = tickWay(x, y, size);
  const [a, b] = [part(k, 0, 0.35), part(k, 0.35, 0.65)];
  pen.stroke([p[0], [lerp(p[0][0], p[1][0], a), lerp(p[0][1], p[1][1], a)], ...(b > 0 ? [[lerp(p[1][0], p[2][0], b), lerp(p[1][1], p[2][1], b)]] : [])], { w, c, calm: 0.6, taper: 0.6 });
}
export function cross(pen, x, y, size, k, c = RED, w = size * 0.18) {
  const h = size / 2;
  const [a, b] = [part(k, 0, 0.45), part(k, 0.5, 0.5)];
  if (a > 0) pen.stroke([[x - h, y - h], [x - h + size * a, y - h + size * a]], { w, c, calm: 0.7 });
  if (b > 0) pen.stroke([[x + h, y - h], [x + h - size * b, y - h + size * b]], { w, c, calm: 0.7 });
}

/** The pot of red. Stands on y = 0. */
export function pot(pen, size = 1) {
  pen.push(0, 0, 0, size);
  pen.arc(0, -30, 20, 26, PI, 2 * PI, { w: 1.8 });
  const body = [[-20, -31], [-17, -3], [0, 2], [17, -3], [20, -31]];
  pen.solid([...body, ...arc(0, -31, 20, 6, 0, -PI)]);
  pen.stroke(body, { w: 2.8 });
  pen.hatch([[-19, -26], [-8, -24], [-8, -1], [-16, -3]], { gap: 5, w: 1.2 });
  const top = arc(0, -31, 20, 6);
  pen.wash(arc(0, -31, 18, 5), WASH_RED, 1);
  pen.stroke(top, { w: 2.5 });
  pen.curve([[9, -27], [11, -19], [10, -12], [13, -20], [14, -28]], { w: 3.4, c: RED });
  pen.pop();
}
/** Zach's brush, the hand at (0, 0), the bristles at the far end of `turn`. */
export function brush(pen, turn = 0, wet = 1) {
  pen.push(0, 0, turn);
  pen.shape([[-26, -2.5], [24, -4], [24, 4], [-26, 2.5]], { w: 2.1, over: 0.5 });
  pen.shape(box2(24, -5.5, 11, 11), { w: 2.1, over: 0.5 });
  const hair = smooth([[35, -6], [48, -7], [60, 0], [48, 7], [35, 6]], true);
  pen.solid(hair);
  if (wet) pen.wash(hair, WASH_RED, 1);
  pen.stroke(hair, { w: 2 });
  pen.pop();
}

/** A shoe with its tag on a string, sole on y = 0. */
export function shoe(pen, s = 1, { tag = 1, boot = false } = {}) {
  pen.push(0, 0, 0, s, abs(s));
  const p = boot ? [[-20, -2], [-21, -44], [2, -45], [4, -24], [20, -17], [30, -8], [29, -1]] : [[-24, -2], [-25, -22], [-8, -24], [4, -15], [22, -12], [30, -6], [29, -1]];
  pen.shape(p, { round: true, w: 2.5 });
  pen.stroke([[-24, 0], [30, 0.5]], { w: 3.6 });
  pen.stroke(boot ? [[2, -24], [-2, -14]] : [[-6, -23], [-12, -12], [-8, -4]], { w: 1.5 });
  for (let i = 0; i < 3; i++) pen.stroke([[4 + i * 5, -24 + i * 4 + (boot ? 0 : 8)], [9 + i * 5, -18 + i * 3.4 + (boot ? 0 : 4)]], { w: 1.5 });
  pen.pop();
  if (tag) {
    pen.push(-s * 14, boot ? -36 : -20);
    pen.stroke([[0, 0], [-s * 6, 9]], { w: 1.3 });
    tagShape(pen, -s * 9, 20, 0.62, 0.15 * s, 2);
    pen.pop();
  }
}
/** A swing tag with its hole at the top. rows: lines of writing; blank leaves a dotted empty box. */
export function tagShape(pen, x, y, size, turn = 0, rows = 2, blank = false) {
  pen.push(x, y, turn, size);
  pen.shape([[-15, -10], [-7, -19], [7, -19], [15, -10], [15, 22], [-15, 22]], { w: 2.4, over: 0.8 });
  pen.stroke(arc(0, -12, 2.6, 2.6, 0, 2 * PI, 0, 7), { w: 1.6, calm: 0.3 });
  for (let i = 0; i < rows; i++) pen.stroke([[-9, -1 + i * 8], [8 - 4 * (i % 2), -1 + i * 8]], { w: 1.7 });
  if (blank) for (const [a, b] of [[[-10, 8], [10, 8]], [[10, 8], [10, 18]], [[10, 18], [-10, 18]], [[-10, 18], [-10, 8]]]) for (const f of [0.1, 0.55]) pen.stroke([[lerp(a[0], b[0], f), lerp(a[1], b[1], f)], [lerp(a[0], b[0], f + 0.3), lerp(a[1], b[1], f + 0.3)]], { w: 1.6 });
  pen.pop();
}

/** Two releases, the new one crossed out, and an arrow back to the one before it. */
export function rollback(pen, x, y) {
  pen.push(x, y, -0.02, 1.25);
  for (const [cx, word] of [[-74, "last"], [74, "new"]]) {
    pen.shape(box2(cx - 46, -32, 92, 72), { w: 3, over: 1.5 });
    pen.stroke([[cx - 46, -14], [cx + 46, -14]], { w: 2 });
    letter(pen, word, cx, 70, 25, { w: 2.8 });
  }
  tick(pen, -76, 16, 40, 1, 0, 5);
  cross(pen, 74, 13, 40, 1, 0, 5);
  pen.curve([[70, -46], [40, -84], [-30, -86], [-68, -48]], { w: 3.4 });
  pen.stroke([[-66, -72], [-69, -46], [-44, -55]], { w: 3.4 });
  pen.pop();
}

/** A tag drawn large on the empty paper, as a note to what the agent finds: it says when a pair is ready, or doesn't. */
export function bigTag(pen, x, y) {
  pen.push(x, y, 0.05);
  pen.shape([[-62, -46], [-34, -82], [34, -82], [62, -46], [62, 82], [-62, 82]], { w: 3, over: 1.5 });
  pen.stroke(arc(0, -58, 8, 8, 0, 2 * PI, 0, 9), { w: 2.4, calm: 0.4 });
  pen.curve([[0, -62], [8, -96], [30, -112]], { w: 2 });
  letter(pen, "ready on", 0, 0, 22, { w: 2.8 });
  const [w, h, y0] = [42, 44, 20];
  const edge = (a, b, n) => {
    for (let i = 0; i < n; i++) pen.stroke([[lerp(a[0], b[0], (i + 0.15) / n), lerp(a[1], b[1], (i + 0.15) / n)], [lerp(a[0], b[0], (i + 0.75) / n), lerp(a[1], b[1], (i + 0.75) / n)]], { w: 2.4 });
  };
  edge([-w, y0], [w, y0], 6);
  edge([w, y0], [w, y0 + h], 3);
  edge([w, y0 + h], [-w, y0 + h], 6);
  edge([-w, y0 + h], [-w, y0], 3);
  letter(pen, "?", 0, 57, 36, { w: 4 });
  pen.pop();
}

/** A folded paper dart with a red seal, nose along +x. */
export function dart(pen, seal = 1) {
  pen.shape([[-24, -9], [30, 0], [-20, 4]], { w: 2.3, over: 0.5 });
  pen.shape([[-20, 4], [30, 0], [-15, 14]], { w: 2.1, over: 0.5 });
  if (seal) pen.stroke(arc(-9, 0, 2.6, 2.6, 0, 2 * PI, 0, 7), { w: 6, c: RED, calm: 0.4 });
}

/** The web page on its easel; stands on y = 0, 100 wide. */
export function easel(pen, k = 1) {
  pen.stroke([[-30, -90], [-42, 0]], { w: 3.2 });
  pen.stroke([[30, -90], [42, 0]], { w: 3.2 });
  pen.shape(box2(-48, -168, 96, 116), { w: 3 });
  pen.stroke([[-48, -150], [48, -150]], { w: 2 });
  for (let i = 0; i < 3; i++) pen.stroke(arc(-39 + i * 9, -159, 2.4, 2.4, 0, 2 * PI, 0, 7), { w: 1.7, calm: 0.3 });
  pen.push(-20, -112);
  shoe(pen, 0.8, { tag: 1 });
  pen.pop();
  for (let i = 0; i < 3; i++) pen.stroke([[10, -136 + i * 11], [38 - i * 6, -136 + i * 11]], { w: 1.8 });
  for (let i = 0; i < 2; i++) pen.stroke([[-38, -92 + i * 9], [36 - i * 14, -92 + i * 9]], { w: 1.8 });
  pen.shape(box2(-22, -73, 44, 14), { w: 2.2, over: 1 });
  pen.stroke([[-12, -66], [12, -66]], { w: 2 });
  if (k < 0) pen.pop();
}

/**
 * The app as a little stall on wheels; the front is 130 wide, `lift` is how high its floor is. what: { lock, drawer,
 * till, awning, sign, lamp (0 no lamp, else how drawn), light 0..1, shut 0..1 (the shutter is down), crooked, face }
 */
export const STALL = { wide: 130, deep: 80, high: 205 };
export function stall(pen, what = {}) {
  const { lock = 1, drawer = 1, till = 1, light = 0, shut = 0, broken = 0, tagK = 0, tagBlank = false } = what;
  const [dx, dy] = [36, -34]; // how the depth goes back on paper
  const [W, H] = [65, 205];
  const side = [[W, 0], [W + dx, dy], [W + dx, dy - H], [W, -H]];
  pen.shape(side, { w: 2.8 });
  pen.wash(side, WASH_SHADE, 0.5);
  for (let i = 1; i < 4; i++) pen.stroke([[W + (dx * i) / 4, (dy * i) / 4], [W + (dx * i) / 4, (dy * i) / 4 - H]], { w: 1.5 });
  pen.shape([[-W, -H], [W, -H], [W + dx, -H + dy], [-W + dx, -H + dy]], { w: 2.6 });
  pen.shape(box2(-W, -H, 2 * W, H), { w: 3.2 });
  // The opening with its counter, lit from inside.
  const open = box2(-W + 12, -H + 42, 2 * W - 24, 66);
  if (light) pen.wash(open, WASH_LIGHT, light);
  pen.poly(open, { w: 2.4, over: 1 });
  if (light < 0.5 && shut < 0.5) pen.hatch(open, { turn: -0.7, gap: 8, w: 1.3 });
  if (till > 0) {
    // The till: payments, in test mode.
    pen.push(-22, -H + 107, 0, min(1, till));
    pen.shape([[-20, 0], [-18, -20], [16, -20], [20, 0]], { w: 2.3, over: 1 });
    pen.shape(box2(-13, -34, 24, 13), { w: 2.1, over: 1 });
    for (let i = 0; i < 6; i++) pen.stroke([[-11 + (i % 3) * 10, -14 + (i > 2 ? 7 : 0)], [-8 + (i % 3) * 10, -14 + (i > 2 ? 7 : 0)]], { w: 2.6, calm: 0.2 });
    pen.pop();
  }
  if (shut > 0) {
    const s = [[-W + 12, -H + 42], [W - 12, -H + 42], [W - 12, -H + 42 + 66 * shut], [-W + 12, -H + 42 + 66 * shut]];
    pen.shape(s, { w: 2.4, over: 1 });
    pen.wash(s, WASH_SHADE, 0.55);
    for (let y = 9; y < 66 * shut; y += 9) pen.stroke([[-W + 13, -H + 42 + y], [W - 13, -H + 42 + y]], { w: 1.7 });
  }
  pen.shape(box2(-W - 6, -H + 108, 2 * W + 12, 10), { w: 2.6, over: 1.5 });
  if (drawer > 0) {
    // Drawers: the database.
    for (let i = 0; i < 2; i++) {
      const y = -78 + i * 34;
      pen.shape(box2(-W + 10, y, 62, 28), { w: 2.1, over: 1 });
      pen.arc(-W + 41, y + 13, 7, 6, 0, PI, { w: 2.4 });
    }
  } else pen.hatch(box2(-W + 8, -80, 60, 66), { turn: PI / 2, gap: 16, w: 1.2 });
  pen.stroke([[12, -84], [12, -6]], { w: 1.8 });
  if (lock > 0) {
    // A padlock: sign-in.
    pen.push(37, -46 + broken * 9, broken * 0.7);
    pen.arc(broken * 6, -8 - broken * 6, 9, 13, PI - broken * 0.7, 2 * PI - broken * 0.7, { w: 3.2 });
    pen.shape(box2(-14, -8, 28, 23), { w: 2.6, over: 1 });
    pen.stroke([[0, 0], [0.5, 7]], { w: 4 });
    pen.pop();
  }
  if (tagK > 0) {
    pen.stroke([[31, -H + 48], [31, -H + 58]], { w: 1.6 });
    tagShape(pen, 31, -H + 78, 0.98, 0.06 * sin(tagK), tagBlank ? 1 : 3, tagBlank);
  }
}
/** What the agents add to the template: an awning, a sign and a lamp. */
export function stallTop(pen, { awning = 1, sign = 1, lamp = 1, light = 0, crooked = 0 } = {}) {
  const [dx, dy] = [36, -34];
  const [W, H] = [65, 205];
  if (awning > 0) {
    const y = -H + 34;
    const cloth = [[-W + 2, -H - 6], [W - 2, -H - 6], [W + 11, y], [-W - 11, y]];
    pen.shape(cloth, { w: 2.8, over: 1 });
    for (let i = 0; i < 6; i++) {
      const [a, b] = [i / 6, (i + 1) / 6];
      const x0 = lerp(-W - 11, W + 11, a);
      const x1 = lerp(-W - 11, W + 11, b);
      pen.curve([[x0, y], [(x0 + x1) / 2, y + 11], [x1, y]], { w: 2.3 });
      if (i % 2) pen.hatch([[lerp(-W + 2, W - 2, a), -H - 6], [lerp(-W + 2, W - 2, b), -H - 6], [x1, y + 2], [x0, y + 2]], { turn: PI / 2 + 0.08, gap: 4.6, w: 1.7, ragged: 0.03 });
    }
  }
  if (sign > 0) {
    pen.push(0, -H - 24, crooked * 0.2);
    pen.shape(box2(-58, -15, 116, 30), { w: 2.6 });
    letter(pen, "Rosa's tags", 0, 8, 17, { w: 2.2 });
    pen.pop();
  }
  if (lamp > 0) {
    pen.push(W + dx * 0.45, -H + dy * 0.45);
    pen.stroke([[0, 6], [0, -8]], { w: 3 });
    const bulb = arc(0, -17, 9, 10, 0, 2 * PI, 0, 10);
    pen.solid(bulb);
    if (light) pen.wash(bulb, WASH_LIGHT, light * 1);
    pen.stroke(bulb, { w: 2.4 });
    if (light > 0.3) for (let i = 0; i < 7; i++) {
      const a = -PI * 1.08 + (i * PI * 1.16) / 6;
      pen.stroke([[cos(a) * 15, -17 + sin(a) * 15], [cos(a) * (15 + 9 * light), -17 + sin(a) * (15 + 9 * light)]], { w: 2 });
    }
    pen.pop();
  }
}
export function cart(pen, roll = 0) {
  const [dx, dy] = [36, -34];
  for (const [ox, oy] of [[dx, dy], [0, 0]]) {
    if (!ox) {
      pen.shape([[-74, -32], [74, -32], [74 + dx, -32 + dy], [-74 + dx, -32 + dy]], { w: 2.6 });
      pen.shape(box2(-74, -34, 148, 13), { w: 2.9 });
    }
    for (const x of [-46, 46]) {
      pen.push(x + ox, -17 + oy, roll / 17);
      pen.solid(arc(0, 0, 17, 17));
      pen.stroke(arc(0, 0, 17, 17), { w: 3 });
      for (let i = 0; i < 3; i++) pen.stroke([[cos((i * PI) / 3) * 15, sin((i * PI) / 3) * 15], [-cos((i * PI) / 3) * 15, -sin((i * PI) / 3) * 15]], { w: 1.7 });
      pen.stroke(arc(0, 0, 3.4, 3.4, 0, 2 * PI, 0, 7), { w: 2.4 });
      pen.pop();
    }
  }
}
export { mirror, PENCIL, noise, clamp };

/** A small bird, sitting on (x, y) or, with flap -1..1, flying there. */
export function bird(pen, x, y, { flap = null, dir = 1, t = 0 } = {}) {
  pen.push(x, y, 0, dir, 1);
  const nod = flap === null ? 1.5 * sin(t * 3.1) : 0;
  if (flap === null) for (const f of [-3, 3]) pen.stroke([[f, -6], [f + 1, 0]], { w: 1.8 });
  pen.blob([[-20, -10], [-9, -16], [3, -22], [11, -30 + nod], [19, -28 + nod], [20, -20 + nod], [13, -10], [2, -5], [-9, -7]], { w: 2.3 });
  pen.stroke([[20, -25 + nod], [27, -23 + nod], [20, -21 + nod]], { w: 2 });
  pen.dot(15, -25 + nod, 1.7);
  if (flap === null) pen.curve([[-14, -12], [-5, -8], [5, -14]], { w: 1.8 });
  else pen.shape([[-8, -14], [-14, -16 - 24 * flap], [-4, -18 - 20 * flap], [5, -17]], { w: 2 });
  pen.pop();
}

/** What Zach allows a sender: three lines on a card, held by its right edge, and his tick at each. The card is wide
 *  enough on the left for the whole of each tick; overlap.mjs measures that. */
export const limitTick = (i) => tickWay(-72, -67 + i * 27, 20);
export function limits(pen, x, y) {
  pen.shape(box2(x - 51, y - 57, 90, 86), { w: 2.6, over: 1.5 });
  ["who", "how many", "words"].forEach((word, i) => {
    letter(pen, word, x - 19, y - 35 + i * 27, 10.8, { align: 0, w: 1.9 });
    pen.shape(box2(x - 35, y - 45 + i * 27, 13, 13), { w: 1.6, over: 0.5 });
  });
}
/** A letter that asks for money back. */
export function refund(pen, x, y) {
  pen.shape(box2(x - 27, y - 29, 54, 58), { w: 2.5, over: 1.5 });
  letter(pen, "refund?", x, y - 8, 13, { w: 1.9 });
  letter(pen, "$", x, y + 21, 24, { w: 2.8 });
}
/** What Zach gets to read afterwards: what broke, and that it is mended. */
export function report(pen, x, y) {
  pen.shape(box2(x - 25, y - 30, 50, 60), { w: 2.5, over: 1.5 });
  letter(pen, "report", x, y - 13, 13, { w: 1.9 });
  for (let i = 0; i < 2; i++) pen.stroke([[x - 17, y - 3 + i * 9], [x + 17 - i * 9, y - 3 + i * 9]], { w: 1.8, c: PENCIL });
  tick(pen, x, y + 19, 17, 1, INK, 3.2);
}
/** The clock's hammer, and the noise it makes. */
export function ringing(pen, x, y, k) {
  const d = sin(k * 90) * 6;
  pen.stroke([[x + d * 0.4, y - 25], [x + d, y - 35]], { w: 2.6 });
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    const a = -PI / 2 + s * (0.95 + i * 0.36);
    const r = 38 + 3 * sin(k * 60 + i);
    pen.stroke([[x + r * cos(a), y + r * sin(a)], [x + (r + 13) * cos(a), y + (r + 13) * sin(a)]], { w: 3 });
  }
}

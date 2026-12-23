/** What stands still in the drawing, group by group, each with the moment it is drawn and how long that takes. */
import { shoe, tagShape } from "./cast.js";
import { arc, at, box2, hash, lerp, PENCIL, Pen, random, smooth, WASH_LIGHT, WASH_SHADE } from "./ink.js";
import { letter } from "./letters.js";
import { ARCHES, BENCH, CARD, CLOCK, COUNTER, CRATES, DOOR, DROPPED, EASEL, GATE, HOOK, MACHINE, SHED, SHOP, STOOLS, TABLE, TEMPLATE, TREES } from "./place.js";

const { PI, abs, cos, sin } = Math;
/** A flat piece facing us at depth z: corners from left, right, bottom, top. */
const front = (x0, x1, h0, h1, z) => [at(x0, h1, z), at(x1, h1, z), at(x1, h0, z), at(x0, h0, z)];
/** A piece facing sideways at x. */
const side = (x, z0, z1, h0, h1) => [at(x, h1, z0), at(x, h1, z1), at(x, h0, z1), at(x, h0, z0)];
const flat = (x0, x1, z0, z1, h) => [at(x0, h, z0), at(x1, h, z0), at(x1, h, z1), at(x0, h, z1)];

/** A box seen from the front, the right and above. */
function block(pen, x0, x1, h0, h1, z0, z1, o = {}) {
  pen.shape(side(x1, z0, z1, h0, h1), { w: 2.4, ...o });
  pen.wash(side(x1, z0, z1, h0, h1), WASH_SHADE, 0.45);
  pen.shape(flat(x0, x1, z0, z1, h1), { w: 2.4, ...o });
  pen.shape(front(x0, x1, h0, h1, z0), { w: 2.8, ...o });
}

/** The shade a thing throws on the ground beside it. */
function shadow(pen, x0, x1, z0, z1, lean = 26) {
  const p = [at(x0 + lean, 0, z0 - 8), at(x1 + lean, 0, z0 - 8), at(x1 + lean + 10, 0, z1), at(x0 + lean, 0, z1)];
  pen.wash(p, WASH_SHADE, 0.34);
  pen.hatch(p, { turn: 0, gap: 7, w: 1.1, ragged: 0.12 });
}
function table(pen, { left, right, near, far, high }) {
  shadow(pen, left, right, near, far);
  const leg = (x, z) => {
    pen.shape(front(x - 6, x + 6, 0, high - 8, z), { w: 2.2, over: 1 });
    pen.hatch(front(x - 6, x, 0, high - 8, z), { turn: 0.2, gap: 9, w: 1.1 });
  };
  leg(left + 14, far - 6);
  leg(right - 14, far - 6);
  pen.shape(side(right, near, far, high - 13, high), { w: 2.3, over: 1 });
  pen.shape(flat(left, right, near, far, high), { w: 2.7 });
  for (let i = 1; i < 3; i++) pen.stroke([at(left + 8, high, lerp(near, far, i / 3)), at(right - 12, high, lerp(near, far, i / 3))], { w: 1.2 });
  leg(left + 14, near + 4);
  leg(right - 14, near + 4);
  pen.shape(front(left, right, high - 13, high, near), { w: 2.8 });
}

/** Upright boards: lines with a gap in them, knots, nails. */
function boards(pen, x0, x1, h0, h1, z, r, { gap = 58, w = 1.7, c } = {}) {
  for (let x = x0 + gap * r(0.5, 0.9); x < x1 - 10; x += gap * r(0.8, 1.2)) {
    const top = typeof h1 === "function" ? h1(x) : h1;
    const cut = r(0.2, 0.8);
    pen.stroke([at(x, h0, z), at(x + r(-2, 2), lerp(h0, top, cut - 0.05), z)], { w, c });
    pen.stroke([at(x + r(-2, 2), lerp(h0, top, cut + 0.04), z), at(x, top, z)], { w, c });
    if (r() < 0.4) {
      const [kx, ky] = at(x - gap * 0.4, lerp(h0, top, r(0.2, 0.9)), z);
      pen.arc(kx, ky, 4, 7, 0, 5.6, { w: 1.2, c });
      pen.curve([[kx - 7, ky + 16], [kx - 9, ky], [kx - 2, ky - 15]], { w: 1.1, c });
    }
  }
}

function tree(pen, { x, z, high, seed, far }) {
  const r = random(seed);
  const c = far ? PENCIL : 0;
  const [bx, by] = at(x, 0, z);
  const branch = (x0, y0, turn, length, w, depth) => {
    const [x1, y1] = [x0 + Math.cos(turn) * length, y0 + sin(turn) * length];
    const mid = [(x0 + x1) / 2 + r(-8, 8), (y0 + y1) / 2 + r(-5, 5)];
    if (depth === 0) {
      pen.curve([[bx - 24, by], [bx - 13, by - 30], [bx - 11, by - length * 0.6], [x1 - 9, y1]], { w: 3, c });
      pen.curve([[bx + 25, by], [bx + 14, by - 26], [bx + 13, by - length * 0.6], [x1 + 9, y1]], { w: 3.2, c });
      pen.hatch([[bx - 12, by - 8], [bx + 1, by - 8], [x1, y1], [x1 - 9, y1]], { turn: -0.5, gap: 9, w: 1.3, c });
      pen.curve([[bx - 24, by], [bx - 40, by + 5], [bx - 48, by + 3]], { w: 2, c });
      pen.curve([[bx + 25, by], [bx + 38, by + 6], [bx + 52, by + 4]], { w: 2, c });
    } else pen.curve([[x0, y0], mid, [x1, y1]], { w, c });
    if (depth < 3) for (let i = 0, n = depth ? 3 : 5; i < n; i++) branch(...(depth ? [lerp(x0, x1, 0.45 + 0.27 * i), lerp(y0, y1, 0.45 + 0.27 * i)] : [x1, y1 + 14 * (i % 2)]), turn + (depth ? (i % 2 ? 1 : -1) * r(0.35, 0.8) : -1.15 + (2.3 * i) / (n - 1) + r(-0.1, 0.1)), length * (depth ? r(0.5, 0.72) : r(0.55, 0.75)), w * 0.6, depth + 1);
    if (depth >= 2) for (let i = 0; i < 2; i++) leafPage(pen, x1 + r(-16, 16), y1 + r(-14, 14), r(0.75, 1.15), r(-0.9, 0.9), c);
  };
  branch(bx, by, -PI / 2, high * 0.46, 9, 0);
}
/** The sign on a tree, in front of every tree's leaves. */
function treeSign(pen, { x, z, sign }) {
  const [bx, by] = at(x, 0, z);
  const [sx, sy] = [bx, by - 238];
  const half = sign.length * 6.9 + 16;
  pen.shape([[sx - half, sy - 20], [sx + half, sy - 23], [sx + half - 2, sy + 17], [sx - half + 3, sy + 20]], { w: 2.7 });
  letter(pen, sign, sx, sy + 9, 23, { w: 2.6 });
  pen.stroke([[sx - 3, sy - 13], [sx - 2, sy - 12]], { w: 3 });
}
/** A leaf that is a sheet of writing. */
export function leafPage(pen, x, y, size, turn, c = 0) {
  pen.push(x, y, turn, size);
  pen.shape([[-9, -12], [9, -12], [9, 12], [-9, 12]], { w: 1.9, over: 1, c });
  for (let i = 0; i < 3; i++) pen.stroke([[-5, -6 + i * 6], [5 - (i % 2) * 3, -6 + i * 6]], { w: 1.2, c });
  pen.pop();
}

function machine(pen) {
  const { left, right, near, high } = MACHINE;
  const r = random(77);
  const m = (x, h) => at(left + x, h, near);
  const w = right - left;
  shadow(pen, left + 40, right + 60, near - 22, near + 20, 40);
  block(pen, left, right, 0, high * 0.62, near, near + 150, { w: 3.4 });
  block(pen, left + 50, right - 90, high * 0.62, high * 0.86, near + 20, near + 120, { w: 3.2 });
  for (const [x, h] of [[90, 0.97], [170, 1.03], [262, 0.94]]) {
    pen.shape(front(left + x, left + x + 40, high * 0.86, high * h, near + 60), { w: 2.8 });
    pen.shape(front(left + x - 6, left + x + 46, high * h, high * h + 14, near + 60), { w: 2.6 });
    const [sx, sy] = at(left + x + 20, high * h + 30, near + 60);
    pen.curve([[sx - 8, sy + 8], [sx - 24, sy - 12], [sx - 4, sy - 28], [sx + 16, sy - 18], [sx + 12, sy - 2]], { w: 2 });
  }
  // Dials, screens, levers, hatches: far too many of everything.
  for (let i = 0; i < 8; i++) {
    const [x, y] = m(48 + (i % 4) * 80 + (i > 3 ? 14 : 0), 530 - (i > 3 ? 78 : 0));
    pen.arc(x, y, 29, 29, 0, 2 * PI, { w: 2.6 });
    pen.stroke([[x, y], [x + 20 * cos(i * 1.7), y + 20 * sin(i * 1.7)]], { w: 2.4 });
    for (let a = 0; a < 6; a++) pen.stroke([[x + 23 * cos(a), y + 23 * sin(a)], [x + 27 * cos(a), y + 27 * sin(a)]], { w: 1.4 });
  }
  for (let row = 0; row < 3; row++) for (let i = 0; i < 7; i++) {
    const p = front(left + 26 + i * 44, left + 56 + i * 44, 340 - row * 42, 366 - row * 42, near);
    pen.poly(p, { w: 1.9, over: 1 });
    if (r() < 0.45) pen.hatch(p, { gap: 5, w: 1.4 });
  }
  for (let i = 0; i < 5; i++) {
    const [x, y] = m(48 + i * 60, 176);
    pen.stroke([[x, y], [x + r(-16, 16), y - 44]], { w: 3.4 });
    pen.arc(x + 1, y + 3, 11, 5, 0, 2 * PI, { w: 2 });
  }
  pen.poly(front(left + 30, left + 190, 20, 130, near), { w: 2.4 });
  pen.hatch(front(left + 30, left + 190, 20, 130, near), { turn: 0, gap: 11, w: 1.7 });
  // A ladder just to reach the top.
  for (const x of [w - 96, w - 48]) pen.stroke([m(x, 0), m(x + 4, high * 0.62)], { w: 2.8 });
  for (let h = 28; h < high * 0.62; h += 34) pen.stroke([m(w - 95, h), m(w - 46, h)], { w: 2.2 });
  // Its price.
  const [tx, ty] = m(256, 76);
  pen.push(tx, ty, -0.06);
  pen.stroke([[-30, -78], [0, -44]], { w: 2 });
  pen.shape([[-64, -30], [-44, -50], [66, -50], [66, 34], [-64, 34]], { w: 3 });
  letter(pen, "$$$$", 2, 18, 46, { w: 5 });
  pen.pop();
}

function shop(pen) {
  const { left, right, z, high } = SHOP;
  const r = random(41);
  const m = (x, h) => at(left + x, h, z);
  const wide = right - left;
  shadow(pen, left + 30, right + 60, z - 26, z, 30);
  pen.shape(side(right, z, z + 90, 0, high), { w: 2.8 });
  pen.hatch(side(right, z, z + 90, 0, high), { turn: PI / 2, gap: 9, w: 1.4 });
  pen.wash(side(right, z, z + 90, 0, high), WASH_SHADE, 0.5);
  pen.shape(front(left, right, 0, high, z), { w: 3.4 });
  pen.shape(front(left - 12, right + 12, high, high + 22, z), { w: 2.8 });
  // The sign board, and an iron boot hanging out.
  pen.shape(front(left + 24, right - 24, high - 78, high - 14, z), { w: 2.8 });
  letter(pen, "Shoes mended", ...m(wide / 2, high - 62), 42, { w: 4.4 });
  const [bx, by] = m(-6, 330);
  pen.stroke([[bx, by - 20], [bx - 62, by - 20]], { w: 3.6 });
  pen.stroke([[bx, by + 2], [bx - 34, by - 20]], { w: 2.4 });
  pen.stroke([[bx - 44, by - 20], [bx - 44, by - 4]], { w: 1.8 });
  pen.push(bx - 45, by + 48, 0, -0.95, 0.95);
  shoe(pen, 1, { tag: 0, boot: true });
  pen.pop();
  // The window, with shelves of shoes, every pair with its tag.
  const glass = front(left + 28, left + 288, 92, 318, z);
  pen.wash(glass, WASH_SHADE, 0.24);
  pen.poly(glass, { w: 3 });
  pen.poly(front(left + 18, left + 298, 80, 92, z), { w: 2.4 });
  for (const h of [170, 246]) pen.stroke([m(30, h), m(287, h)], { w: 2.6 });
  for (let row = 0; row < 3; row++) for (let i = 0; i < 4; i++) {
    const [x, y] = m(66 + i * 62 + r(-5, 5), 96 + row * 76);
    pen.push(x, y, 0, 0.8);
    shoe(pen, r() < 0.5 ? 1 : -1, { tag: 1, boot: r() < 0.4 });
    pen.pop();
  }
  // Its awning.
  for (let i = 0; i < 8; i++) {
    const [a, b] = [i / 8, (i + 1) / 8];
    const p = [m(lerp(22, 294, a), 344), m(lerp(22, 294, b), 344), m(lerp(4, 312, b), 300), m(lerp(4, 312, a), 300)];
    pen.shape(p, { w: 2, over: 0.6 });
    if (i % 2) pen.hatch(p, { turn: PI / 2, gap: 5, w: 1.8, ragged: 0.04 });
  }
  // The door.
  pen.poly(front(left + 326, left + 424, 0, 282, z), { w: 3 });
  pen.poly(front(left + 340, left + 410, 130, 262, z), { w: 2.2 });
  pen.hatch(front(left + 340, left + 410, 130, 262, z), { gap: 13, w: 1.2 });
  pen.stroke([m(336, 116), m(337, 108)], { w: 6 });
  letter(pen, "open", ...m(375, 206), 20, { w: 2.4 });
  for (let i = 0; i < 15; i++) {
    const [x, y] = m(r(6, wide - 40), r(20, 74));
    pen.stroke([[x, y], [x + r(14, 26), y]], { w: 1.3 });
  }
}

const roofAt = (x) => SHED.ridge - (abs(x) * (SHED.ridge - SHED.wall)) / SHED.right;

function shedInside(pen) {
  const s = SHED;
  const r = random(12);
  // Floor, back wall, the inside of the left wall.
  pen.solid([at(s.left, 0), at(s.right, 0), at(s.right, s.wall), at(0, s.ridge), at(s.left, s.wall)]);
  for (let i = 1; i < 6; i++) {
    const z = (s.deep * i) / 6;
    pen.stroke([at(s.left, 0, z), at(s.right - 30, 0, z)], { w: 1.4 });
    for (let j = 0; j < 4; j++) {
      const x = lerp(s.left, s.right, r(0.05, 0.95));
      pen.stroke([at(x, 0, z), at(x, 0, z + s.deep / 6)], { w: 1.3 });
    }
  }
  pen.stroke([at(s.left, 0, s.deep), at(s.right, 0, s.deep)], { w: 2.6 });
  pen.stroke([at(s.left, 0, s.deep), at(s.left, s.wall, s.deep)], { w: 2.4 });
  boards(pen, s.left, s.right - 100, 4, (x) => roofAt(x) - 10, s.deep, r, { c: PENCIL, w: 2, gap: 66 });
  pen.wash([at(s.left, 0, 0), at(s.left, 0, s.deep), at(s.left, s.wall, s.deep), at(s.left, s.wall, 0)], WASH_SHADE, 0.38);
  pen.wash([at(s.left, 300, s.deep), at(s.right, 300, s.deep), at(s.right, s.wall), at(0, s.ridge), at(s.left, s.wall)], WASH_SHADE, 0.2);
  // A window behind the bench.
  const w = front(-40, 90, 236, 372, s.deep - 4);
  pen.shape(w, { w: 2.8 });
  pen.stroke([at(25, 372, s.deep - 4), at(25, 236, s.deep - 4)], { w: 2.2 });
  pen.stroke([at(-40, 305, s.deep - 4), at(90, 305, s.deep - 4)], { w: 2.2 });
  pen.shape(front(-50, 100, 226, 236, s.deep - 10), { w: 2.2 });
  // Up under the roof: planks, a wheel, a coil of rope.
  for (let i = 0; i < 4; i++) pen.shape(front(-330 + i * 6, 60 + i * 14, 566 + i * 13, 579 + i * 13, 120), { w: 2, over: 1 });
  const [wx, wy] = at(34, 652, 150);
  pen.solid(arc(wx, wy, 42, 42));
  pen.arc(wx, wy, 42, 42, 0, 2 * PI, { w: 3 });
  pen.arc(wx, wy, 34, 34, 0, 2 * PI, { w: 2 });
  for (let i = 0; i < 4; i++) pen.stroke([[wx + 33 * cos(i * 0.785), wy + 33 * sin(i * 0.785)], [wx - 33 * cos(i * 0.785), wy - 33 * sin(i * 0.785)]], { w: 2 });
}

/** An alarm clock on a hook, with what it is for written beside it. */
function clock(pen, cx, cy) {
  letter(pen, "scout goes out", cx + 36, cy + 12, 24, { align: 0, w: 2.6 });
  pen.push(cx, cy, 0, 0.72);
  const [x, y] = [0, 0];
  pen.shape(arc(x, y, 34, 34), { w: 3 });
  for (const d of [-1, 1]) pen.shape(arc(x + d * 19, y - 35, 13, 10, 0, 2 * PI, d * 0.5), { w: 2.4 });
  for (let i = 0; i < 12; i++) {
    const [c, n] = [cos((i * PI) / 6), sin((i * PI) / 6)];
    pen.stroke([[x + 28 * c, y + 28 * n], [x + (i % 3 ? 25 : 21) * c, y + (i % 3 ? 25 : 21) * n]], { w: 1.8 });
  }
  pen.stroke([[x, y], [x - 12, y - 8]], { w: 3.4 });
  pen.stroke([[x, y], [x + 2, y - 23]], { w: 2.6 });
  pen.pop();
}

/** The tool board: a grey outline stays where each tool hangs, so a missing one shows. */
function toolBoard(pen) {
  const s = SHED;
  const z = s.deep - 6;
  pen.shape(front(-580, -176, 78, 262, z), { w: 2.6 });
  const spot = (name, dx = 0, dy = 0) => {
    const [x, h] = HOOK[name];
    const [a, b] = at(x, h, z);
    return [a + dx, b + dy];
  };
  const grey = { c: PENCIL, w: 3 };
  let [x, y] = spot("spyglass");
  pen.push(x, y, -1.4);
  pen.poly([[-34, -17], [68, -11], [68, 11], [-34, 17]], grey);
  pen.pop();
  pen.stroke([[x + 8, y - 80], [x + 9, y - 70]], { w: 4 });
  [x, y] = spot("scales");
  pen.shape(front(HOOK.scales[0] - 62, HOOK.scales[0] + 62, HOOK.scales[1] - 12, HOOK.scales[1], z - 26), { w: 2.4 });
  pen.poly([[x - 60, y - 86], [x + 60, y - 86], [x + 60, y - 38], [x + 34, y - 8], [x - 34, y - 8], [x - 60, y - 38]], grey);
  [x, y] = spot("hammer");
  pen.push(x, y, -0.12);
  hammerLines(pen, grey);
  pen.pop();
  // The rest of the board: a saw, pliers, a square, a tape.
  const [sx, sy] = at(-560, 96, z);
  pen.curve([[sx, sy], [sx + 14, sy - 14], [sx + 28, sy - 4], [sx + 18, sy + 8], [sx, sy]], { w: 2.4 });
  pen.stroke([[sx + 26, sy - 8], [sx + 108, sy + 2], [sx + 106, sy + 10], [sx + 22, sy + 6]], { w: 2.2 });
  for (let i = 0; i < 12; i++) pen.stroke([[sx + 26 + i * 6.6, sy + 7], [sx + 29 + i * 6.6, sy + 12]], { w: 1.2 });
}
export function hammerLines(pen, o) {
  pen.poly([[-5, -34], [5, -34], [6, 46], [-6, 46]], { over: 1, ...o });
  pen.poly([[-30, -50], [20, -50], [24, -34], [-28, -34]], { over: 1, ...o });
}
export function hammer(pen) {
  pen.solid([[-6, -34], [6, -34], [6, 46], [-6, 46]]);
  pen.solid([[-30, -50], [20, -50], [24, -34], [-28, -34]]);
  hammerLines(pen, { w: 2.6 });
  pen.hatch([[-29, -48], [-6, -48], [-6, -35], [-28, -35]], { gap: 4, w: 1.4 });
}

/** Shelves of parts on the right. */
function shelves(pen) {
  const z = SHED.deep - 8;
  const r = random(19);
  for (const h of [250, 336]) {
    pen.shape(front(172, 356, h, h + 9, z - 30), { w: 2.4 });
    let x = 180;
    while (x < 318) {
      const w = r(22, 40);
      const p = front(x, x + w, h + 9, h + 9 + r(24, 52), z - 24);
      pen.shape(p, { w: 2.1, over: 1 });
      if (r() < 0.5) pen.hatch(p, { gap: 6, w: 1.2 });
      else pen.stroke([at(x + 6, h + 24, z - 24), at(x + w - 6, h + 24, z - 24)], { w: 2 });
      x += w + r(3, 9);
    }
  }
  const [x, y] = at(HOOK.lantern[0], HOOK.lantern[1], z);
  pen.stroke([[x, y - 40], [x, y - 12], [x + 5, y - 6], [x + 9, y - 13]], { w: 2.6 });
  pen.push(x, y - 11);
  pen.poly([[-14, 14], [14, 14], [19, 53], [-19, 53]], { c: PENCIL, w: 3 });
  pen.pop();
}

function bench(pen) {
  const b = BENCH;
  table(pen, b);
  // The stand for the card, drawers under the top.
  pen.shape(front(CARD[0] - 27, CARD[0] + 27, b.high, b.high + 9, CARD[2] - 6), { w: 2.4 });
  for (const x of [-60, 40]) {
    pen.shape(front(x, x + 80, b.high - 44, b.high - 15, b.near + 2), { w: 2.2 });
    pen.stroke([at(x + 32, b.high - 30, b.near), at(x + 48, b.high - 30, b.near)], { w: 3 });
  }
}

/** The right wall as seen from outside, in three pieces round the door. */
function wallPiece(pen, x, z0, z1, h0, h1, seed) {
  const r = random(seed);
  pen.shape(side(x, z0, z1, h0, h1), { w: 2.8 });
  pen.wash(side(x, z0, z1, h0, h1), WASH_SHADE, 0.42);
  for (let z = z0 + 14; z < z1 - 5; z += r(14, 22)) pen.stroke([at(x, h0, z), at(x, h1, z)], { w: 1.5 });
}

function roof(pen) {
  const s = SHED;
  const r = random(8);
  const eave = roofAt(s.eave);
  for (const e of [-1, 1]) {
    const p = [at(0, s.ridge, 0), at(0, s.ridge, s.deep), at(e * s.eave, eave, s.deep), at(e * s.eave, eave, 0)];
    pen.shape(p, { w: 3 });
    if (e > 0) pen.wash(p, WASH_SHADE, 0.22);
    // Shingles: rows down the slope, short marks across.
    for (let i = 1; i < 11; i++) {
      const k = i / 11;
      const [x, h] = [e * s.eave * k, lerp(s.ridge, eave, k)];
      pen.stroke([at(x, h, 4), at(x, h, s.deep - 4)], { w: 1.6 });
      for (let z = r(10, 50); z < s.deep - 20; z += r(34, 62)) {
        const k2 = k - 1 / 11;
        pen.stroke([at(x, h, z), at(e * s.eave * k2, lerp(s.ridge, eave, k2), z)], { w: 1.2 });
      }
    }
  }
}

function shedFrame(pen) {
  const s = SHED;
  const t = 20;
  for (const x of [s.left, s.right]) {
    const o = x < 0 ? x - s.thick : x;
    const p = front(o, o + s.thick, 0, s.wall + 6, 0);
    pen.shape(p, { w: 3.2 });
    pen.hatch(p, { gap: 11, w: 1.6 });
  }
  const eave = roofAt(s.eave);
  for (const e of [-1, 1]) {
    const p = [at(0, s.ridge + t), at(e * (s.eave + 6), eave + t - 4), at(e * (s.eave + 6), eave - 6), at(0, s.ridge - 6)];
    pen.shape(p, { w: 3.4 });
    pen.hatch(p, { gap: 13, w: 1.5, turn: e > 0 ? 1.2 : -1.2 });
  }
  pen.shape(front(s.left, s.right, s.wall, s.wall + 26, 0), { w: 3 });
  pen.stroke([at(s.left + 30, s.wall + 9), at(-60, s.wall + 11)], { w: 1.3 });
  pen.stroke([at(20, s.wall + 16), at(s.right - 40, s.wall + 14)], { w: 1.3 });
}
function shedSign(pen) {
  const s = SHED;
  pen.shape([at(-296, s.wall + 118), at(296, s.wall + 121), at(299, s.wall - 1), at(-294, s.wall - 4)], { w: 3.6 });
  pen.poly([at(-284, s.wall + 107), at(284, s.wall + 110), at(287, s.wall + 10), at(-282, s.wall + 7)], { w: 1.8 });
  letter(pen, "Autoshed", 0, -s.wall - 24, 76, { w: 9 });
}

/** One of the front boards that hide the inside at first. */
export const FRONTS = 9;
function frontBoards(pen, i) {
  const s = SHED;
  const [a, b] = [lerp(s.left, s.right, i / FRONTS), lerp(s.left, s.right, (i + 1) / FRONTS)];
  const top = a < 0 && b > 0 ? [at(b, roofAt(b)), at(0, s.ridge), at(a, roofAt(a))] : [at(b, roofAt(b)), at(a, roofAt(a))];
  pen.solid([at(a, 0), at(b, 0), ...top]);
  const r = random(60 + i);
  for (let j = 0; j < 3; j++) {
    const x = lerp(a, b, (j + 0.5) / 3) + r(-4, 4);
    const cut = r(0.25, 0.75);
    pen.stroke([at(x, 0), at(x + r(-2, 2), roofAt(x) * (cut - 0.03))], { w: 2.1 });
    pen.stroke([at(x, roofAt(x) * (cut + 0.03)), at(x, roofAt(x) - 6)], { w: 2.1 });
    const [kx, ky] = at(x + 16, r(60, 400));
    if (r() < 0.6) pen.arc(kx, ky, 5, 9, 0, 5.8, { w: 1.4 });
  }
}

/** One check: two posts, a beam and its name on a board. The bar is drawn apart, because it moves. */
function archFar(pen, a) {
  block(pen, a.x - 8, a.x + 8, 0, a.high, a.far, a.far + 12, { w: 2.4 });
  pen.shape(side(a.x + 8, a.near - 12, a.far + 12, a.high, a.high + 18), { w: 2.6 });
  pen.wash(side(a.x + 8, a.near - 12, a.far + 12, a.high, a.high + 18), WASH_SHADE, 0.4);
}
function archNear(pen, a) {
  block(pen, a.x - 8, a.x + 8, 0, a.high, a.near - 12, a.near, { w: 2.8 });
  pen.hatch(front(a.x - 8, a.x, 0, a.high, a.near - 12), { gap: 12, w: 1.3 });
  const [x, y] = at(a.x, a.high, a.near - 14);
  pen.shape([[x - 81, y - 48], [x + 81, y - 50], [x + 82, y + 1], [x - 80, y]], { w: 3 });
  letter(pen, a.name, x - 73, y - 14, 25, { align: 0, w: 3.1 });
  pen.poly(box2(x + 47, y - 39, 27, 27), { w: 2.2, over: 1 });
}
/** The gate's board, and the middle of the empty box on it. */
export const gateBoard = () => {
  const [x, y] = at(GATE.x, 215, GATE.near - 16);
  return [[x - 66, y - 46], [x + 80, y - 48], [x + 81, y + 6], [x - 65, y + 5]];
};
export const gateBox = () => {
  const [x, y] = at(GATE.x, 215, GATE.near - 16);
  return [x - 38, y - 22];
};
export const tickAt = (i) => {
  const a = ARCHES[i];
  const [x, y] = at(a.x, a.high, a.near - 14);
  return [x + 61, y - 26];
};

function jar(pen, x, y) {
  pen.arc(x, y - 88, 25, 7, 0, 2 * PI, { w: 2.4 });
  pen.curve([[x - 25, y - 86], [x - 26, y - 76], [x - 33, y - 66], [x - 33, y - 8], [x - 24, y]], { w: 2.8 });
  pen.curve([[x + 25, y - 86], [x + 26, y - 76], [x + 33, y - 66], [x + 33, y - 8], [x + 24, y]], { w: 2.8 });
  pen.arc(x, y - 2, 26, 6, PI, 0, { w: 2.6 });
  pen.stroke([[x - 24, y - 58], [x - 24, y - 26]], { w: 1.6 });
}
/** The middle of a jar's foot on paper. */
export const jarAt = (i) => at(STOOLS[i].x, STOOLS[i].high, 240);

function stool(pen, o, name) {
  shadow(pen, o.x - 34, o.x + 34, 226, 254, 22);
  for (const [x, z] of [[-30, 258], [30, 258], [-34, 220], [34, 220]]) pen.stroke([at(o.x + x * 0.8, o.high - 4, z), at(o.x + x * 1.05, 0, z)], { w: 4 });
  const [x, y] = at(o.x, o.high, 240);
  const top = arc(x, y, 50, 16);
  pen.solid(top);
  pen.solid([[x - 50, y], [x + 50, y], [x + 49, y + 9], [x, y + 25], [x - 49, y + 9]]);
  pen.stroke(top, { w: 2.8 });
  pen.arc(x, y + 9, 50, 16, PI, 0, { w: 2.8 });
  // Each jar is for one idea.
  pen.shape(box2(x - 50, y + 27, 100, 31), { w: 2.2, over: 1 });
  letter(pen, name, x, y + 51, 24, { w: 3 });
}

function ground(pen, x0, x1, seed, toLeft) {
  const r = random(seed);
  const pts = [];
  for (let x = x0; x <= x1; x += 60) pts.push([x, r(-3, 3)]);
  if (toLeft) pts.reverse();
  pen.stroke(pts, { w: 3.6 });
  for (let x = x0; x < x1; x += r(130, 300)) {
    const [gx, gy] = at(x, 0, r(-34, -8));
    for (let i = -1; i <= 1; i++) pen.stroke([[gx + i * 5, gy], [gx + i * 9, gy - r(10, 18)]], { w: 1.7 });
  }
  for (let x = x0; x < x1; x += r(160, 380)) {
    const [gx, gy] = at(x, 0, r(-26, -10));
    pen.arc(gx, gy, r(5, 10), r(3, 5), PI, 2 * PI, { w: 1.7 });
  }
}
/** The edges of the path, in short dashes. */
function path(pen, x0, x1, seed) {
  const r = random(seed);
  for (const z of [92, 206]) for (let x = x0; x < x1; x += r(60, 130)) pen.stroke([at(x, 0, z), at(x + r(20, 48), 0, z + r(-3, 3))], { w: 1.8 });
}

/** Hills in pencil far behind everything, from right to left, with trees and hatching on them. */
const farHill = (x) => -(330 + 85 * sin(x / 390 + 1) + 45 * sin(x / 171));
const nearHill = (x) => -(190 + 55 * sin(x / 460 + 3) + 28 * sin(x / 143 + 2));
function hills(pen, x0, x1, seed) {
  const r = random(seed);
  const line = (f, w) => {
    const pts = [];
    for (let x = x1; x > x0; x -= 34) pts.push([x, f(x) + r(-2, 2)]);
    pts.push([x0, f(x0)]);
    pen.stroke(smooth(pts), { c: PENCIL, w });
  };
  line(farHill, 1.9);
  line(nearHill, 2.2);
  for (let x = x1 - 60; x > x0; x -= r(150, 330)) for (let k = 0, n = Math.round(r(3, 8)); k < n; k++) pen.stroke([[x + k * 10, farHill(x + k * 10) + 7], [x + k * 10 - 20, farHill(x + k * 10) + r(28, 52)]], { c: PENCIL, w: 1.3 });
  for (let x = x1 - 90; x > x0; x -= r(110, 300)) for (let k = 0, n = Math.round(r(1, 4)); k < n; k++) {
    const s = r(13, 25);
    const [a, y] = [x + k * 34, nearHill(x + k * 34)];
    pen.curve([[a - s * 0.5, y + 3], [a - s * 0.85, y - s], [a, y - s * 2.1], [a + s * 0.85, y - s], [a + s * 0.5, y + 3]], { c: PENCIL, w: 1.7 });
    pen.stroke([[a, y + 6], [a, y - s]], { c: PENCIL, w: 1.5 });
    for (let i = 0; i < 3; i++) pen.stroke([[a + s * 0.6, y - s * (0.5 + i * 0.35)], [a + s * 0.1, y - s * (0.2 + i * 0.35)]], { c: PENCIL, w: 1.1 });
  }
}
function cloud(pen, x, y, size) {
  pen.push(x, y, 0, size);
  pen.curve([[-150, 10], [-168, -20], [-130, -44], [-104, -36], [-84, -82], [-28, -92], [2, -58], [30, -84], [84, -70], [96, -34], [142, -34], [158, 0], [130, 14]], { w: 2.6 / size ** 0.4 });
  pen.stroke([[-138, 16], [40, 17]], { w: 2.2 / size ** 0.4 });
  for (let i = 0; i < 9; i++) pen.stroke([[-100 + i * 20, 6 - (i % 3) * 5], [-122 + i * 20, -22 - (i % 2) * 8]], { w: 1.6 / size ** 0.4 });
  pen.pop();
}
function sun(pen, x, y, size) {
  pen.arc(x, y, size, size, 0.3, 6.5, { w: 3 });
  pen.arc(x + 2, y + 1, size * 0.93, size * 0.93, 1.2, 5.2, { w: 1.6 });
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * 2 * PI;
    const [from, to] = [size * 1.22, size * (i % 2 ? 1.5 : 1.75)];
    pen.stroke([[x + from * cos(a), y + from * sin(a)], [x + to * cos(a + 0.03), y + to * sin(a + 0.03)]], { w: 2.6 });
  }
}
function birds(pen, x, y, seed) {
  const r = random(seed);
  for (let i = 0; i < 5; i++) {
    const [a, b, s] = [x + i * r(38, 60), y + r(-46, 46), r(12, 20)];
    pen.curve([[a - s, b - s * 0.5], [a - s * 0.4, b - s * 0.7], [a, b], [a + s * 0.5, b - s * 0.8], [a + s, b - s * 0.4]], { w: 2.3 });
  }
}

/** Every group: { id, z, pen, from, long, gone } in no order; the film sorts them. T holds the moments. */
export function world(T) {
  const groups = [];
  const add = (id, z, from, long, draw, more = {}) => {
    const pen = new Pen(groups.length * 91 + 5);
    draw(pen);
    groups.push({ id, z, pen, from, long, ...more });
  };
  // Far away: hills, and what little there is in the sky.
  add("hills right", 1000, T.street + 2.2, 2.6, (p) => hills(p, 2330, 4060, 31));
  add("hills middle", 1000, T.shed - 1.2, 2.6, (p) => hills(p, -800, 2330, 32));
  add("hills left", 1000, T.left + 0.8, 2.6, (p) => hills(p, -2270, -800, 33));
  for (const [i, x, y, size, from] of [[0, 3420, -900, 1.1, T.street + 3.4], [1, 2420, -1120, 1.5, T.yard + 1.6], [2, 1560, -830, 1.1, T.yard + 1], [3, -1130, -1010, 1.25, T.left + 1.6], [4, 3560, -1560, 1.9, T.gate + 1.5], [5, -1990, -1360, 1.5, T.left + 2.4]]) add(`cloud ${i}`, 990, from, 1.3, (p) => cloud(p, x, y, size));
  add("sun", 991, T.left + 2.2, 1.4, (p) => sun(p, -1650, -1900, 150));
  add("birds street", 980, T.street + 3.2, 0.8, (p) => birds(p, 2830, -690, 3));
  add("birds yard", 980, T.yard + 1.8, 0.8, (p) => birds(p, 1130, -640, 8));
  add("birds left", 980, T.left + 3, 0.8, (p) => birds(p, -960, -760, 12));
  // Rosa's street.
  add("street ground", 900, T.street, 1.6, (p) => ground(p, 2310, 3820, 3, true));
  add("street path", 890, T.gate - 1, 1.2, (p) => path(p, 2650, 3110, 4));
  add("houses", 880, T.street + 1.9, 2.6, (p) => {
    const r = random(4);
    for (const [x, w, h] of [[2740, 210, 330], [2940, 170, 390], [3600, 130, 350]]) {
      const z = 420;
      p.poly(front(x, x + w, 0, h, z), { c: PENCIL, w: 2.4 });
      p.stroke([at(x - 14, h, z), at(x + w / 2, h + 90, z), at(x + w + 14, h, z)], { c: PENCIL, w: 2.6 });
      for (let i = 0; i < 4; i++) p.poly(front(x + 24 + (i % 2) * (w - 88), x + 62 + (i % 2) * (w - 88), 70 + (i > 1 ? 120 : 0) + r(-4, 4), 130 + (i > 1 ? 120 : 0), z), { c: PENCIL, w: 1.9 });
    }
  });
  add("shop", SHOP.z + 50, T.street + 0.35, 3.0, shop);
  add("counter", COUNTER.near + 10, T.street + 2.4, 1.1, (p) => {
    table(p, COUNTER);
    for (const [x, s, boot] of [[3308, 1, true], [3384, -1, false]]) {
      const [a, b] = at(x, COUNTER.high, 152);
      p.push(a, b, 0, 1.05);
      shoe(p, s, { tag: x > 3350 ? 1 : 0, boot });
      p.pop();
    }
  });
  add("machine", MACHINE.near, T.machine, 2.3, machine, { gone: [T.machineGone, 1.0] });
  // The shed.
  add("yard ground", 900, T.shed - 1.9, 1.8, (p) => ground(p, -760, 2310, 6, true));
  add("shed inside", 700, T.shed + 1.6, 0.5, shedInside);
  add("tool board", 690, T.shed + 1.8, 0.5, toolBoard);
  add("clock", 689, T.shed + 1.9, 0.5, (p) => clock(p, ...at(CLOCK.x, CLOCK.h, SHED.deep - 6)));
  add("shelves", 689, T.shed + 1.8, 0.5, shelves);
  add("template", 688, T.shed + 2.3, 0.5, (p) => letter(p, "template", ...at(TEMPLATE.x + 84, 258, SHED.deep - 4), 25, { w: 3 }));
  add("bench", BENCH.near + 20, T.shed + 1.8, 0.5, bench);
  add("crates", CRATES.near + 10, T.shed + 1.8, 0.5, (p) => {
    const c = CRATES;
    block(p, c.left, c.right, 0, 44, c.near, c.far, { w: 2.4 });
    block(p, c.left, c.right, 44, c.high, c.near, c.far, { w: 2.4 });
    for (const h of [15, 30, 59, 74]) p.stroke([at(c.left + 3, h, c.near), at(c.right - 3, h, c.near)], { w: 1.6 });
  });
  add("roof", 710, T.shed + 0.3, 1.7, roof);
  add("left wall far", 290, T.shed + 1.7, 0.5, (p) => {
    for (const [z0, z1, h0, h1, seed] of [[DOOR.far, SHED.deep, 0, SHED.wall, 3], [DOOR.near, DOOR.far, DOOR.high, SHED.wall, 5]]) wallPiece(p, SHED.left, z0, z1, h0, h1, seed);
  });
  add("left wall near", 40, T.shed + 1.7, 0.5, (p) => wallPiece(p, SHED.left, 0, DOOR.near, 0, SHED.wall, 4));
  add("right wall far", 290, T.shed + 0.6, 0.9, (p) => {
    for (const [z0, z1, h0, h1, seed] of [[DOOR.far, SHED.deep, 0, SHED.wall, 7], [DOOR.near, DOOR.far, DOOR.high, SHED.wall, 8]]) wallPiece(p, SHED.right + SHED.thick, z0, z1, h0, h1, seed);
  });
  add("right wall near", 40, T.shed + 0.6, 0.9, (p) => wallPiece(p, SHED.right + SHED.thick, 0, DOOR.near, 0, SHED.wall, 9));
  for (let i = 0; i < FRONTS; i++) add(`front boards ${i}`, 6, T.shed + 0.15 + i * 0.1, 1.0, (p) => frontBoards(p, i), { gone: [T.reveal + i * 0.13, 0.4] });
  add("shed frame", 4, T.shed, 1.3, shedFrame);
  add("shed sign", 2, T.sign, 1.7, shedSign);
  // The left side: the table, the trees.
  add("left ground", 900, T.left, 1.5, (p) => ground(p, -2290, -760, 9, true));
  add("left path", 890, T.left + 0.3, 1.5, (p) => path(p, -2100, -690, 10));
  add("critic's table", TABLE.near + 20, T.left + 0.1, 1.0, (p) => table(p, TABLE));
  add("dropped box", DROPPED.near + 20, T.critic, 0.9, (p) => {
    const d = DROPPED;
    p.shape(side(d.right, d.near, d.far, 0, d.high), { w: 2.6 });
    p.shape(flat(d.left, d.right, d.near, d.far, d.high), { w: 2.4 });
    p.hatch(flat(d.left + 4, d.right - 4, d.near + 5, d.far - 5, d.high), { gap: 5, w: 1.8 });
  });
  add("dropped box front", DROPPED.near + 1, T.critic, 0.9, (p) => {
    const d = DROPPED;
    p.shape(front(d.left, d.right, 0, d.high, d.near), { w: 3 });
    letter(p, "dropped", ...at((d.left + d.right) / 2, 26, d.near), 17, { w: 2.4 });
  });
  TREES.forEach((t, i) => add(`tree ${i}`, t.far ? 860 : t.z, T.left + 0.5 + i * 0.28, 1.7, (p) => tree(p, t)));
  TREES.forEach((t, i) => t.sign && add(`sign ${i}`, 250, T.left + 1.9 + i * 0.28, 0.6, (p) => treeSign(p, t)));
  // The yard: the web page goes on its easel, the jars on their stools.
  add("yard path", 890, T.yard, 1.4, (p) => path(p, 700, 2590, 12));
  STOOLS.forEach((o, i) => {
    add(`stool ${i}`, 245, T.yard + 0.3 + i * 0.3, 0.9, (p) => stool(p, o, `idea ${i + 1}`));
    add(`jar ${i}`, 236, T.yard + 0.8 + i * 0.3, 0.9, (p) => jar(p, ...jarAt(i)));
  });
  // The five checks and the gate.
  ARCHES.forEach((a, i) => {
    add(`arch far ${i}`, a.far + 5, T.arches + i * 0.28, 0.9, (p) => archFar(p, a));
    add(`arch near ${i}`, a.near - 6, T.arches + 0.2 + i * 0.28, 1.1, (p) => archNear(p, a));
  });
  add("gate far", GATE.far + 6, T.gate, 0.8, (p) => {
    const g = GATE;
    block(p, g.x - 9, g.x + 9, 0, 262, g.far, g.far + 14, { w: 2.8 });
  });
  add("gate near", GATE.near - 6, T.gate + 0.2, 0.8, (p) => {
    const g = GATE;
    block(p, g.x - 9, g.x + 9, 0, 215, g.near - 14, g.near, { w: 3 });
    p.hatch(front(g.x - 9, g.x, 0, 215, g.near - 14), { gap: 12, w: 1.4 });
    const [x, y] = at(g.x, 215, g.near - 16);
    p.shape(gateBoard(), { w: 3 });
    letter(p, "open", x - 9, y - 9, 29, { align: 0, w: 3.4 });
    p.poly(box2(x - 54, y - 37, 31, 31), { w: 2.3, over: 1 });
  });
  return groups;
}
export { front, side, flat, hash, tagShape, WASH_LIGHT, EASEL, smooth };

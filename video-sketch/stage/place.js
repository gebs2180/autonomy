/** Where everything stands: x along the page, h up, z away from the viewer. The check for overlaps reads this too. */
export const SHED = { left: -640, right: 640, wall: 460, ridge: 900, eave: 722, deep: 300, thick: 18 };
/** The clock that sends the scout out hangs on the back wall, above the tools. */
export const CLOCK = { x: -548, h: 291 };
/** The doors are in the side walls; the leaf hangs on the far post and swings both ways. */
export const DOOR = { near: 80, far: 230, high: 380 };
/** The line everybody walks along, through both doors, the arches and the gate. */
export const LANE = 150;
/** Where people walk when they go behind the yard and the arches, and where the dog runs in front of them. */
export const BACK = 325;
export const FRONT = 38;
export const BENCH = { left: -110, right: 140, near: 205, far: 275, high: 128 };
export const HOOK = { hammer: [-510, 172], scales: [-400, 100], spyglass: [-300, 134], lantern: [266, 158] };
export const TEMPLATE = { x: 356, near: 212 };
export const CRATES = { left: 568, right: 636, near: 242, far: 290, high: 88 };
/** On the bench: the stand that holds the card to be decided on. */
export const CARD = [-30, 166, 236];
/** Zach's place at his bench, and where an agent stands to put a card on the stand or take one off. */
export const HOME = [-168, 236];
export const BESIDE = [60, 168];
export const TABLE = { left: -1130, right: -810, near: 40, far: 108, high: 104 };
export const DROPPED = { left: -785, right: -703, near: 10, far: 70, high: 74 };
export const TREES = [
  { x: -1370, z: 262, high: 620, sign: "forums", seed: 5 },
  { x: -1640, z: 285, high: 700, sign: "reviews", seed: 9 },
  { x: -1925, z: 262, high: 640, sign: "trade articles", seed: 14 },
  { x: -1500, z: 420, high: 560, seed: 21, far: true },
  { x: -1790, z: 430, high: 600, seed: 26, far: true },
  { x: -2080, z: 410, high: 520, seed: 31, far: true },
];
export const EASEL = { x: 890, z: 240 };
export const STOOLS = [{ x: 1118 }, { x: 1352 }].map((s) => ({ ...s, near: 214, far: 266, half: 42, high: 92 }));
/** The app on its cart: how much room it takes, and where it stops. */
export const CART = { near: 110, far: 190, half: 74, deck: 34, yard: 1180, waits: 2405 };
export const ARCHES = ["types", "style", "tests", "build", "browser"].map((name, i) => ({ name, x: 1500 + i * 172, near: 88, far: 212, high: 348 }));
export const GATE = { x: 2690, near: 88, far: 214, high: 168 };
export const APP = 2960;
export const SHOP = { left: 3115, right: 3565, z: 235, high: 420 };
export const COUNTER = { left: 3265, right: 3430, near: 120, far: 188, high: 104 };
export const MACHINE = { left: 2620, right: 3060, near: 60, high: 960 };
export const PAGE = [-2600, -2720, 4430, 680];

/** [name, x0, x1, h0, h1, z0, z1] of what never moves, and from when it is there. */
export function solids() {
  const s = SHED;
  const list = [];
  for (const [side, x0, x1] of [["left", s.left - s.thick, s.left], ["right", s.right, s.right + s.thick]]) {
    list.push([`${side} wall, near part`, x0, x1, 0, s.wall, 0, DOOR.near], [`${side} wall, far part`, x0, x1, 0, s.wall, DOOR.far, s.deep], [`${side} wall, over the door`, x0, x1, DOOR.high, s.wall, DOOR.near, DOOR.far]);
  }
  list.push(["shed back wall", s.left, s.right, 0, s.ridge, s.deep, s.deep + 10]);
  list.push(["tie-beam and sign", s.left, s.right, s.wall, 560, 0, 20]);
  list.push(["bench", BENCH.left, BENCH.right, 0, BENCH.high, BENCH.near, BENCH.far]);
  list.push(["crates", CRATES.left, CRATES.right, 0, CRATES.high, CRATES.near, CRATES.far]);
  list.push(["critic's table", TABLE.left, TABLE.right, 0, TABLE.high, TABLE.near, TABLE.far]);
  list.push(["dropped box", DROPPED.left, DROPPED.right, 0, DROPPED.high, DROPPED.near, DROPPED.far]);
  for (const t of TREES) list.push([`tree at ${t.x}`, t.x - 20, t.x + 20, 0, 300, t.z - 18, t.z + 18]);
  STOOLS.forEach((o, i) => list.push([`stool ${i + 1} with its jar`, o.x - o.half, o.x + o.half, 0, o.high + 96, o.near, o.far]));
  for (const a of ARCHES) list.push([`${a.name} arch, near post`, a.x - 8, a.x + 8, 0, a.high, a.near - 12, a.near], [`${a.name} arch, far post`, a.x - 8, a.x + 8, 0, a.high, a.far, a.far + 12], [`${a.name} arch, beam`, a.x - 8, a.x + 8, a.high, a.high + 18, a.near - 12, a.far + 12]);
  list.push(["gate, near post", GATE.x - 9, GATE.x + 9, 0, 215, GATE.near - 14, GATE.near], ["gate, far post", GATE.x - 9, GATE.x + 9, 0, 262, GATE.far, GATE.far + 14]);
  list.push(["Rosa's shop", SHOP.left, SHOP.right, 0, SHOP.high, SHOP.z, SHOP.z + 100]);
  list.push(["Rosa's counter", COUNTER.left, COUNTER.right, 0, COUNTER.high, COUNTER.near, COUNTER.far]);
  return list.map(([name, x0, x1, h0, h1, z0, z1]) => ({ name, box: [x0, x1, h0, h1, z0, z1] }));
}

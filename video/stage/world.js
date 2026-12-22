/* The set: Nell's town, the yard with the shed, the test plot, the build plot and the street. x runs right, z towards
   the camera. Everything that stands on the ground is one named thing, so overlap.js can check each against the rest. */
import * as THREE from "three";

import {
  at,
  ball,
  beetle,
  board,
  box,
  brass,
  C,
  cyl,
  enamel,
  felt,
  glassesOn,
  group,
  house,
  icon,
  ideaCard,
  makeKey,
  mat,
  mesh,
  own,
  peg,
  random,
  SANS,
  tree,
  wagon,
  wood,
  words,
} from "./parts.js";

export { C, random };

/** Where things stand. The film moves people and agents between these. */
export const P = {
  shed: { front: -3, back: -9, half: 4.5, door: 1.4, hooks: -8.38 },
  slots: { hammer: -3.2, glass: -1.95, stick: -0.7, lantern: 0.6, wrench: 1.75, template: 3.15 },
  notices: [-6.6, -1.3],
  table: 7.15,
  crate: 10.6,
  post: [4.2, 1.4],
  door1: -11,
  door2: 14,
  door3: 26,
  track: -13,
  arches: [14.6, 16.5, 18.4, 20.3, 22.2],
  app: 32.5,
  line: [-41.6, -36.2, -0.5],
  nell: [-35.2, 0.1],
  big: [-31.2, -1.4],
};

const paper = (g, w, h, fill = C.paper) => {
  g.fillStyle = fill;
  g.fillRect(0, 0, w, h);
};
const sans = (weight, fill, more) => ({ font: SANS, weight, fill, ...more });
const lampGlow = () =>
  new THREE.MeshStandardMaterial({ color: "#4a4640", emissive: "#000000", emissiveIntensity: 1.6, roughness: 0.35 });
const ghost = (o) => {
  o.traverse((m) => (m.userData.ghost = true));
  return o;
};

/* ---------- tools: each stands on its handle's end, which is where hands hold it ---------- */

function hammer() {
  return group(
    cyl(0.06, 0.075, 1.15, mat(C.oak), 0, 0.575, 0),
    box(0.72, 0.3, 0.26, mat("#8b93a3", { metalness: 0.8, roughness: 0.3 }), 0, 1.24, 0, 0.05),
    box(0.14, 0.34, 0.3, mat(C.red), 0.3, 1.24, 0, 0.03),
  );
}
function magnifier() {
  const lens = mesh(
    new THREE.CylinderGeometry(0.36, 0.36, 0.03, 40).rotateX(Math.PI / 2),
    new THREE.MeshPhysicalMaterial({
      color: "#d8f0f4",
      transparent: true,
      opacity: 0.35,
      roughness: 0.05,
      clearcoat: 1,
    }),
    0,
    1.02,
    0,
  );
  return group(
    cyl(0.07, 0.085, 0.6, mat(C.teal), 0, 0.3, 0),
    mesh(new THREE.TorusGeometry(0.39, 0.06, 14, 44), brass(), 0, 1.02, 0),
    lens,
  );
}
const QUESTIONS = ["Real?", "Would pay?", "Can build?", "Risks?"];
function stick() {
  const plate = board(
    0.8,
    1.32,
    (g, w, h) => {
      paper(g, w, h, "#f0cf8a");
      for (let i = 0; i < 27; i++) {
        g.fillStyle = C.ink;
        g.fillRect(0, h - 0.02 - i * 0.05, i % 5 ? 0.05 : 0.1, 0.012);
      }
      QUESTIONS.forEach((q, i) => words(g, q, 0.14, h - 0.12 - i * 0.32, 0.135, sans(800, C.ink, { fit: 0.44 })));
    },
    { depth: 0.08, px: 400, glow: 0.12 },
  );
  const lamps = QUESTIONS.map((_, i) => ball(0.075, lampGlow(), 0.29, 0.33 + i * 0.32, 0.07));
  return Object.assign(group(cyl(0.05, 0.05, 0.2, mat(C.walnut), 0, 0.1, 0), at(plate, 0, 0.84, 0), ...lamps), {
    lamps,
  });
}
function lantern() {
  const glow = new THREE.MeshStandardMaterial({
    color: "#ffe9b8",
    emissive: "#ffc558",
    emissiveIntensity: 0.4,
    transparent: true,
    opacity: 0.92,
  });
  const dark = mat("#2d3a44", { metalness: 0.5, roughness: 0.4 });
  const cage = group(
    cyl(0.24, 0.27, 0.09, dark, 0, 0.55, 0),
    cyl(0.18, 0.18, 0.44, glow, 0, 0.82, 0),
    cyl(0.06, 0.28, 0.16, dark, 0, 1.12, 0),
  );
  for (const [x, z] of [
    [-0.2, 0],
    [0.2, 0],
    [0, 0.2],
    [0, -0.2],
  ])
    cage.add(cyl(0.015, 0.015, 0.46, brass(), x, 0.82, z, 8));
  const light = new THREE.PointLight("#ffcf7a", 0, 9, 1.6);
  light.position.set(0, 0.85, 0.5);
  return Object.assign(group(cyl(0.05, 0.05, 0.52, mat(C.walnut), 0, 0.26, 0), cage, light), { glow, light });
}
function wrench() {
  const steel = mat("#c3c8d2", { metalness: 0.85, roughness: 0.28 });
  const g = group(box(0.16, 0.95, 0.1, steel, 0, 0.475, 0, 0.04), box(0.46, 0.2, 0.13, steel, 0, 1.0, 0, 0.05));
  for (const side of [-1, 1]) g.add(box(0.13, 0.3, 0.13, steel, side * 0.165, 1.2, 0, 0.04));
  return g;
}

/** A phone-shaped frame with the common parts fitted: the template, and with two panels added, Nell's app. */
export const APP = { w: 1.3, h: 1.62 };
function frame() {
  const face = board(
    APP.w,
    APP.h,
    (g, w, h) => {
      paper(g, w, h, "#ffffff");
      g.fillStyle = C.teal;
      g.fillRect(0, 0, w, 0.16);
      g.strokeStyle = "#9fb4bb";
      g.setLineDash([0.05, 0.04]);
      g.lineWidth = 0.014;
      g.strokeRect(0.1, 0.25, w - 0.2, 0.83);
      words(g, "your app\ngoes here", w / 2, 0.62, 0.17, { align: "center", fill: "#8aa0a8" });
      ["Sign-in", "Database", "Payments"].forEach((name, i) => {
        const x = 0.08 + i * 0.385;
        g.fillStyle = [C.denim, C.plum, C.green][i];
        g.beginPath();
        g.roundRect(x, 1.16, 0.37, 0.38, 0.05);
        g.fill();
        words(g, name, x + 0.185, 1.32, 0.085, sans(800, "#fff", { align: "center", fit: 0.33 }));
        words(g, "✓", x + 0.185, 1.47, 0.13, sans(800, "#fff", { align: "center" }));
      });
    },
    { depth: 0.1, px: 420, glow: 0.2 },
  );
  return group(at(face, 0, APP.h / 2 + 0.02, 0), box(APP.w + 0.1, 0.07, 0.16, mat(C.teal), 0, 0.02, 0));
}
const JOBS = [
  ["Mill St 4", "Jan 3"],
  ["Ortiz", "Jan 9"],
  ["Vale Rd", "Feb 2"],
];
function panels() {
  const draw = (state) => (g, w, h) => {
    paper(g, w, h, state === "stuck" ? "#f7ded8" : "#fff8e6");
    g.fillStyle = state === "stuck" ? C.red : C.yellow;
    g.fillRect(0, 0, w, 0.13);
    words(
      g,
      state === "stuck" ? "Not answering" : "Who's due?",
      0.06,
      0.1,
      0.105,
      sans(800, state === "stuck" ? "#fff" : C.ink),
    );
    if (state === "stuck") return;
    JOBS.forEach(([who, when], i) => {
      words(g, who, 0.06, 0.25 + i * 0.12, 0.11, sans(600, C.ink));
      words(g, when, w - 0.06, 0.25 + i * 0.12, 0.11, sans(700, C.teal, { align: "right" }));
    });
  };
  const list = (state) => board(1.12, 0.55, draw(state), { depth: 0.05, px: 420, glow: 0.22 });
  const jobs = group(list("ok"), list("stuck"));
  jobs.children[1].visible = false;
  const next = group(
    board(
      1.12,
      0.26,
      (g, w, h) => {
        paper(g, w, h, C.green);
        words(g, "Next: Mill St 4", w / 2, 0.175, 0.13, sans(800, "#fff", { align: "center" }));
      },
      { depth: 0.05, px: 420, glow: 0.22 },
    ),
  );
  return { jobs, next };
}

/* ---------- the shed ---------- */

function shed(w) {
  const { front, back, half, door, hooks } = P.shed;
  const planks = (repeat) => new THREE.MeshStandardMaterial({ map: wood("#b23c30", 51, 7, repeat), roughness: 0.8 });
  const inside = new THREE.MeshStandardMaterial({ map: wood("#d6a56c", 52, 6, [2, 1]), roughness: 0.85 });
  const white = mat("#fbeed3");
  const eaves = 3.4;
  const deep = front - back;
  const g = new THREE.Group();
  g.add(box(half * 2, eaves, 0.2, planks([2, 1]), 0, eaves / 2, back + 0.1, 0.01));
  for (const side of [-1, 1]) {
    g.add(box(0.2, eaves, deep - 0.4, planks([1.4, 1]), side * (half - 0.1), eaves / 2, (front + back) / 2, 0.01));
    // The front wall leaves a hole for the window.
    const mid = (side * (door + half)) / 2;
    const wide = half - door;
    const edge = (x) => side * x;
    g.add(
      box(wide, 1.25, 0.2, planks([0.7, 0.37]), mid, 0.625, front - 0.1, 0.01),
      box(wide, eaves - 2.5, 0.2, planks([0.7, 0.27]), mid, (eaves + 2.5) / 2, front - 0.1, 0.01),
      box(1, 1.25, 0.2, planks([0.22, 0.37]), edge(door + 0.5), 1.875, front - 0.1, 0.01),
      box(0.8, 1.25, 0.2, planks([0.18, 0.37]), edge(half - 0.4), 1.875, front - 0.1, 0.01),
    );
    const glow = new THREE.MeshStandardMaterial({
      color: "#46525f",
      emissive: "#ffc163",
      emissiveIntensity: 0,
      roughness: 0.3,
      transparent: true,
      opacity: 0.85,
    });
    w.lit.push(glow);
    const wx = edge((door + 1 + half - 0.8) / 2);
    const ww = half - 0.8 - door - 1;
    g.add(
      box(ww, 1.25, 0.04, glow, wx, 1.875, front - 0.1, 0.01),
      box(ww + 0.2, 0.1, 0.1, white, wx, 1.2, front + 0.05),
      box(ww + 0.2, 0.1, 0.1, white, wx, 2.55, front + 0.05),
      box(0.06, 1.25, 0.06, white, wx, 1.875, front + 0.02),
      box(ww, 0.06, 0.06, white, wx, 1.875, front + 0.02),
    );
    for (const e of [-1, 1]) g.add(box(0.1, 1.4, 0.1, white, wx + e * (ww / 2 + 0.05), 1.875, front + 0.05));
    g.add(box(0.14, 3.05, 0.1, white, side * (door + 0.08), 1.52, front + 0.05));
  }
  g.add(box(door * 2, eaves - 2.95, 0.2, planks([0.6, 0.15]), 0, (eaves + 2.95) / 2, front - 0.1, 0.01));
  g.add(box(door * 2 + 0.3, 0.14, 0.1, white, 0, 3.02, front + 0.05));
  const rise = 2.3;
  const gable = new THREE.Shape([new THREE.Vector2(-half, 0), new THREE.Vector2(0, rise), new THREE.Vector2(half, 0)]);
  for (const z of [front - 0.2, back]) {
    const geometry = new THREE.ExtrudeGeometry(gable, { depth: 0.2, bevelEnabled: false });
    const uv = geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 4, uv.getY(i) / 3.4);
    g.add(mesh(geometry, planks([1, 1]), 0, eaves, z));
  }
  const slope = Math.atan2(rise, half);
  const run = Math.hypot(rise, half) + 0.6;
  const tiles = new THREE.MeshStandardMaterial({ map: wood("#3f5560", 61, 9, [1, 2]), roughness: 0.8 });
  for (const side of [-1, 1]) {
    const slab = box(
      run,
      0.16,
      deep + 0.9,
      tiles,
      side * (half / 2 + 0.26),
      eaves + rise / 2 - 0.03,
      (front + back) / 2 + 0.05,
      0.02,
    );
    slab.rotation.z = -side * slope;
    g.add(slab);
  }
  g.add(box(0.3, 0.16, deep + 1, mat("#2f4049"), 0, eaves + rise + 0.22, (front + back) / 2 + 0.05));
  // Its name, over the door.
  const name = board(
    4.3,
    0.98,
    (c, cw, ch) => {
      paper(c, cw, ch, "#fff6df");
      c.strokeStyle = C.ink;
      c.lineWidth = 0.05;
      c.strokeRect(0.07, 0.07, cw - 0.14, ch - 0.14);
      words(c, "AUTOSHED", cw / 2, 0.76, 0.74, sans(800, C.ink, { align: "center", fit: 3.85 }));
    },
    { depth: 0.1, glow: 0.16, px: 300 },
  );
  g.add(at(name, 0, 4.12, front + 0.06));
  const floor = box(
    half * 2 - 0.4,
    0.1,
    deep - 0.4,
    new THREE.MeshStandardMaterial({ map: wood("#c08a55", 21, 5, [2, 1]), roughness: 0.75 }),
    0,
    -0.055,
    (front + back) / 2,
    0.01,
  );
  g.add(floor, box(half * 2 - 0.44, eaves - 0.1, 0.04, inside, 0, eaves / 2, back + 0.23, 0.01));

  // The tool wall: every tool has its own painted outline, so a missing one shows.
  const wall = board(
    8.3,
    2.5,
    (c, cw, ch) => {
      paper(c, cw, ch, "#e9d3a4");
      c.fillStyle = "rgba(90,60,30,.28)";
      for (let x = 0.1; x < cw; x += 0.16) for (let y = 0.1; y < ch; y += 0.16) c.fillRect(x, y, 0.022, 0.022);
      // The drawing's y runs down; a tool's foot is at floor + 1.12.
      const slot = (x, label, draw) => {
        c.save();
        c.translate(cw / 2 + x, 2.95 - 1.12);
        c.scale(1, -1);
        c.fillStyle = c.strokeStyle = "#35505a";
        draw();
        c.restore();
        words(c, label, cw / 2 + x, 2.95 - 0.8, 0.2, { align: "center", fill: "#4b3420" });
      };
      const { slots } = P;
      slot(slots.hammer, "hammer", () => (c.fillRect(-0.09, -0.02, 0.18, 1.2), c.fillRect(-0.39, 1.06, 0.78, 0.36)));
      slot(
        slots.glass,
        "magnifying\nglass",
        () => (c.fillRect(-0.1, -0.02, 0.2, 0.7), c.beginPath(), c.arc(0, 1.02, 0.49, 0, 7), c.fill()),
      );
      slot(slots.stick, "measuring\nstick", () => c.fillRect(-0.44, 0.02, 0.88, 1.52));
      slot(slots.lantern, "lantern", () => (c.fillRect(-0.08, -0.02, 0.16, 0.6), c.fillRect(-0.31, 0.48, 0.62, 0.76)));
      slot(slots.wrench, "wrench", () => (c.fillRect(-0.11, -0.02, 0.22, 0.95), c.fillRect(-0.27, 0.88, 0.54, 0.5)));
      slot(slots.template, "template", () => c.fillRect(-0.72, -0.05, 1.44, 1.72));
    },
    { depth: 0.05, px: 200 },
  );
  g.add(at(wall, 0, 1.7, back + 0.28));
  for (const [tool, x] of Object.entries(P.slots)) {
    // A bracket out of the board, just under the tool's foot.
    const y = tool === "template" ? 1.03 : 1.06;
    g.add(box(0.3, 0.05, hooks + 8.72, brass(), x, y, (hooks - 8.68) / 2, 0.01));
  }
  // Shelves of small parts along the sides, clear of the way in.
  const partColours = [C.red, C.yellow, C.teal, C.plum, C.denim, C.green];
  for (const side of [-1, 1]) {
    for (const y of [0.9, 1.7, 2.5]) {
      g.add(box(0.34, 0.06, 3, mat(C.walnut), side * 4.1, y, -5.6));
      for (let i = 0; i < 7; i++)
        g.add(
          box(
            0.24,
            0.24,
            0.28,
            mat(partColours[((i * 5 + y * 10 + (side > 0 ? 2 : 0)) % 6) | 0]),
            side * 4.1,
            y + 0.155,
            -6.85 + i * 0.42,
          ),
        );
    }
  }
  const glow = new THREE.MeshStandardMaterial({ color: "#fff0c8", emissive: "#ffcf7a", emissiveIntensity: 2 });
  g.add(
    cyl(0.02, 0.02, 1.6, mat(C.ink), 0, 4.4, -5.6, 8),
    mesh(
      new THREE.CylinderGeometry(0.12, 0.5, 0.32, 36, 1, true),
      mat("#1f4a4f", { side: 2, roughness: 0.4 }),
      0,
      3.6,
      -5.6,
    ),
    ball(0.16, glow, 0, 3.5, -5.6),
  );
  const light = new THREE.PointLight("#ffc987", 0, 13, 1.5);
  light.position.set(0, 3.25, -5.6);
  const fill = new THREE.PointLight("#ffd9a8", 9, 9, 1.4);
  fill.position.set(0, 2.7, -5.2);
  g.add(light, fill);
  w.lamps.push({ light, glow });

  const leaves = [-1, 1].map((side) => {
    const leaf = new THREE.Group();
    const wide = door - 0.03;
    leaf.add(box(wide, 2.88, 0.1, planks([0.3, 1]), (-side * wide) / 2, 1.46, -0.09, 0.02));
    for (const y of [0.35, 1.45, 2.6]) leaf.add(box(wide - 0.1, 0.14, 0.04, white, (-side * wide) / 2, y, -0.02, 0.01));
    leaf.add(ball(0.07, brass(), -side * (wide - 0.16), 1.25, 0.06));
    leaf.position.set(side * door, 0, front + 0.27); // hinged on its outer face, so it swings right round clear of the trim
    return leaf;
  });
  return { building: g, leaves };
}

/* ---------- the three doors, and fences ---------- */

/** Faces +z, hinged on the left, and swings away from whoever comes. */
function gate({ number, label, colour, width = 2.6, height = 2.75 }) {
  const stone = mat("#efe2c4");
  const post = 0.34;
  const g = new THREE.Group();
  for (const side of [-1, 1])
    g.add(box(post, height + 0.3, 0.42, stone, side * (width / 2 + post / 2), (height + 0.3) / 2, 0, 0.04));
  g.add(box(width + post * 2 + 0.3, 0.34, 0.56, stone, 0, height + 0.46, 0, 0.05));
  const sign = board(
    width * 0.94,
    0.78,
    (c, cw, ch) => {
      paper(c, cw, ch, colour);
      c.fillStyle = C.paper;
      c.beginPath();
      c.arc(0.45, ch / 2, 0.29, 0, 7);
      c.fill();
      words(c, String(number), 0.45, ch / 2 + 0.17, 0.46, sans(800, colour, { align: "center" }));
      words(c, label, 0.88, ch / 2 + 0.17, 0.5, sans(800, C.paper, { fit: cw - 1.05 }));
    },
    { glow: 0.2 },
  );
  g.add(at(sign, 0, height + 1.04, 0));
  const leaf = new THREE.Group();
  const wide = width - 0.05;
  const hinge = 0.21; // it hangs from the back of its post, so it opens past square without going into it
  const face = own(mat(colour, { roughness: 0.55 }));
  leaf.add(box(wide, height - 0.05, 0.14, face, wide / 2, height / 2, hinge, 0.03));
  for (const y of [height * 0.28, height * 0.72])
    leaf.add(box(wide - 0.4, height * 0.34, 0.04, mat(colour, { roughness: 0.4 }), wide / 2, y, hinge + 0.08, 0.02));
  const plate = mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.03, 32).rotateX(Math.PI / 2),
    brass(),
    wide - 0.3,
    1.2,
    hinge + 0.115,
  );
  const hole = mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.01, 24).rotateX(Math.PI / 2),
    mat("#17120c"),
    wide - 0.3,
    1.2,
    hinge + 0.135,
  );
  leaf.add(plate, hole);
  leaf.position.set(-width / 2 + 0.025, 0, -hinge);
  return { posts: g, leaf, sign, keyhole: new THREE.Vector3(width / 2 - 0.325, 1.2, 0.14) };
}

function fence(x0, z0, x1, z1) {
  const length = Math.hypot(x1 - x0, z1 - z0);
  const white = mat("#fdf4df");
  const g = new THREE.Group();
  const count = Math.max(2, Math.round(length / 0.36));
  for (let i = 0; i < count; i++) g.add(box(0.2, 1.05, 0.06, white, ((i + 0.5) / count) * length, 0.55, 0.05, 0.03));
  for (const y of [0.3, 0.82]) g.add(box(length, 0.09, 0.06, white, length / 2, y, -0.02, 0.02));
  g.position.set(x0, 0, z0);
  g.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
  return g;
}

/* ---------- the whole set ---------- */

export function build() {
  const scene = new THREE.Scene();
  const w = { scene, lit: [], lamps: [], solids: [], ground: [] };
  const rnd = random(5);
  const add = (object) => (scene.add(object), object);
  /** A named thing the overlap check looks at; `moves` for whatever the film moves. */
  const set = (name, object, moves = false) => {
    object.userData.name = name;
    w.solids.push({ name, object, moves });
    return add(object);
  };
  const mover = (name, object) => set(name, object, true);

  /* Ground: grass, paving in the yard, a road to the street. */
  const grass = new THREE.MeshStandardMaterial({ map: felt("#86a35c", 3, 1), roughness: 1 });
  grass.map.repeat.set(0.16, 0.16);
  const slab = (x0, x1, z0, z1, material, top, scale = 1) => {
    const geometry = new THREE.BoxGeometry(x1 - x0, 0.4, z1 - z0);
    const uv = geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (x1 - x0) * scale, uv.getY(i) * (z1 - z0) * scale);
    return add(mesh(geometry, material, (x0 + x1) / 2, top - 0.2, (z0 + z1) / 2));
  };
  slab(-56, 54, -34, 34, grass, -0.03);
  add(box(110, 3.4, 46, mat("#ffffff", { map: wood("#6d452b", 9, 1, [5, 1]) }), -1, -2.14, -11, 0.05));
  const bench = add(
    mesh(
      new THREE.PlaneGeometry(600, 300).rotateX(-Math.PI / 2),
      mat("#ffffff", { map: wood("#3d2a20", 12, 5, [14, 9]), roughness: 0.6 }),
      0,
      -3.85,
      0,
    ),
  );
  bench.castShadow = false;
  const paving = new THREE.MeshStandardMaterial({ map: felt("#d9c19a", 8, 1), roughness: 0.95 });
  paving.map.repeat.set(0.2, 0.2);
  slab(-12.5, 15.5, -2.9, 4.5, paving, -0.012);
  slab(-12.2, -9.8, -10, -2.9, paving, -0.012);
  slab(12.8, 15.2, -12.2, -2.9, paving, -0.012);
  slab(6.5, 44, -14.1, -11.9, paving, -0.011);
  const town = new THREE.MeshStandardMaterial({ map: felt("#cdb58e", 9, 1), roughness: 0.95 });
  town.map.repeat.set(0.2, 0.2);
  slab(-46, -27, 1.4, 4.4, town, -0.012);

  w.ground.push(...scene.children);

  /* The shed and its tools. */
  const { building, leaves } = shed(w);
  set("shed", building);
  w.shedDoor = leaves.map((leaf, i) => mover(`shed door ${i ? "right" : "left"}`, leaf));
  w.tools = {
    hammer: hammer(),
    glass: magnifier(),
    stick: stick(),
    lantern: lantern(),
    wrench: wrench(),
    template: frame(),
  };
  for (const [name, tool] of Object.entries(w.tools))
    mover(name === "glass" ? "magnifying glass" : name === "stick" ? "measuring stick" : name, tool);

  /* Fences and doors. */
  const { door1, door2, door3, track } = P;
  const gap = 1.3 + 0.34;
  for (const [i, line] of [
    [-20, -3, door1 - gap, -3],
    [door1 + gap, -3, -4.6, -3],
    [4.6, -3, door2 - gap, -3],
    [door2 + gap, -3, door3 - 0.1, -3],
    [door3, -3.1, door3, track + 1.6 + 0.34],
    [door3, track - 1.6 - 0.34, door3, -18],
    [-20, -18, -20, -3],
    [-20, -18, 46, -18],
  ].entries())
    set(`fence ${i + 1}`, fence(...line));
  w.gates = [
    { number: 1, label: "Test?", colour: "#3a7d8c" },
    { number: 2, label: "Build?", colour: "#c4703a" },
    { number: 3, label: "Launch?", colour: "#a83a35", width: 3.2, height: 3.3 },
  ].map((spec, i) => {
    const { posts, leaf, sign, keyhole } = gate(spec);
    const place = [
      [door1, 0, -3],
      [door2, 0, -3],
      [door3, 0, track],
    ][i];
    const turn = i === 2 ? -Math.PI / 2 : 0;
    for (const part of [posts, leaf]) part.rotation.y = turn;
    leaf.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), turn).add(new THREE.Vector3(...place));
    posts.position.set(...place);
    keyhole.applyAxisAngle(new THREE.Vector3(0, 1, 0), turn).add(new THREE.Vector3(...place));
    set(`door ${spec.number} frame`, posts);
    mover(`door ${spec.number}`, leaf);
    return { leaf, sign, keyhole, turn };
  });

  /* The yard: a noticeboard, the critic's table, the crate of dropped ideas, Zach's post. */
  const [nx, nz] = P.notices;
  const cork = board(
    4.1,
    1.95,
    (g, cw, ch) => {
      paper(g, cw, ch, "#c99a62");
      g.fillStyle = "rgba(80,45,15,.18)";
      for (let i = 0; i < 900; i++) g.fillRect(rnd() * cw, rnd() * ch, 0.02, 0.02);
    },
    { depth: 0.1, px: 200 },
  );
  const heading = board(
    4.1,
    0.4,
    (g, cw, ch) => {
      paper(g, cw, ch, C.teal);
      words(
        g,
        "What sweeps say: forums and reviews",
        cw / 2,
        0.285,
        0.25,
        sans(700, C.paper, { align: "center", fit: 3.8 }),
      );
    },
    { glow: 0.15 },
  );
  set(
    "noticeboard",
    group(
      at(cork, 0, 2.32, 0),
      at(heading, 0, 3.53, 0),
      ...[-1.95, 1.95].map((x) => box(0.16, 3.75, 0.16, mat(C.walnut), x, 1.87, -0.14)),
      box(4.1, 0.08, 0.5, mat(C.walnut), 0, 0.32, 0.12),
      ...[-1.7, 1.7].map((x) => box(0.1, 0.28, 0.4, mat(C.walnut), x, 0.14, 0.1)),
    ),
  ).position.set(nx, 0, nz);
  // Pinned slips; three of them say the same thing in other words.
  const NOTES = [
    ["FORUM", "How do you keep\ntrack of who's due?", 1],
    ["REVIEW", "Good vans.\nNo parking.", 0],
    ["FORUM", "Best brush for\na bent flue?", 0],
    ["REVIEW", "Nobody rang to say\nmine was due", 2],
    ["FORUM", "Anyone sell\nused ladders?", 0],
    ["", "", 3],
    ["REVIEW", "Lovely clean\nhearth after!", 0],
    ["FORUM", "Gulls again.\nIdeas?", 0],
  ];
  const slip = (kind, text, lit) =>
    board(
      0.9,
      0.8,
      (g, cw, ch) => {
        paper(g, cw, ch, lit ? "#ffe169" : ["#fff3c9", "#ffe0cf", "#dcecef"][text.length % 3]);
        if (kind) words(g, kind, 0.07, 0.17, 0.1, sans(800, C.teal));
        words(g, text, 0.07, kind ? 0.38 : 0.36, 0.17, { fit: cw - 0.14 });
      },
      { depth: 0.012, px: 360, glow: lit ? 0.35 : 0.08 },
    );
  const NELL_SLIP = "Mill St 4\ndue... when?";
  w.notes = NOTES.map(([kind, text, same], i) => {
    const x = nx - 1.5 + (i % 4);
    const y = 2.76 - Math.floor(i / 4) * 0.9;
    const pin = [x, y, nz + 0.062];
    const turn = (rnd() - 0.5) * 0.08;
    if (same === 3) return { same, pin, turn };
    const note = group(slip(kind, text, false), slip(kind, text, true), ball(0.035, mat(C.red), 0, 0.33, 0.03));
    note.children[1].visible = false;
    note.position.set(...pin);
    note.rotation.z = turn;
    mover(`note ${i + 1}`, note);
    return { same, pin, turn, note };
  });

  const { table, crate, post } = P;
  const top = mat("#ffffff", { map: wood("#a06a3e", 44, 2, [1, 0.3]) });
  set(
    "critic's table",
    group(
      box(4.9, 0.1, 0.95, top, table, 0.75, -1.15),
      ...[-2.3, 2.3].flatMap((x) => [-1.5, -0.8].map((z) => box(0.12, 0.7, 0.12, top, table + x, 0.35, z))),
    ),
  );
  const slats = mat("#ffffff", { map: wood("#8a5a38", 31, 3, [1, 1]) });
  const crateSign = at(
    board(
      1.2,
      0.34,
      (g, cw, ch) => {
        paper(g, cw, ch);
        words(g, "DROPPED", cw / 2, 0.25, 0.23, sans(800, C.red, { align: "center" }));
      },
      { depth: 0.02, glow: 0.1 },
    ),
    0,
    0.42,
    0.63,
  );
  set(
    "crate of dropped ideas",
    at(
      group(
        box(1.5, 0.08, 1.2, slats, 0, 0.04, 0),
        box(1.5, 0.74, 0.06, slats, 0, 0.45, 0.58),
        box(1.5, 0.74, 0.06, slats, 0, 0.45, -0.58),
        box(0.06, 0.74, 1.1, slats, -0.72, 0.45, 0),
        box(0.06, 0.74, 1.1, slats, 0.72, 0.45, 0),
        crateSign,
      ),
      crate,
      0,
      -1.15,
    ),
  );
  const idea = (...args) => {
    const card = ideaCard(...args);
    card.scale.setScalar(0.6);
    return card;
  };
  w.ideas = {
    nell: mover(
      "Nell's idea card",
      idea("Who's due\nthis year?", "due", C.red, [
        ["forum", "Mar 12"],
        ["review", "May 3"],
        ["Nell", "Jun 20"],
      ]),
    ),
    soot: mover("weak idea card", idea("Soot color\nchart", "soot", C.plum, [["forum", "Jan 9"]])),
  };
  for (const [i, [title, kind, date]] of [
    ["Ladder\nswap club", "ladder", "Feb 2"],
    ["Chimney\nquiz", "soot", "Apr 8"],
  ].entries()) {
    const old = idea(title, kind, "#8a8f99", [["forum", date]]);
    old.rotation.z = -Math.PI / 2 + (i ? 0.03 : -0.03);
    old.position.set(crate - 0.48 + i * 0.02, 0.84, -1.52 + i * 0.2);
    set(`dropped card ${i + 1}`, old);
  }
  // Zach's own mark on it, when he says yes to a test.
  const yes = at(
    board(
      1.35,
      0.42,
      (g, cw, ch) => {
        paper(g, cw, ch, "#eef9ef");
        g.strokeStyle = C.green;
        g.lineWidth = 0.05;
        g.strokeRect(0.05, 0.05, cw - 0.1, ch - 0.1);
        words(g, "TEST IT", cw / 2, 0.3, 0.27, sans(800, C.green, { align: "center" }));
      },
      { depth: 0.02, glow: 0.12 },
    ),
    0.4,
    1.36,
    0.075,
  );
  yes.visible = false;
  w.ideas.nell.add(yes);
  w.ideas.nell.yes = yes;
  // The scout's findings fly from the slips to the card: a source with its date.
  w.findings = [
    ["forum", "Mar 12"],
    ["review", "May 3"],
    ["Nell", "Jun 20"],
  ].map(([name, date], i) => {
    const strip = board(
      0.9,
      0.1,
      (g, cw, ch) => {
        paper(g, cw, ch, "#cfe6ea");
        words(g, `${name}, ${date}`, 0.1, 0.078, 0.095, sans(700, C.ink));
      },
      { depth: 0.012, px: 500, glow: 0.2 },
    );
    return mover(`source strip ${i + 1}`, strip);
  });

  const TRADES = [
    ["Clock menders", C.denim],
    ["Chimney sweeps", C.red],
    ["Piano tuners", C.green],
  ];
  w.trades = TRADES.map(([text, colour], i) => {
    const draw = (lit) => (g, cw, ch) => {
      paper(g, cw, ch, lit ? "#ffe9a3" : C.paper);
      g.fillStyle = colour;
      g.fillRect(0, 0, 0.12, ch);
      words(g, text, 0.2, 0.33, 0.3, sans(700, C.ink, { fit: cw - 0.5 }));
    };
    const sign = group(
      board(1.9, 0.48, draw(false), { px: 300 }),
      board(1.9, 0.48, draw(true), { px: 300, glow: 0.3 }),
      ball(0.07, lampGlow(), 0.82, 0, 0.06),
    );
    sign.children[1].visible = false;
    return Object.assign(mover(`trade sign ${i + 1}`, at(sign, post[0], 2.55 - i * 0.56, post[1] + 0.12)), {
      lamp: sign.children[2],
    });
  });
  const bellBrass = brass();
  const bell = group(
    mesh(
      new THREE.LatheGeometry(
        [
          [0, 0.34],
          [0.1, 0.33],
          [0.17, 0.2],
          [0.2, 0.06],
          [0.27, 0],
        ].map(([x, y]) => new THREE.Vector2(x, y)),
        32,
      ),
      bellBrass,
    ),
    ball(0.06, bellBrass, 0, 0, 0),
  );
  bell.position.y = -0.4;
  w.bell = mover("bell", at(group(bell), post[0] + 0.5, 3.34, post[1]));
  set(
    "Zach's post",
    at(
      group(
        box(0.14, 3.5, 0.14, mat(C.walnut), 0, 1.75, 0),
        box(0.75, 0.09, 0.1, mat(C.walnut), 0.34, 3.42, 0),
        box(0.6, 0.1, 0.6, mat(C.walnut), 0, 0.05, 0),
      ),
      post[0],
      0,
      post[1],
    ),
  );
  // The scout goes by its own clock, on the shed's wall: no one sends it.
  const dial = board(
    1.15,
    1.5,
    (g, cw, ch) => {
      paper(g, cw, ch);
      g.fillStyle = C.teal;
      g.fillRect(0, 0, cw, 0.34);
      words(g, "Scout: 9:00", cw / 2, 0.25, 0.22, sans(800, "#fff", { align: "center", fit: 1.03 }));
      g.fillStyle = "#fffdf5";
      g.beginPath();
      g.arc(cw / 2, 0.92, 0.5, 0, 7);
      g.fill();
      g.strokeStyle = C.ink;
      g.lineWidth = 0.035;
      g.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        const nine = i === 9;
        g.strokeStyle = nine ? C.teal : C.ink;
        g.lineWidth = nine ? 0.09 : 0.03;
        g.beginPath();
        g.moveTo(cw / 2 + Math.sin(a) * (nine ? 0.33 : 0.39), 0.92 - Math.cos(a) * (nine ? 0.33 : 0.39));
        g.lineTo(cw / 2 + Math.sin(a) * 0.45, 0.92 - Math.cos(a) * 0.45);
        g.stroke();
      }
    },
    { depth: 0.06, px: 320, glow: 0.12 },
  );
  // It points left, at the nine, when its own turn is nought.
  const clockHand = at(group(box(0.34, 0.05, 0.02, mat(C.red), -0.15, 0, 0)), 0, -0.17, 0.05);
  const clockLamp = ball(0.07, lampGlow(), 0.47, 0.32, 0.05);
  w.clock = Object.assign(mover("scout's clock", at(group(dial, clockHand, clockLamp), 2.55, 2.55, P.shed.front + 0.11)), {
    hand: clockHand,
    lamp: clockLamp,
  });

  // What passes over the bench in the evening: a report, a letter the agent answers, one it hands on.
  const deskCard = (name, colour, title, text, extra) => {
    const face = board(
      0.94,
      0.7,
      (g, cw, ch) => {
        paper(g, cw, ch);
        g.fillStyle = colour;
        g.fillRect(0, 0, cw, 0.17);
        words(g, title, 0.06, 0.125, 0.115, sans(800, "#fff"));
        words(g, text, 0.06, 0.34, 0.15, sans(700, C.ink, { fit: cw - 0.12 }));
        extra?.(g, cw, ch);
      },
      { depth: 0.025, px: 500, glow: 0.18 },
    );
    return mover(name, group(face));
  };
  w.report = deskCard("report card", C.green, "Report", "Nell's list jammed.\nCause found, fixed.", (g) => {
    for (let i = 0; i < 5; i++) {
      g.fillStyle = C.good;
      g.beginPath();
      g.arc(0.32 + i * 0.13, 0.605, 0.045, 0, 7);
      g.fill();
    }
  });
  w.question = deskCard("support letter", C.denim, "Support mail", "How do I\nadd a job?");
  w.refund = deskCard("refund letter", C.red, "Support mail", "Can I have\nmy money back?");
  const answered = at(
    board(
      0.46,
      0.13,
      (g, cw, ch) => {
        paper(g, cw, ch, C.green);
        words(g, "Answered", cw / 2, 0.095, 0.085, sans(800, "#fff", { align: "center" }));
      },
      { depth: 0.012, px: 500, glow: 0.2 },
    ),
    0.2,
    -0.265,
    0.02,
  );
  w.question.add(answered);
  w.question.tick = answered;

  // Bulbs run from the street along the fences to the bell.
  w.bulbs = [];
  const string = [
    [P.app + 1.86, 2.8, track - 0.56],
    [door3, 4.08, track - 1.9],
    [door3, 4.08, track + 1.9],
    [door3 + 0.02, 1.5, track + 2.2],
    [door3 + 0.02, 1.5, -3.1],
    [door2 + 2.1, 1.5, -2.95],
    [door2 + 1.9, 4.05, -2.95],
    [door2 - 1.9, 4.05, -2.95],
    [door2 - 2.1, 1.5, -2.95],
    [5, 1.5, -2.95],
    [post[0] + 0.6, 3.6, post[1]],
  ];
  const wire = mat("#2b2f3a");
  const cable = new THREE.Group();
  for (let i = 1; i < string.length; i++) {
    const [a, b] = [string[i - 1], string[i]].map((p) => new THREE.Vector3(...p));
    const length = a.distanceTo(b);
    const piece = cyl(0.012, 0.012, length, wire, 0, 0, 0, 6);
    piece.position.copy(a).lerp(b, 0.5);
    piece.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    cable.add(piece);
    const count = Math.max(1, Math.round(length / 1.05));
    for (let n = 0; n < count; n++) {
      const p = a.clone().lerp(b, n / count);
      const bulb = ball(0.09, lampGlow(), p.x, p.y - 0.08, p.z);
      cable.add(bulb);
      w.bulbs.push(bulb);
    }
  }
  set("string of bulbs", cable);

  /* People and agents. */
  w.nell = mover("Nell", peg({ body: "#343a48", hat: "#1c2029", scarf: C.red }));
  w.zach = mover("Zach", peg({ body: "#e9e2d4", hair: "#5a3b26", apron: C.denim }));
  w.key = mover("key", makeKey());
  const agent = (name, colour, extra) => {
    const a = mover(name, beetle(colour, extra));
    // Two arms that stretch to whatever the agent holds.
    a.arms = [-1, 1].map((side) => {
      const rod = mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 1, 12),
        mat("#2d3340", { metalness: 0.5, roughness: 0.4 }),
      );
      const hand = ball(0.085, enamel(colour), 0, 0, 0);
      const shoulder = ball(0.09, brass(), 0.12, 0.66, side * 0.47);
      a.add(rod, hand, shoulder);
      rod.userData.part = hand.userData.part = "arm";
      return { rod, hand, from: shoulder.position.clone(), rest: new THREE.Vector3(0.5, 0.62, side * 0.62) };
    });
    return a;
  };
  w.agents = {
    scout: agent("scout", C.teal),
    critic: agent("critic", C.plum, glassesOn),
    builder: agent("yellow builder", C.yellow),
    mason: agent("orange builder", "#d9772f"),
    smith: agent("blue builder", C.denim),
    inspector: agent("inspector", C.green, (head, body) =>
      body.add(cyl(0.02, 0.02, 0.45, brass(), -0.4, 0.98, 0, 8), ball(0.1, lampGlow(), -0.4, 1.24, 0)),
    ),
  };

  /* Behind door 1: the test. */
  const page = board(
    2.7,
    1.9,
    (g, cw, ch) => {
      paper(g, cw, ch, "#ffffff");
      g.fillStyle = "#e6e9ee";
      g.fillRect(0, 0, cw, 0.18);
      for (let i = 0; i < 3; i++) {
        g.fillStyle = [C.red, C.yellow, C.green][i];
        g.beginPath();
        g.arc(0.12 + i * 0.13, 0.09, 0.04, 0, 7);
        g.fill();
      }
      words(g, "Never forget who's due", 0.16, 0.56, 0.29, sans(800, C.ink, { fit: 2.35 }));
      words(g, "For chimney sweeps who work alone", 0.16, 0.8, 0.15, sans(500, "#56606f", { fit: 2.3 }));
      g.fillStyle = C.teal;
      g.beginPath();
      g.roundRect(0.16, 1.02, 1.35, 0.36, 0.08);
      g.fill();
      words(g, "I'd use this", 0.835, 1.26, 0.19, sans(700, "#fff", { align: "center" }));
      icon(g, "due", 2.2, 1.35, 0.42);
    },
    { glow: 0.25 },
  );
  const leg = (x, lean) => {
    const l = box(0.09, 2.7, 0.09, mat(C.walnut), x, 1.35, -0.14);
    l.rotation.z = lean;
    return l;
  };
  set(
    "web page on its easel",
    at(
      group(
        at(page, 0, 1.75, 0),
        leg(-0.85, -0.12),
        leg(0.85, 0.12),
        box(2.2, 0.08, 0.3, mat(C.walnut), 0, 0.74, 0.02),
      ),
      -18.1,
      0,
      -14.2,
    ),
  );
  const desk = [-14.6, -11.6];
  w.desk = desk;
  set(
    "desk",
    at(
      group(
        box(2.7, 0.1, 1, top, 0, 0.8, 0),
        ...[-1.2, 1.2].flatMap((x) => [-0.38, 0.38].map((z) => box(0.12, 0.75, 0.12, top, x, 0.375, z))),
      ),
      desk[0],
      0,
      desk[1],
    ),
  );
  const envelope = (seed) => {
    const g = group(
      board(
        0.62,
        0.42,
        (c, cw, ch) => {
          paper(c, cw, ch, ["#fff8e6", "#fdeed6", "#eef4f2"][seed % 3]);
          c.strokeStyle = "#b99f74";
          c.lineWidth = 0.014;
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(cw / 2, ch * 0.55);
          c.lineTo(cw, 0);
          c.stroke();
        },
        { depth: 0.05, px: 200, glow: 0.12 },
      ),
    );
    return g;
  };
  w.letters = Array.from({ length: 4 }, (_, i) => {
    const letter = envelope(i);
    return mover(`note out ${i + 1}`, letter);
  });
  // What Zach approves before any note goes: one card, leaning back on a wedge.
  const LEAN = 0.5;
  const [limitsWide, limitsHigh] = [1.1, 0.86];
  const limitsFace = board(
    limitsWide,
    limitsHigh,
    (g, cw, ch) => {
      paper(g, cw, ch);
      g.fillStyle = C.denim;
      g.fillRect(0, 0, cw, 0.2);
      words(g, "Outreach limits", 0.07, 0.145, 0.13, sans(800, "#fff"));
      [
        ["Who", "sweeps only"],
        ["How many", "40 notes"],
        ["Says", "this letter"],
      ].forEach(([what, is], i) => {
        words(g, what, 0.07, 0.34 + i * 0.135, 0.095, sans(800, C.denim));
        words(g, is, 0.58, 0.34 + i * 0.135, 0.095, sans(700, C.ink, { fit: 0.48 }));
      });
    },
    { depth: 0.03, px: 500, glow: 0.15 },
  );
  const limitsSeal = board(
    0.52,
    0.17,
    (g, cw, ch) => {
      paper(g, cw, ch, "#eef9ef");
      g.strokeStyle = C.green;
      g.lineWidth = 0.025;
      g.strokeRect(0.02, 0.02, cw - 0.04, ch - 0.04);
      words(g, "APPROVED", cw / 2, 0.118, 0.09, sans(800, C.green, { align: "center" }));
    },
    { depth: 0.008, px: 600, glow: 0.15 },
  );
  at(limitsSeal, 0.24, -limitsHigh / 2 + 0.11, 0.02);
  // Turned from upright to nearly flat, its lower edge on the desk.
  const limitsCard = group(limitsFace, limitsSeal);
  limitsCard.rotation.x = -(Math.PI / 2 - LEAN);
  limitsCard.position.set(0, (limitsHigh / 2) * Math.sin(LEAN) + 0.025, 0);
  w.limits = Object.assign(mover("limits card", group(limitsCard)), {
    seal: limitsSeal,
    sealAt: [
      0.24,
      limitsCard.position.y + (-limitsHigh / 2 + 0.11) * Math.sin(LEAN) + 0.02 * Math.cos(LEAN),
      (limitsHigh / 2 - 0.11) * Math.cos(LEAN) + 0.02 * Math.sin(LEAN),
    ],
  });
  w.stamp = mover(
    "stamp",
    group(
      cyl(0.14, 0.16, 0.12, mat(C.red), 0, 0.06, 0),
      cyl(0.05, 0.07, 0.26, mat(C.walnut), 0, 0.25, 0),
      ball(0.09, mat(C.walnut), 0, 0.42, 0),
    ),
  );
  w.shops = [-12.7, -10.6, -8.5, -6.5].map((x, i) => {
    const shop = house(
      1.55,
      1.35,
      1.5,
      ["#f1dcb4", "#c9d6c4", "#e8b48c", "#b9cbd6"][i],
      ["#a8432f", "#35616b", "#5c4a6b", "#8b5a35"][i],
      { seed: 30 + i, lit: w.lit },
    );
    set(`test shop ${i + 1}`, at(shop, x, 0, -15.6));
    return [x, 0, -15.6];
  });
  const pile = [-6.9, -11.3];
  w.pile = pile;
  set(
    "reply post",
    at(
      group(box(1.1, 0.1, 0.8, mat(C.walnut), 0.35, 0.05, 0), box(0.12, 2.2, 0.12, mat(C.walnut), -0.4, 1.1, -0.2)),
      pile[0],
      0,
      pile[1],
    ),
  );
  const mark = group(
    board(
      1.0,
      0.3,
      (g, cw, ch) => {
        paper(g, cw, ch, C.green);
        words(g, "Pass mark", cw / 2, 0.215, 0.19, sans(800, "#fff", { align: "center" }));
      },
      { depth: 0.05, glow: 0.2 },
    ),
    box(0.95, 0.035, 0.05, mat(C.red), 0.98, 0, 0),
    box(0.16, 0.16, 0.38, mat(C.walnut), 0, 0, -0.22),
  );
  w.mark = mover("pass mark", mark);
  w.replies = Array.from({ length: 13 }, (_, i) => {
    const reply = envelope(i + 1).rotateX(-Math.PI / 2);
    reply.scale.z = 2.4; // fat enough to count from across the plot
    return mover(`reply ${i + 1}`, reply);
  });

  /* Behind door 2: the bench, the wagon, the five checks. */
  set(
    "build bench",
    at(
      group(
        box(4.4, 0.1, 1, top, 0, 0.8, 0),
        ...[-2, 2].flatMap((x) => [-0.38, 0.38].map((z) => box(0.12, 0.75, 0.12, top, x, 0.375, z))),
        box(0.5, 0.3, 0.4, mat(C.plum), -1.6, 1.0, 0),
        box(0.4, 0.22, 0.4, mat(C.teal), -0.9, 0.96, 0.1),
        box(0.6, 0.16, 0.5, mat(C.red), 1.5, 0.93, 0),
      ),
      9.4,
      0,
      -16.3,
    ),
  );
  const cart = (name) => {
    const c = wagon();
    c.traverse((o) => o !== c && o.parent === c && (o.position.y -= 0.07));
    c.add(box(0.08, 0.75, 0.6, mat(C.walnut), -1.0, 0.72, 0));
    return mover(name, c);
  };
  w.appCart = cart("app wagon");
  w.app = mover("Nell's app", frame());
  const { jobs, next } = panels();
  w.jobs = mover("jobs panel", jobs);
  w.next = mover("next-job panel", next);
  w.fixCart = cart("fix wagon");
  w.fix = mover(
    "fix",
    group(
      board(
        1.12,
        0.62,
        (g, cw, ch) => {
          paper(g, cw, ch, "#dff3e2");
          g.fillStyle = C.green;
          g.fillRect(0, 0, 0.1, ch);
          words(g, "The fix:", 0.18, 0.22, 0.17, sans(800, C.green));
          words(g, "every job\nneeds a date", 0.18, 0.4, 0.17, sans(700, C.ink, { fit: 0.86 }));
        },
        { depth: 0.08, px: 400, glow: 0.25 },
      ),
    ),
  );
  w.arches = P.arches.map((x, i) => {
    const paint = mat("#f4ead2");
    const lamp = ball(0.17, lampGlow(), 0, 3.28, 1.12);
    const sign = board(
      1.24,
      0.42,
      (g, cw, ch) => {
        paper(g, cw, ch, C.ink);
        words(
          g,
          ["Types", "Style", "Tests", "Build", "Browser"][i],
          cw / 2,
          0.3,
          0.3,
          sans(700, C.paper, { align: "center", fit: 1.1 }),
        );
      },
      { glow: 0.25 },
    );
    set(
      `check ${i + 1}`,
      at(
        group(
          box(0.2, 2.95, 0.2, paint, 0, 1.475, 1.12),
          box(0.2, 2.95, 0.2, paint, 0, 1.475, -1.12),
          box(0.24, 0.2, 2.5, paint, 0, 3.03, 0),
          at(sign, 0, 2.66, 1.27),
          lamp,
        ),
        x,
        0,
        track,
      ),
    );
    return { x, lamp };
  });

  /* On the app once the agents have put it live. */
  w.live = group(
    at(
      board(
        0.62,
        0.26,
        (g, cw, ch) => {
          paper(g, cw, ch, C.green);
          words(g, "LIVE", cw / 2, 0.195, 0.19, sans(800, "#fff", { align: "center" }));
        },
        { depth: 0.05, px: 400, glow: 0.35 },
      ),
      0,
      0.2,
      0,
    ),
    box(0.05, 0.12, 0.04, mat(C.walnut), 0, 0.03, 0),
  );
  w.live.position.y = APP.h + 0.03;
  w.app.add(w.live);

  /* The street: a board with the four things the check looks at. */
  const status = board(
    1.75,
    1.95,
    (g, cw, ch) => {
      paper(g, cw, ch, C.ink);
      ["Answers", "Private pages", "Newest version", "Email works"].forEach((name, i) =>
        words(g, name, 0.5, 0.36 + i * 0.46, 0.2, sans(700, C.paper, { fit: 1.17 })),
      );
    },
    { depth: 0.08, px: 300, glow: 0.25 },
  );
  w.status = Array.from({ length: 4 }, (_, i) => ball(0.13, lampGlow(), -0.62, 2.37 - i * 0.46 + 0.05, 0.1));
  set(
    "status board",
    at(
      group(
        at(status, 0, 1.75, 0),
        box(0.12, 0.8, 0.12, mat(C.walnut), 0, 0.4, 0),
        box(0.8, 0.08, 0.5, mat(C.walnut), 0, 0.04, 0),
        ...w.status,
      ),
      P.app + 2.7,
      0,
      track - 0.5,
    ),
  );
  w.badJob = mover(
    "job with no date",
    group(
      board(
        0.98,
        0.3,
        (g, cw, ch) => {
          paper(g, cw, ch, "#fff3b8");
          words(g, "Mrs Plum", 0.06, 0.2, 0.17, { fill: C.ink, fit: 0.46 });
          words(g, "date?", cw - 0.05, 0.2, 0.16, sans(800, C.red, { align: "right", fit: 0.36 }));
        },
        { depth: 0.012, px: 420, glow: 0.3 },
      ),
    ),
  );

  /* Nell's corner: a line of paper slips, the big software. */
  const [lx0, lx1, lz] = P.line;
  set(
    "washing line",
    group(
      box(0.12, 2.5, 0.12, mat(C.walnut), lx0, 1.25, lz),
      box(0.12, 2.5, 0.12, mat(C.walnut), lx1, 1.25, lz),
      box(lx1 - lx0, 0.02, 0.02, mat(C.ink), (lx0 + lx1) / 2, 2.4, lz, 0.005),
    ),
  );
  w.slips = [
    ["Hale\nOct?", "#fff3b8"],
    ["Ortiz\ncall back", "#ffd9c7"],
    ["Mrs Plum\nasap", "#d5ecf0"],
    [NELL_SLIP, "#ffe9a8"],
    ["No. 9\nstove", "#fffaf0"],
  ].map(([text, tint], i) => {
    const sheet = board(
      0.86,
      0.72,
      (g, cw, ch) => {
        paper(g, cw, ch, tint);
        words(g, text, 0.08, 0.3, 0.25, { fit: cw - 0.16 });
      },
      { depth: 0.012, px: 300, glow: 0.05 },
    );
    sheet.position.y = -0.36;
    const hung = group(sheet, box(0.05, 0.12, 0.035, mat(C.oak), 0, -0.04, 0.03, 0.01));
    return Object.assign(mover(i === 3 ? "Nell's lost slip" : `job slip ${i + 1}`, hung), {
      home: [lx0 + 0.72 + i * 1.0, 2.385, lz],
      sheet,
      peg: hung.children[1],
    });
  });
  w.bigBox = mover(
    "big software box",
    group(
      box(4.4, 4.6, 2.2, mat("#7d8694", { roughness: 0.45 }), 0, 2.3, 0, 0.1),
      at(
        board(3.8, 2.1, (g, cw, ch) => {
          paper(g, cw, ch, "#2c3442");
          words(g, "BIG SOFTWARE", cw / 2, 0.5, 0.42, sans(800, "#fff", { align: "center" }));
          for (let i = 0; i < 24; i++) {
            g.fillStyle = ["#7f8ca3", "#5c6880", "#97a3b8"][i % 3];
            g.fillRect(0.22 + (i % 8) * 0.43, 0.76 + Math.floor(i / 8) * 0.42, 0.35, 0.32);
          }
        }),
        0,
        3.05,
        1.14,
      ),
      at(
        board(2.4, 0.72, (g, cw, ch) => {
          paper(g, cw, ch, C.yellow);
          words(g, "for bigger firms", cw / 2, 0.47, 0.31, sans(800, C.ink, { align: "center" }));
        }),
        0,
        1.2,
        1.14,
      ),
    ),
  );

  /* Houses, trees and smoke. */
  const walls = ["#f1dcb4", "#e8b48c", "#c9d6c4", "#e9c46a", "#d9cfc1", "#b9cbd6"];
  const roofs = ["#a8432f", "#5c4a6b", "#35616b", "#8b5a35"];
  const homes = [];
  const place = (x, z, seed) => {
    const r = random(seed);
    const home = at(
      house(2.5 + r() * 1.1, 2 + r() * 1.9, 2.6 + r() * 0.6, walls[Math.floor(r() * 6)], roofs[Math.floor(r() * 4)], {
        seed,
        lit: w.lit,
      }),
      x,
      0,
      z,
    );
    home.rotation.y = (r() - 0.5) * 0.2;
    set(`house ${homes.length + 1}`, home);
    homes.push(home);
  };
  set("Nell's house", at(house(3.9, 2.5, 3.2, "#f4e2bd", "#35616b", { seed: 42, lit: w.lit }), -38.4, 0, -5.2));
  homes.push(w.solids.at(-1).object);
  [
    [-47.5, -5.4],
    [-43.4, -5.8],
    [-33.4, -6.6],
    [-29.4, -5.6],
    [-46, -12],
    [-41, -12.4],
    [-36, -12],
    [-31, -12.6],
    [-26, -11],
    [-48, -19],
    [-42, -19.6],
    [-35, -19],
    [-28, -18.6],
    [-23.4, -20],
  ].forEach(([x, z], i) => place(x, z, 100 + i * 7));
  [
    [29.6, -20.6],
    [33.6, -21],
    [37.8, -20.4],
    [42, -21],
    [42.6, -14.6],
    [46.6, -17],
    [32, -27],
    [38, -27.4],
    [44, -27],
  ].forEach(([x, z], i) => place(x, z, 300 + i * 7));
  [
    [-17, -23],
    [-11, -24.6],
    [-4, -22.4],
    [3, -24],
    [10, -22.6],
    [17, -24.4],
    [23.4, -22.6],
  ].forEach(([x, z], i) => place(x, z, 500 + i * 11));
  const near = (x, z) => homes.some((h) => Math.hypot(h.position.x - x, h.position.z - z) < 3.4);
  let trees = 0;
  for (let i = 0; i < 110; i++) {
    const x = -50 + rnd() * 98;
    const z = -30 + rnd() * 25;
    if (near(x, z) || (x > -21.5 && z > -19.6) || (x < -29 && z > -8)) continue;
    set(`tree ${++trees}`, at(tree(0.75 + rnd() * 0.6, 900 + i), x, 0, z));
  }
  w.puffs = homes
    .filter((h, i) => h.top && i % 2 === 0)
    .flatMap((home, h) => {
      home.updateMatrixWorld(true);
      const base = home.localToWorld(home.top.clone());
      return Array.from({ length: 4 }, (_, i) => {
        const puff = mesh(
          new THREE.SphereGeometry(0.3, 20, 16),
          new THREE.MeshStandardMaterial({ color: "#fff7ea", roughness: 1, transparent: true, opacity: 0.8 }),
        );
        puff.castShadow = false;
        puff.userData.flat = true;
        return Object.assign(add(ghost(puff)), { base, phase: i / 4 + (h % 7) / 23 });
      });
    });

  w.sun = new THREE.DirectionalLight("#fff", 3);
  w.sun.castShadow = true;
  w.sun.shadow.mapSize.set(4096, 4096);
  Object.assign(w.sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 1, far: 140 });
  w.sun.shadow.bias = -0.0004;
  w.sun.shadow.normalBias = 0.03;
  w.sun.shadow.radius = 5;
  add(w.sun);
  add(w.sun.target);
  w.sky = new THREE.HemisphereLight("#fff", "#6b5038", 1);
  add(w.sky);
  return w;
}

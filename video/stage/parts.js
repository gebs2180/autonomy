/* The shapes the set is made of: textures drawn in code, wood, paper, pegs, beetles, houses. Nothing here moves. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const C = {
  ink: "#1d2433",
  paper: "#f6e9cd",
  brass: "#e0a63a",
  walnut: "#5b3a26",
  oak: "#c98f55",
  pine: "#e2b57c",
  teal: "#138a8c",
  plum: "#8b3f74",
  yellow: "#f4b22f",
  green: "#4ea35c",
  denim: "#2f64a0",
  red: "#d4452f",
  good: "#58d68a",
  bad: "#ff4d3d",
  skin: "#f0c197",
};

/** The same random numbers on every page: the frames are drawn by several browsers at once. */
export function random(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const HAND = "'Patrick Hand'";
export const SANS = "'Bricolage Grotesque Variable'";

/* ---------- drawn textures ---------- */

export function canvas(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  return texture;
}

export function wood(base, seed, planks = 1, repeat = [1, 1]) {
  const rnd = random(seed);
  const texture = canvas(1024, 1024, (g, w, h) => {
    const colour = new THREE.Color(base);
    const step = h / planks;
    for (let p = 0; p < planks; p++) {
      const tone = colour.clone().offsetHSL((rnd() - 0.5) * 0.012, 0, (rnd() - 0.5) * 0.07);
      g.fillStyle = `#${tone.getHexString()}`;
      g.fillRect(0, p * step, w, step);
      for (let i = 0; i < 70; i++) {
        const y = p * step + rnd() * step;
        g.strokeStyle = `rgba(${rnd() > 0.45 ? "50,22,6" : "255,226,180"},${0.03 + rnd() * 0.09})`;
        g.lineWidth = 1 + rnd() * 3;
        g.beginPath();
        g.moveTo(0, y);
        const a = rnd() * 9;
        const f = 0.004 + rnd() * 0.008;
        for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * f + i) * a);
        g.stroke();
      }
      g.fillStyle = "rgba(25,10,3,.55)";
      if (planks > 1) g.fillRect(0, p * step, w, 5);
    }
  });
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(...repeat);
  return texture;
}

export function felt(base, seed, repeat) {
  const rnd = random(seed);
  const texture = canvas(512, 512, (g, w, h) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = `rgba(${rnd() > 0.5 ? "255,255,220" : "0,30,10"},${rnd() * 0.09})`;
      g.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 5, 1 + rnd() * 2);
    }
  });
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeat, repeat);
  return texture;
}

/* ---------- materials and shapes ---------- */

const cache = new Map();
export function mat(color, options = {}) {
  const key = JSON.stringify([color, options]);
  if (!cache.has(key)) cache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.72, ...options }));
  return cache.get(key);
}
export const own = (material) => material.clone();
export const enamel = (color) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.12 });
export const brass = () => mat(C.brass, { metalness: 0.9, roughness: 0.28 });

export function mesh(geometry, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  return m;
}
export const box = (w, h, d, material, x, y, z, r = 0.05) =>
  mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), material, x, y, z);
export const cyl = (a, b, h, material, x, y, z, n = 32) =>
  mesh(new THREE.CylinderGeometry(a, b, h, n), material, x, y, z);
export const ball = (r, material, x, y, z) => mesh(new THREE.SphereGeometry(r, 32, 24), material, x, y, z);
export function group(...children) {
  const g = new THREE.Group();
  g.add(...children);
  return g;
}
export const at = (object, x, y, z) => (object.position.set(x, y, z), object);

/** A flat sign with words: a texture on a thin board. */
export function board(w, h, draw, { depth = 0.06, glow = 0, px = 256 } = {}) {
  const texture = canvas(Math.round(w * px), Math.round(h * px), (g, cw, ch) => {
    g.scale(px, px);
    draw(g, cw / px, ch / px);
  });
  // A little darker than drawn: white paper in full sun would lose its words.
  const face = new THREE.MeshStandardMaterial({ map: texture, color: "#dbd5c9", roughness: 0.9 });
  if (glow) Object.assign(face, { emissiveMap: texture, emissive: new THREE.Color("#fff"), emissiveIntensity: glow });
  const edge = mat("#cbbfa6");
  return mesh(new THREE.BoxGeometry(w, h, depth), [edge, edge, edge, edge, face, edge]);
}

/** Writes lines of text; with `fit` it shrinks them to that width. */
export function words(
  g,
  plain,
  x,
  y,
  wanted,
  { font = HAND, weight = 400, fill = C.ink, align = "left", fit = Infinity } = {},
) {
  const text = plain.replaceAll("'", "’");
  g.font = `${weight} ${wanted}px ${font}`;
  const widest = Math.max(...text.split("\n").map((line) => g.measureText(line).width));
  const size = wanted * Math.min(1, fit / widest);
  g.font = `${weight} ${size}px ${font}`;
  g.fillStyle = fill;
  g.textAlign = align;
  g.textBaseline = "alphabetic";
  text.split("\n").forEach((line, i) => g.fillText(line, x, y + i * size * 1.05));
}

/* ---------- people ---------- */

export function peg({ body, hat, hair, apron, scarf }) {
  const shape = [
    [0, 0],
    [0.5, 0],
    [0.53, 0.08],
    [0.5, 0.3],
    [0.4, 0.95],
    [0.27, 1.22],
    [0, 1.3],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const head = group(ball(0.36, mat(C.skin), 0, 0, 0));
  for (const x of [-0.13, 0.13]) head.add(ball(0.045, mat(C.ink, { roughness: 0.2 }), x, 0.02, 0.335));
  if (hair) {
    const cap = mesh(
      new THREE.SphereGeometry(0.385, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.47),
      mat(hair),
      0,
      0.03,
      -0.03,
    );
    cap.rotation.x = -0.32;
    head.add(cap);
  }
  if (hat) head.add(cyl(0.3, 0.34, 0.3, mat(hat), 0, 0.36, 0), cyl(0.46, 0.46, 0.05, mat(hat), 0, 0.22, 0));
  head.position.y = 1.52;
  const torso = mesh(new THREE.LatheGeometry(shape, 40), mat(body));
  const figure = group(torso, head);
  if (apron) {
    const front = mesh(
      new THREE.CylinderGeometry(0.43, 0.545, 0.82, 32, 1, true, -0.85, 1.7),
      mat(apron, { side: 2 }),
      0,
      0.5,
      0.01,
    );
    figure.add(front, box(0.3, 0.2, 0.05, mat(C.brass), 0, 0.42, 0.54));
  }
  if (scarf)
    figure.add(
      at(mesh(new THREE.TorusGeometry(0.27, 0.1, 14, 32).rotateX(Math.PI / 2), mat(scarf)), 0, 1.18, 0),
      box(0.16, 0.5, 0.08, mat(scarf), 0.2, 0.92, 0.36),
    );
  const hands = [-1, 1].map((side) => ball(0.13, mat(C.skin), side * 0.6, 0.72, 0.16));
  for (const hand of hands) hand.userData.part = "hand";
  figure.add(...hands);
  return Object.assign(figure, { head, hands });
}

/* ---------- clockwork beetles: the agents ---------- */

export function beetle(colour, extra) {
  const shell = mesh(
    new THREE.SphereGeometry(0.62, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2),
    enamel(colour),
    0,
    0.26,
    0,
  );
  shell.scale.set(1.18, 0.95, 0.95);
  const dark = mat("#232833", { roughness: 0.4 });
  const base = cyl(0.66, 0.6, 0.14, dark, 0, 0.23, 0);
  base.scale.x = 1.14;
  const spine = mesh(new THREE.TorusGeometry(0.6, 0.018, 8, 40, Math.PI), dark, 0, 0.26, 0);
  spine.scale.set(1.2, 0.98, 1);
  const head = group(ball(0.3, enamel(colour), 0, 0, 0));
  head.position.set(0.78, 0.42, 0);
  const eyes = [-0.13, 0.13].map((z) => {
    const eye = group(
      ball(0.105, mat("#ffffff", { roughness: 0.15 }), 0, 0, 0),
      ball(0.055, mat(C.ink, { roughness: 0.1 }), 0.07, 0.01, 0),
    );
    return at(eye, 0.22, 0.1, z);
  });
  head.add(...eyes);
  const wheels = [
    [-0.42, -0.52],
    [-0.42, 0.52],
    [0.42, -0.52],
    [0.42, 0.52],
  ].map(([x, z]) => {
    const wheel = group(
      mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.12, 28).rotateX(Math.PI / 2), mat("#f3e6cb")),
      mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 16).rotateX(Math.PI / 2), brass()),
      box(0.36, 0.05, 0.135, mat(colour), 0, 0, 0, 0.01),
    );
    return at(wheel, x, 0.21, z);
  });
  const socket = mesh(new THREE.TorusGeometry(0.1, 0.035, 12, 28).rotateX(Math.PI / 2), brass(), -0.12, 0.86, 0);
  const bodyGroup = group(shell, base, spine, head, socket);
  const figure = group(bodyGroup, ...wheels);
  extra?.(head, bodyGroup);
  return Object.assign(figure, { body: bodyGroup, head, wheels });
}

export function glassesOn(head) {
  for (const z of [-0.15, 0.15])
    head.add(at(mesh(new THREE.TorusGeometry(0.135, 0.028, 12, 32).rotateY(Math.PI / 2), brass()), 0.32, 0.1, z));
  head.add(box(0.03, 0.03, 0.06, brass(), 0.33, 0.12, 0, 0.01));
}

/* ---------- the key ---------- */

export function makeKey() {
  const b = new THREE.MeshStandardMaterial({
    color: "#f0b23c",
    metalness: 1,
    roughness: 0.2,
    emissive: "#7a4a00",
    emissiveIntensity: 0.35,
  });
  const ring = (x, y) => mesh(new THREE.TorusGeometry(0.2, 0.065, 16, 40), b, x, y, 0);
  // It points down its own -y, so it can go into a beetle's back or, turned, into a door.
  const key = group(
    ring(-0.17, 0.72),
    ring(0.17, 0.72),
    ring(0, 1.0),
    cyl(0.07, 0.07, 1.15, b, 0, 0, 0),
    cyl(0.12, 0.12, 0.08, b, 0, 0.5, 0),
    cyl(0.1, 0.1, 0.06, b, 0, 0.36, 0),
    box(0.26, 0.11, 0.07, b, 0.15, -0.5, 0, 0.02),
    box(0.19, 0.11, 0.07, b, 0.12, -0.3, 0, 0.02),
  );
  const hand = ball(0.17, mat(C.skin), 0, 0.72, 0.18);
  key.add(hand);
  key.traverse((o) => (o.frustumCulled = false));
  return Object.assign(key, { hand });
}

/* ---------- the railway ---------- */

export function wagon() {
  const wheels = [-0.6, 0.6].flatMap((x) =>
    [-0.42, 0.42].map((z) => {
      const w = group(
        mesh(
          new THREE.CylinderGeometry(0.17, 0.17, 0.09, 24).rotateX(Math.PI / 2),
          mat("#2b2f3a", { metalness: 0.5, roughness: 0.4 }),
        ),
        box(0.28, 0.05, 0.1, brass(), 0, 0, 0, 0.01),
      );
      return at(w, x, 0.24, z);
    }),
  );
  const load = new THREE.Group();
  load.position.y = 0.52;
  const car = group(
    box(2.1, 0.16, 0.95, mat(C.red), 0, 0.4, 0, 0.06),
    box(1.9, 0.08, 0.2, mat(C.walnut), 0, 0.5, 0),
    load,
    ...wheels,
  );
  return Object.assign(car, { wheels, load });
}

export function rails(from, to, y = 0) {
  const steel = mat("#b9bcc4", { metalness: 0.85, roughness: 0.3 });
  const length = to - from;
  const g = group(...[-0.42, 0.42].map((z) => box(length, 0.08, 0.08, steel, from + length / 2, y + 0.06, z, 0.02)));
  const count = Math.floor(length / 0.62);
  const sleepers = new THREE.InstancedMesh(new RoundedBoxGeometry(0.26, 0.05, 1.35, 2, 0.02), mat(C.walnut), count);
  const m = new THREE.Matrix4();
  for (let i = 0; i < count; i++) sleepers.setMatrixAt(i, m.makeTranslation(from + 0.3 + i * 0.62, y + 0.025, 0));
  sleepers.receiveShadow = sleepers.castShadow = true;
  sleepers.frustumCulled = false;
  g.add(sleepers);
  return g;
}

/* ---------- ideas on cards ---------- */

export function icon(g, kind, x, y, s) {
  g.save();
  g.translate(x, y);
  g.scale(s, s);
  g.lineWidth = 0.09;
  g.lineCap = g.lineJoin = "round";
  g.strokeStyle = C.ink;
  g.beginPath();
  if (kind === "due") {
    g.fillStyle = C.red;
    g.fillRect(-0.28, -0.35, 0.56, 0.85);
    g.strokeRect(-0.28, -0.35, 0.56, 0.85);
    g.strokeRect(-0.38, -0.48, 0.76, 0.16);
    g.moveTo(0, -0.62);
    g.bezierCurveTo(0.3, -0.8, -0.2, -0.95, 0.12, -1.15);
  } else if (kind === "soot") {
    ["#222", "#555", "#888", "#bbb"].forEach((c, i) => {
      g.fillStyle = c;
      g.fillRect(-0.5 + i * 0.26, -0.5, 0.24, 1);
    });
  } else {
    for (const px of [-0.22, 0.22]) {
      g.moveTo(px, 0.5);
      g.lineTo(px, -0.9);
    }
    for (let i = 0; i < 5; i++) {
      g.moveTo(-0.22, 0.3 - i * 0.27);
      g.lineTo(0.22, 0.3 - i * 0.27);
    }
  }
  g.stroke();
  g.restore();
}

/** An idea: a card with a title, and three source strips that can be put on one by one. */
export function ideaCard(title, kind, tint, dates) {
  const face = board(
    2.3,
    1.62,
    (g, w, h) => {
      g.fillStyle = C.paper;
      g.fillRect(0, 0, w, h);
      g.fillStyle = tint;
      g.fillRect(0, 0, w, 0.13);
      words(g, title, 0.16, 0.5, 0.39, { fit: 1.95 });
      icon(g, kind, 1.93, 1.06, 0.42);
    },
    { glow: 0.24 },
  );
  face.position.y = 0.81;
  const stamp = at(
    board(
      1.35,
      0.42,
      (g, w, h) => {
        g.fillStyle = "#fff3ee";
        g.fillRect(0, 0, w, h);
        g.strokeStyle = C.red;
        g.lineWidth = 0.05;
        g.strokeRect(0.05, 0.05, w - 0.1, h - 0.1);
        words(g, "DROPPED", w / 2, 0.29, 0.25, {
          font: SANS,
          weight: 800,
          fill: C.red,
          align: "center",
          fit: w - 0.24,
        });
      },
      { depth: 0.02, glow: 0.12 },
    ),
    0.3,
    0.5,
    0.07,
  );
  stamp.visible = false;
  const strips = dates.map(([name, date], i) => {
    const strip = board(
      1.5,
      0.17,
      (g, w, h) => {
        g.fillStyle = "#cfe6ea";
        g.fillRect(0, 0, w, h);
        words(g, `${name}, ${date}`, 0.18, 0.132, 0.16, { font: SANS, weight: 700, fit: 1.28 });
        g.fillStyle = C.teal;
        g.beginPath();
        g.arc(0.09, 0.078, 0.036, 0, 7);
        g.fill();
      },
      { depth: 0.02 },
    );
    return at(strip, -0.32, 0.53 - i * 0.185, 0.045);
  });
  return Object.assign(group(face, stamp, ...strips), { strips, face, stamp });
}

/* ---------- town ---------- */

export function house(w, h, d, wall, roof, { chimney = true, seed = 1, lit = [] } = {}) {
  const g = new THREE.Group();
  const rnd = random(seed);
  g.add(box(w, h, d, mat(wall), 0, h / 2, 0, 0.04));
  const rise = w * 0.42;
  const profile = new THREE.Shape([
    new THREE.Vector2(-w / 2 - 0.22, 0),
    new THREE.Vector2(0, rise),
    new THREE.Vector2(w / 2 + 0.22, 0),
  ]);
  const top = mesh(
    new THREE.ExtrudeGeometry(profile, {
      depth: d + 0.4,
      bevelEnabled: true,
      bevelSize: 0.03,
      bevelThickness: 0.03,
      bevelSegments: 2,
    }),
    mat(roof),
    0,
    h - 0.02,
    -d / 2 - 0.2,
  );
  g.add(top);
  const glow = new THREE.MeshStandardMaterial({
    color: "#3e4a5c",
    emissive: "#ffc163",
    emissiveIntensity: 0,
    roughness: 0.3,
  });
  const floors = Math.max(1, Math.round(h / 1.6));
  for (let f = 0; f < floors; f++) {
    for (const x of [-w * 0.24, w * 0.24]) {
      if (f === 0 && x > 0) continue;
      const y = 0.95 + f * 1.45;
      g.add(
        box(0.62, 0.74, 0.05, mat("#fdf3dc"), x, y, d / 2 + 0.01),
        box(0.48, 0.6, 0.06, rnd() > 0.25 ? glow : mat("#3e4a5c"), x, y, d / 2 + 0.02, 0.01),
      );
    }
  }
  g.add(
    box(0.62, 1.15, 0.08, mat([C.denim, C.red, C.green, C.plum][Math.floor(rnd() * 4)]), w * 0.24, 0.58, d / 2 + 0.02),
  );
  if (chimney) {
    const cx = w * 0.27;
    g.add(
      box(0.52, 1.35, 0.52, mat("#a8523a"), cx, h + rise * 0.75, 0),
      box(0.64, 0.14, 0.64, mat("#7f3d2c"), cx, h + rise * 0.75 + 0.7, 0),
    );
    g.top = new THREE.Vector3(cx, h + rise * 0.75 + 0.8, 0);
  }
  lit.push(glow);
  return Object.assign(g, { glow });
}

export function tree(s, seed) {
  const rnd = random(seed);
  const leaf = mat(["#5c8a4c", "#74994a", "#c98a34", "#b9622e"][Math.floor(rnd() * 4)], { roughness: 0.95 });
  const g = group(cyl(0.09, 0.13, 0.9, mat(C.walnut), 0, 0.45, 0, 12));
  for (let i = 0; i < 5; i++)
    g.add(ball(0.42 + rnd() * 0.22, leaf, (rnd() - 0.5) * 0.7, 1.15 + rnd() * 0.75, (rnd() - 0.5) * 0.7));
  g.scale.setScalar(s);
  return g;
}

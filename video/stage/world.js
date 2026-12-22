/* The set: a toy town, a long shed with its front off, and everything that moves in it. Built once from shapes and
   drawn textures; film.js does the moving. Nothing here depends on the time. */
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

const HAND = "'Patrick Hand'";
const SANS = "'Bricolage Grotesque Variable'";

/* ---------- drawn textures ---------- */

function canvas(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;
  return texture;
}

function wood(base, seed, planks = 1, repeat = [1, 1]) {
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

function felt(base, seed, repeat) {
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
const enamel = (color) =>
  new THREE.MeshPhysicalMaterial({ color, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.12 });
const brass = () => mat(C.brass, { metalness: 0.9, roughness: 0.28 });

export function mesh(geometry, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  return m;
}
const box = (w, h, d, material, x, y, z, r = 0.05) =>
  mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), material, x, y, z);
const cyl = (a, b, h, material, x, y, z, n = 32) => mesh(new THREE.CylinderGeometry(a, b, h, n), material, x, y, z);
const ball = (r, material, x, y, z) => mesh(new THREE.SphereGeometry(r, 32, 24), material, x, y, z);
export function group(...children) {
  const g = new THREE.Group();
  g.add(...children);
  return g;
}
const at = (object, x, y, z) => (object.position.set(x, y, z), object);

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
function words(g, plain, x, y, wanted, { font = HAND, weight = 400, fill = C.ink, align = "left", fit = Infinity } = {}) {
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

function peg({ body, hat, hair, apron, scarf }) {
  const shape = [
    [0, 0], [0.5, 0], [0.53, 0.08], [0.5, 0.3], [0.4, 0.95], [0.27, 1.22], [0, 1.3],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const head = group(ball(0.36, mat(C.skin), 0, 0, 0));
  for (const x of [-0.13, 0.13]) head.add(ball(0.045, mat(C.ink, { roughness: 0.2 }), x, 0.02, 0.335));
  if (hair) {
    const cap = mesh(new THREE.SphereGeometry(0.385, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.47), mat(hair), 0, 0.03, -0.03);
    cap.rotation.x = -0.32;
    head.add(cap);
  }
  if (hat) head.add(cyl(0.3, 0.34, 0.3, mat(hat), 0, 0.36, 0), cyl(0.46, 0.46, 0.05, mat(hat), 0, 0.22, 0));
  head.position.y = 1.52;
  const torso = mesh(new THREE.LatheGeometry(shape, 40), mat(body));
  const figure = group(torso, head);
  if (apron) {
    const front = mesh(new THREE.CylinderGeometry(0.43, 0.545, 0.82, 32, 1, true, -0.85, 1.7), mat(apron, { side: 2 }), 0, 0.5, 0.01);
    figure.add(front, box(0.3, 0.2, 0.05, mat(C.brass), 0, 0.42, 0.54));
  }
  if (scarf) figure.add(at(mesh(new THREE.TorusGeometry(0.27, 0.1, 14, 32).rotateX(Math.PI / 2), mat(scarf)), 0, 1.18, 0), box(0.16, 0.5, 0.08, mat(scarf), 0.2, 0.92, 0.36));
  const hands = [-1, 1].map((side) => ball(0.13, mat(C.skin), side * 0.6, 0.72, 0.16));
  figure.add(...hands);
  return Object.assign(figure, { head, hands });
}

/* ---------- clockwork beetles: the agents ---------- */

function beetle(colour, extra) {
  const shell = mesh(new THREE.SphereGeometry(0.62, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2), enamel(colour), 0, 0.26, 0);
  shell.scale.set(1.18, 0.95, 0.95);
  const dark = mat("#232833", { roughness: 0.4 });
  const seam = box(1.42, 0.03, 0.03, dark, 0, 0, 0, 0.01);
  const base = cyl(0.66, 0.6, 0.14, dark, 0, 0.23, 0);
  base.scale.x = 1.14;
  const spine = mesh(new THREE.TorusGeometry(0.6, 0.018, 8, 40, Math.PI), dark, 0, 0.26, 0);
  spine.scale.set(1.2, 0.98, 1);
  const head = group(ball(0.3, enamel(colour), 0, 0, 0));
  head.position.set(0.78, 0.42, 0);
  const eyes = [-0.13, 0.13].map((z) => {
    const eye = group(ball(0.105, mat("#ffffff", { roughness: 0.15 }), 0, 0, 0), ball(0.055, mat(C.ink, { roughness: 0.1 }), 0.07, 0.01, 0));
    return at(eye, 0.22, 0.1, z);
  });
  head.add(...eyes);
  const wheels = [[-0.42, -0.52], [-0.42, 0.52], [0.42, -0.52], [0.42, 0.52]].map(([x, z]) => {
    const wheel = group(
      mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.12, 28).rotateX(Math.PI / 2), mat("#f3e6cb")),
      mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 16).rotateX(Math.PI / 2), brass()),
      box(0.36, 0.05, 0.135, mat(colour), 0, 0, 0, 0.01),
    );
    return at(wheel, x, 0.21, z);
  });
  const socket = mesh(new THREE.TorusGeometry(0.1, 0.035, 12, 28).rotateX(Math.PI / 2), brass(), -0.12, 0.86, 0);
  const bodyGroup = group(shell, base, spine, seam, head, socket);
  const figure = group(bodyGroup, ...wheels);
  extra?.(head, bodyGroup);
  return Object.assign(figure, { body: bodyGroup, head, wheels });
}

function lampOn(head) {
  const lens = mesh(new THREE.CylinderGeometry(0.13, 0.09, 0.14, 24).rotateZ(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#fff1c4", emissive: "#ffd982", emissiveIntensity: 3 }), 0.12, 0.36, 0);
  head.add(lens, cyl(0.03, 0.03, 0.16, brass(), 0.05, 0.27, 0));
  return lens;
}

function glassesOn(head) {
  for (const z of [-0.15, 0.15]) head.add(at(mesh(new THREE.TorusGeometry(0.135, 0.028, 12, 32).rotateY(Math.PI / 2), brass()), 0.32, 0.1, z));
  head.add(box(0.03, 0.03, 0.06, brass(), 0.33, 0.12, 0, 0.01));
}

function craneOn(_, body) {
  const arm = group(box(0.09, 0.8, 0.09, mat("#3b3f4a"), 0, 0.4, 0), box(0.55, 0.09, 0.09, mat("#3b3f4a"), 0.24, 0.8, 0), box(0.24, 0.2, 0.24, brass(), 0.5, 0.7, 0));
  arm.position.set(0.1, 0.72, 0);
  body.add(arm);
  body.arm = arm;
}

/* ---------- the key ---------- */

function makeKey() {
  const b = new THREE.MeshStandardMaterial({ color: "#f0b23c", metalness: 1, roughness: 0.2, emissive: "#7a4a00", emissiveIntensity: 0.35 });
  const ring = (x, y) => mesh(new THREE.TorusGeometry(0.2, 0.065, 16, 40), b, x, y, 0);
  // It points down its own -y, so it can go into a beetle's back or, turned, into a door.
  const key = group(ring(-0.17, 0.72), ring(0.17, 0.72), ring(0, 1.0), cyl(0.07, 0.07, 1.15, b, 0, 0, 0), cyl(0.12, 0.12, 0.08, b, 0, 0.5, 0), cyl(0.1, 0.1, 0.06, b, 0, 0.36, 0), box(0.26, 0.11, 0.07, b, 0.15, -0.5, 0, 0.02), box(0.19, 0.11, 0.07, b, 0.12, -0.3, 0, 0.02));
  const hand = ball(0.17, mat(C.skin), 0, 0.72, 0.18);
  key.add(hand);
  key.traverse((o) => (o.frustumCulled = false));
  return Object.assign(key, { hand });
}

/* ---------- the railway ---------- */

function wagon() {
  const wheels = [-0.6, 0.6].flatMap((x) => [-0.42, 0.42].map((z) => {
    const w = group(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.09, 24).rotateX(Math.PI / 2), mat("#2b2f3a", { metalness: 0.5, roughness: 0.4 })), box(0.28, 0.05, 0.1, brass(), 0, 0, 0, 0.01));
    return at(w, x, 0.24, z);
  }));
  const load = new THREE.Group();
  load.position.y = 0.52;
  const car = group(box(2.1, 0.16, 0.95, mat(C.red), 0, 0.4, 0, 0.06), box(1.9, 0.08, 0.2, mat(C.walnut), 0, 0.5, 0), load, ...wheels);
  return Object.assign(car, { wheels, load });
}

function rails(from, to, y = 0) {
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

function icon(g, kind, x, y, s) {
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
function ideaCard(title, kind, tint, dates) {
  const face = board(2.3, 1.62, (g, w, h) => {
    g.fillStyle = C.paper;
    g.fillRect(0, 0, w, h);
    g.fillStyle = tint;
    g.fillRect(0, 0, w, 0.13);
    words(g, title, 0.16, 0.5, 0.39, { fit: 1.95 });
    icon(g, kind, 1.93, 1.06, 0.42);
  }, { glow: 0.24 });
  face.position.y = 0.81;
  const stamp = at(board(1.35, 0.42, (g, w, h) => {
    g.fillStyle = "#fff3ee";
    g.fillRect(0, 0, w, h);
    g.strokeStyle = C.red;
    g.lineWidth = 0.05;
    g.strokeRect(0.05, 0.05, w - 0.1, h - 0.1);
    words(g, "DROPPED", w / 2, 0.29, 0.25, { font: SANS, weight: 800, fill: C.red, align: "center", fit: w - 0.24 });
  }, { depth: 0.02, glow: 0.12 }), 0.3, 0.5, 0.07);
  stamp.visible = false;
  const strips = dates.map(([name, date], i) => {
    const strip = board(1.5, 0.17, (g, w, h) => {
      g.fillStyle = "#cfe6ea";
      g.fillRect(0, 0, w, h);
      words(g, `${name}, ${date}`, 0.18, 0.132, 0.16, { font: SANS, weight: 700, fit: 1.28 });
      g.fillStyle = C.teal;
      g.beginPath();
      g.arc(0.09, 0.078, 0.036, 0, 7);
      g.fill();
    }, { depth: 0.02 });
    return at(strip, -0.32, 0.53 - i * 0.185, 0.045);
  });
  return Object.assign(group(face, stamp, ...strips), { strips, face, stamp });
}

/* ---------- town ---------- */

function house(w, h, d, wall, roof, { chimney = true, seed = 1, lit = [] } = {}) {
  const g = new THREE.Group();
  const rnd = random(seed);
  g.add(box(w, h, d, mat(wall), 0, h / 2, 0, 0.04));
  const rise = w * 0.42;
  const profile = new THREE.Shape([new THREE.Vector2(-w / 2 - 0.22, 0), new THREE.Vector2(0, rise), new THREE.Vector2(w / 2 + 0.22, 0)]);
  const top = mesh(new THREE.ExtrudeGeometry(profile, { depth: d + 0.4, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 }), mat(roof), 0, h - 0.02, -d / 2 - 0.2);
  g.add(top);
  const glow = new THREE.MeshStandardMaterial({ color: "#3e4a5c", emissive: "#ffc163", emissiveIntensity: 0, roughness: 0.3 });
  const floors = Math.max(1, Math.round(h / 1.6));
  for (let f = 0; f < floors; f++) {
    for (const x of [-w * 0.24, w * 0.24]) {
      if (f === 0 && x > 0) continue;
      const y = 0.95 + f * 1.45;
      g.add(box(0.62, 0.74, 0.05, mat("#fdf3dc"), x, y, d / 2 + 0.01), box(0.48, 0.6, 0.06, rnd() > 0.25 ? glow : mat("#3e4a5c"), x, y, d / 2 + 0.02, 0.01));
    }
  }
  g.add(box(0.62, 1.15, 0.08, mat([C.denim, C.red, C.green, C.plum][Math.floor(rnd() * 4)]), w * 0.24, 0.58, d / 2 + 0.02));
  if (chimney) {
    const cx = w * 0.27;
    g.add(box(0.52, 1.35, 0.52, mat("#a8523a"), cx, h + rise * 0.75, 0), box(0.64, 0.14, 0.64, mat("#7f3d2c"), cx, h + rise * 0.75 + 0.7, 0));
    g.top = new THREE.Vector3(cx, h + rise * 0.75 + 0.8, 0);
  }
  lit.push(glow);
  return Object.assign(g, { glow });
}

function tree(s, seed) {
  const rnd = random(seed);
  const leaf = mat(["#5c8a4c", "#74994a", "#c98a34", "#b9622e"][Math.floor(rnd() * 4)], { roughness: 0.95 });
  const g = group(cyl(0.09, 0.13, 0.9, mat(C.walnut), 0, 0.45, 0, 12));
  for (let i = 0; i < 5; i++) g.add(ball(0.42 + rnd() * 0.22, leaf, (rnd() - 0.5) * 0.7, 1.15 + rnd() * 0.75, (rnd() - 0.5) * 0.7));
  g.scale.setScalar(s);
  return g;
}

/* ---------- locked doors ---------- */

function lockedDoor({ number, label, height = 4.4, width = 3.6, wallHeight = 6.6, colour }) {
  // Stands across the track, facing back down it (towards -x). The hinge is on the far side.
  const wall = mat("#d8a873", { map: wood("#c99a68", 40 + number, 6), color: "#ffffff" });
  const depthBack = 6 - width / 2;
  const g = new THREE.Group();
  g.add(box(0.34, wallHeight, depthBack, wall, 0, wallHeight / 2, -width / 2 - depthBack / 2, 0.02));
  g.add(box(0.34, wallHeight - height, width, wall, 0, height + (wallHeight - height) / 2, 0, 0.02));
  g.add(box(0.44, height + 0.2, 0.26, mat(C.walnut), 0, height / 2 + 0.1, width / 2 + 0.1));
  g.add(box(0.44, height + 0.2, 0.26, mat(C.walnut), 0, height / 2 + 0.1, -width / 2 - 0.02));
  g.add(box(0.44, 0.3, width + 0.4, mat(C.walnut), 0, height + 0.12, 0));
  const leaf = new THREE.Group();
  leaf.position.set(0, 0.12, -width / 2 + 0.12);
  const wide = width - 0.26;
  leaf.add(box(0.2, height - 0.2, wide, mat("#fff", { map: wood(colour, 70 + number, 1, [0.5, 0.5]) }), 0, height / 2 - 0.05, wide / 2, 0.04));
  for (const y of [0.75, height - 0.95]) leaf.add(box(0.28, 0.3, wide - 0.3, mat(new THREE.Color(colour).multiplyScalar(0.72).getStyle()), 0, y, wide / 2));
  const plate = group(
    mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.08, 40).rotateZ(Math.PI / 2), brass(), 0, 0, 0),
    mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 24).rotateZ(Math.PI / 2), mat("#15100a"), -0.01, 0.07, 0),
    box(0.1, 0.24, 0.09, mat("#15100a"), -0.01, -0.09, 0, 0.01),
  );
  leaf.add(at(plate, -0.16, 1.95, wide - 0.6));
  g.add(leaf);
  const sign = board(3.3, 1.1, (c, w, h) => {
    c.fillStyle = C.ink;
    c.fillRect(0, 0, w, h);
    c.fillStyle = C.brass;
    c.beginPath();
    c.arc(0.58, h / 2, 0.38, 0, 7);
    c.fill();
    words(c, `${number}`, 0.58, h / 2 + 0.2, 0.58, { font: SANS, weight: 800, align: "center" });
    words(c, label, 1.14, h / 2 + 0.2, 0.6, { font: SANS, weight: 700, fill: C.paper, fit: w - 1.34 });
  }, { glow: 0.2 });
  sign.rotation.y = -Math.PI / 2;
  sign.position.set(-0.26, height + 1.15, 0);
  g.add(sign);
  return Object.assign(g, { leaf, sign, keyhole: new THREE.Vector3(-0.2, 2.1, width / 2 - 0.74) });
}

/* ---------- everything, in its place ---------- */

export const X = { door1: 27.5, trap1: 23, trap2: 34.4, door2: 41, bench: 45, arches: [49.4, 51.6, 53.8, 56, 58.2], porch: 60.4, app: 65.2, door3: 71 };

export function build() {
  const scene = new THREE.Scene();
  const w = { scene, lit: [] };
  const rnd = random(5);
  const add = (object) => (scene.add(object), object);

  // The bench the town stands on: one long chest, with a drawer under the shed.
  const top = -0.02;
  const grass = new THREE.MeshStandardMaterial({ map: felt("#86a35c", 3, 1), roughness: 1 });
  grass.map.repeat.set(0.16, 0.16);
  const slab = (x0, x1, z0, z1, material) => {
    const geometry = new THREE.BoxGeometry(x1 - x0, 0.4, z1 - z0);
    const uv = geometry.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (x1 - x0), uv.getY(i) * (z1 - z0));
    return add(mesh(geometry, material, (x0 + x1) / 2, top - 0.2, (z0 + z1) / 2));
  };
  slab(-34, 0, -26, 4, grass);
  slab(71, 104, -26, 4, grass);
  slab(0, 71, -26, -6, grass);
  const chest = mat("#ffffff", { map: wood("#6d452b", 9, 1, [3, 1]) });
  add(box(34, 3.4, 30, chest, -17, -2.12, -11.05, 0.05));
  add(box(33, 3.4, 30, chest, 87.5, -2.12, -11.05, 0.05));
  add(box(71, 0.5, 30, chest, 35.5, -3.57, -11.05, 0.05));
  const bench = add(mesh(new THREE.PlaneGeometry(500, 300).rotateX(-Math.PI / 2), mat("#ffffff", { map: wood("#3d2a20", 12, 5, [14, 9]), roughness: 0.6 }), 30, -3.83, 0));
  bench.castShadow = false;

  // Shed floor with two trapdoors in it.
  const floorWood = wood("#c08a55", 21, 5);
  const floor = (x0, x1, z0 = -6, z1 = 3.6) => {
    const material = new THREE.MeshStandardMaterial({ map: floorWood.clone(), roughness: 0.7 });
    material.map.repeat.set((x1 - x0) / 10, (z1 - z0) / 5);
    material.map.offset.set(x0 / 10, 0);
    add(mesh(new THREE.BoxGeometry(x1 - x0, 0.3, z1 - z0), material, (x0 + x1) / 2, -0.17, (z0 + z1) / 2));
  };
  const half = 1.45;
  floor(0, X.trap1 - half);
  floor(X.trap1 + half, X.trap2 - half);
  floor(X.trap2 + half, 71);
  w.traps = [X.trap1, X.trap2].map((x) => {
    floor(x - half, x + half, -6, -0.75);
    floor(x - half, x + half, 0.75, 3.6);
    return [-1, 1].map((side) => {
      const flap = group(box(half, 0.12, 1.48, mat(C.walnut), (-side * half) / 2, -0.08, 0, 0.02));
      flap.position.set(x + side * half, 0, 0);
      return add(flap);
    });
  });
  // The rail stops at each trap; the wagon rolls over on the flaps.
  for (const [a, b] of [[-33, X.trap1 - half], [X.trap1 + half, X.trap2 - half], [X.trap2 + half, X.app + 1.5]]) add(rails(a, b));

  // The drawer of dropped ideas.
  const drawerWood = mat("#ffffff", { map: wood("#8a5a38", 31, 1, [4, 1]) });
  add(box(71, 0.12, 9.4, drawerWood, 35.5, -3.3, -1.1));
  add(box(71, 3, 0.2, drawerWood, 35.5, -1.8, -4.5));
  add(box(71, 0.55, 0.22, drawerWood, 35.5, -3.0, 3.6));
  add(box(71, 0.36, 0.22, drawerWood, 35.5, -0.3, 3.72));
  for (let i = 0; i <= 5; i++) add(box(0.3, 3.1, 0.3, drawerWood, i * 14.2, -1.8, 3.6));
  const dropped = [
    ["Soot perfume", "#c9cfd6"], ["Roof selfie club", "#d8cdbf"], ["Smoke forecast", "#c5d0c9"], ["Brush rental", "#d6c6cc"],
    ["Ladder swap", "#cfcabb"], ["Chimney quiz", "#c4cbd8"], ["Ash postcards", "#d9d3c4"], ["Hat finder", "#c9c4d1"],
  ].map(([title, tint]) => board(2.0, 1.4, (g, cw, ch) => {
    g.fillStyle = tint;
    g.fillRect(0, 0, cw, ch);
    words(g, title, 0.14, 0.42, 0.31, { fill: "#4b5160" });
    g.strokeStyle = "rgba(60,65,80,.35)";
    g.lineWidth = 0.025;
    for (let i = 0; i < 3; i++) g.strokeRect(0.15, 0.62 + i * 0.2, 1.2 - i * 0.2, 0.001);
    g.save();
    g.translate(1.35, 1.03);
    g.rotate(-0.16);
    g.strokeStyle = "#b14434";
    g.lineWidth = 0.035;
    g.strokeRect(-0.52, -0.19, 1.04, 0.36);
    words(g, "DROPPED", 0, 0.075, 0.2, { font: SANS, weight: 800, fill: "#b14434", align: "center" });
    g.restore();
  }, { px: 200 }));
  w.dropped = [];
  for (let i = 0; i < 118; i++) {
    const x = 1.6 + (i % 59) * 1.17 + rnd() * 0.4;
    if (i >= 59 && Math.min(Math.abs(x - X.trap1), Math.abs(x - X.trap2)) < 2.1) continue;
    const card = dropped[Math.floor(rnd() * dropped.length)].clone();
    card.position.set(x, -2.48 + rnd() * 0.1, i < 59 ? 0.2 - rnd() * 1.6 : 2.2 + rnd() * 0.7);
    card.rotation.set(-0.16 - rnd() * 0.16, (rnd() - 0.5) * 0.35, (rnd() - 0.5) * 0.2);
    w.dropped.push(add(card));
  }

  // Shed: back wall with windows, end wall, half a roof.
  const plank = (repeat) => new THREE.MeshStandardMaterial({ map: wood("#b98352", 51, 8, repeat), roughness: 0.8 });
  const wallTop = 6.6;
  const windows = [4.2, 14, 23.6, 31.4, 37.2, 45, 53.6];
  let from = 0;
  for (const x of [...windows, null]) {
    const to = x === null ? X.porch : x - 1.3;
    add(box(to - from, wallTop, 0.3, plank([(to - from) / 9, 1]), (from + to) / 2, wallTop / 2, -6, 0.02));
    if (x === null) break;
    add(box(2.6, 2.4, 0.3, plank([0.3, 0.36]), x, 1.2, -6, 0.02));
    add(box(2.6, wallTop - 4.9, 0.3, plank([0.3, 0.26]), x, (4.9 + wallTop) / 2, -6, 0.02));
    for (const [a, b, c, d] of [[2.8, 0.14, 0, 1.25], [2.8, 0.14, 0, -1.25], [0.14, 2.6, 1.35, 0], [0.14, 2.6, -1.35, 0], [0.1, 2.5, 0, 0], [2.6, 0.1, 0, 0]]) add(box(a, b, 0.4, mat("#fbeed3"), x + c, 3.65 + d, -5.95));
    from = x + 1.3;
  }
  add(box(0.34, wallTop, 4.2, plank([0.5, 1]), 0, wallTop / 2, -3.9, 0.02));
  add(box(0.34, 1.6, 4, plank([0.5, 0.25]), 0, wallTop - 0.8, 0.2, 0.02));
  const roof = add(box(X.porch + 1.2, 0.26, 6.2, new THREE.MeshStandardMaterial({ map: wood("#8d3b2c", 61, 7, [9, 1]), roughness: 0.8 }), X.porch / 2 - 0.3, 7.75, -4, 0.03));
  roof.rotation.x = -0.42;
  w.roof = roof;
  for (const x of [0, 9.2, 19, X.door1, X.door2, 48, X.porch]) {
    const beam = add(box(0.26, 0.26, 6, mat(C.walnut), x, 7.45, -3.9));
    beam.rotation.x = -0.42;
    add(box(0.3, wallTop, 0.3, mat(C.walnut), x, wallTop / 2, -5.7));
  }
  // Hanging lamps.
  w.lamps = [3.6, 14, 23.4, 33.8, 45.2, 54].map((x) => {
    const glow = new THREE.MeshStandardMaterial({ color: "#fff0c8", emissive: "#ffcf7a", emissiveIntensity: 2 });
    const shade = mesh(new THREE.CylinderGeometry(0.16, 0.62, 0.42, 36, 1, true), mat("#1f4a4f", { side: 2, roughness: 0.4 }));
    const lamp = add(at(group(shade, ball(0.2, glow, 0, -0.12, 0), cyl(0.02, 0.02, 2.4, mat(C.ink), 0, 1.4, 0, 8)), x, 5.7, -2.3));
    const light = new THREE.PointLight("#ffbe6b", 0, 17, 1.7);
    light.position.set(x, 4.9, -1.4);
    add(light);
    return Object.assign(lamp, { light, glow });
  });

  // Porch: glass at the back, so the town shows behind it.
  const frame = mat("#f6ead0");
  for (let i = 0; i <= 5; i++) add(box(0.16, wallTop, 0.16, frame, X.porch + i * 2.1, wallTop / 2, -6));
  for (const y of [0.3, 2.3, 4.4, wallTop]) add(box(10.6, 0.14, 0.16, frame, X.porch + 5.3, y, -6));
  for (let i = 0; i <= 5; i++) {
    const rafter = add(box(0.13, 0.13, 6, frame, X.porch + i * 2.1, 7.6, -3.6));
    rafter.rotation.x = -0.42;
  }

  // The three doors.
  w.doors = [
    add(at(lockedDoor({ number: 1, label: "Test?", colour: "#3a7d8c" }), X.door1, 0, 0)),
    add(at(lockedDoor({ number: 2, label: "Build?", colour: "#c4703a" }), X.door2, 0, 0)),
    add(at(lockedDoor({ number: 3, label: "Launch?", colour: "#a83a35", height: 5.2, width: 4.6, wallHeight: 7.4 }), X.door3, 0, 0)),
  ];
  // A hatch in the third door: early access, by invitation.
  const hatch = group(box(0.26, 2.35, 1.4, mat("#f3c65f"), 0, 1.175, 0.7, 0.04), ball(0.08, brass(), -0.18, 1.15, 1.2));
  hatch.position.set(-0.06, 0.06, -1.75);
  w.doors[2].add(hatch, box(0.4, 2.55, 1.6, mat("#f0a878", { emissive: "#e08a5c", emissiveIntensity: 0.35 }), -0.02, 1.27, -1.05, 0.02));
  w.hatch = hatch;
  const invite = board(2.3, 0.62, (g, cw, ch) => {
    g.fillStyle = C.paper;
    g.fillRect(0, 0, cw, ch);
    words(g, "by invitation", cw / 2, 0.44, 0.42, { align: "center" });
  });
  invite.rotation.y = -Math.PI / 2;
  w.doors[2].add(at(invite, -0.24, 2.98, -1.0));

  // Towns at both ends, and a lane of houses behind.
  const walls = ["#f1dcb4", "#e8b48c", "#c9d6c4", "#e9c46a", "#d9cfc1", "#b9cbd6"];
  const roofs = ["#a8432f", "#5c4a6b", "#35616b", "#8b5a35"];
  const smoke = [];
  const place = (x, z, seed) => {
    const r = random(seed);
    const width = 2.5 + r() * 1.1;
    const h = 2 + r() * 1.9;
    const home = add(at(house(width, h, 2.6 + r() * 0.6, walls[Math.floor(r() * 6)], roofs[Math.floor(r() * 4)], { seed, lit: w.lit }), x, 0, z));
    home.rotation.y = (r() - 0.5) * 0.2;
    smoke.push([home, seed]);
  };
  [[-29, -4.6], [-25, -5.4], [-9.6, -5.2], [-5.6, -4.4], [-27, -11], [-22, -11.5], [-17.6, -11], [-13, -12], [-8, -11], [-31, -17], [-24, -18], [-19, -17], [-12, -18], [-6, -17]].forEach(([x, z], i) => place(x, z, 100 + i * 7));
  [[76, -5], [80, -5.8], [84.4, -4.8], [89, -5.6], [94, -5], [78, -12], [83, -12.6], [88, -12], [93, -13], [74, -18], [81, -19], [90, -18.6], [62, -12.5], [66.4, -11.6], [70, -13], [58, -13], [64, -18]].forEach(([x, z], i) => place(x, z, 300 + i * 7));
  [[4, -13], [10, -15], [17, -12.5], [24, -15], [31, -13], [38, -15], [45, -12.5], [52, -15]].forEach(([x, z], i) => place(x, z, 500 + i * 11));
  for (let i = 0; i < 46; i++) {
    const x = -32 + rnd() * 134;
    const z = -22 + rnd() * 14.5;
    if (x > -20 && x < -11 && z > -9) continue;
    add(at(tree(0.75 + rnd() * 0.6, 900 + i), x, 0, x < 0 || x > 72 ? (i % 4 ? z : -1.9 - rnd()) : Math.min(z, -8)));
  }
  const nellHouse = add(at(house(3.9, 2.5, 3.2, "#f4e2bd", "#35616b", { seed: 42, lit: w.lit }), -16, 0, -4.8));
  w.nellHouse = nellHouse;
  smoke.unshift([nellHouse, 1]);

  // Chimney smoke: soft balls that film.js floats up.
  w.puffs = smoke.filter((_, i) => i < 14 || i % 2).flatMap(([home, seed]) => {
    if (!home.top) return [];
    const base = home.localToWorld(home.top.clone());
    return Array.from({ length: 4 }, (_, i) => {
      const puff = mesh(new THREE.SphereGeometry(0.34, 20, 16), new THREE.MeshStandardMaterial({ color: "#fff7ea", roughness: 1, transparent: true, opacity: 0.8 }));
      puff.castShadow = false;
      puff.userData.flat = true;
      return Object.assign(add(puff), { base, phase: i / 4 + (seed % 10) / 37 });
    });
  });

  // People.
  w.nell = add(peg({ body: "#343a48", hat: "#1c2029", scarf: C.red }));
  const brush = group(cyl(0.035, 0.035, 2.3, mat(C.pine), 0, 0, 0, 10));
  const bristles = new THREE.Group();
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const bristle = cyl(0.016, 0.016, 0.62, mat("#20242d"), Math.cos(a) * 0.25, 1.17, Math.sin(a) * 0.25, 5);
    bristle.rotation.set(Math.sin(a) * 1.35, 0, -Math.cos(a) * 1.35);
    bristles.add(bristle);
  }
  brush.add(bristles);
  brush.bristles = bristles;
  w.nell.add(brush);
  w.nell.brush = brush;
  w.zach = add(peg({ body: "#e9e2d4", hair: "#5a3b26", apron: C.denim }));
  w.key = add(makeKey());

  // Nell's shoebox and its slips.
  const cardboard = mat("#c79a63");
  w.shoebox = add(group(box(2.6, 0.08, 1.5, cardboard, 0, 0.04, 0), box(2.6, 1.05, 0.08, cardboard, 0, 0.55, 0.74), box(2.6, 1.05, 0.08, cardboard, 0, 0.55, -0.74), box(0.08, 1.05, 1.5, cardboard, 1.28, 0.55, 0), box(0.08, 1.05, 1.5, cardboard, -1.28, 0.55, 0)));
  const label = board(1.7, 0.52, (g, cw, ch) => {
    g.fillStyle = C.paper;
    g.fillRect(0, 0, cw, ch);
    words(g, "who's due?", cw / 2, 0.38, 0.42, { align: "center" });
  }, { depth: 0.02 });
  w.shoebox.add(at(label, 0, 0.55, 0.79));
  w.lid = add(group(box(2.72, 0.09, 1.62, mat("#b3854f"), 0, 0, 0), box(2.72, 0.3, 0.07, mat("#b3854f"), 0, -0.15, 0.8), box(2.72, 0.3, 0.07, mat("#b3854f"), 0, -0.15, -0.8)));
  const slipWords = ["Hale\nOct?", "Mill St 4\nlast yr?", "Ortiz\ncall back", "No. 9\nstove", "Finch\nMay??", "Bell\n2 flues", "Mrs Dunn\nasap", "Vale Rd\nwhen?"];
  const slipColours = ["#fff3b8", "#ffd9c7", "#d5ecf0", "#fffaf0"];
  w.slips = Array.from({ length: 34 }, (_, i) => add(board(0.92, 0.74, (g, cw, ch) => {
    g.fillStyle = slipColours[i % 4];
    g.fillRect(0, 0, cw, ch);
    words(g, slipWords[i % 8], 0.09, 0.32, 0.27, { fit: cw - 0.18 });
  }, { depth: 0.012, px: 180 })));

  // The big software.
  w.bigBox = add(group(
    box(6, 7.4, 3.2, mat("#7d8694", { roughness: 0.45 }), 0, 3.7, 0, 0.12),
    at(board(5.2, 3.1, (g, cw, ch) => {
      g.fillStyle = "#2c3442";
      g.fillRect(0, 0, cw, ch);
      words(g, "BIG SOFTWARE", cw / 2, 0.78, 0.6, { font: SANS, weight: 800, fill: "#fff", align: "center" });
      for (let i = 0; i < 24; i++) {
        g.fillStyle = ["#7f8ca3", "#5c6880", "#97a3b8"][i % 3];
        g.fillRect(0.32 + (i % 8) * 0.58, 1.15 + Math.floor(i / 8) * 0.58, 0.46, 0.42);
      }
    }), 0, 4.7, 1.62),
    at(board(2.2, 1, (g, cw, ch) => {
      g.fillStyle = C.yellow;
      g.fillRect(0, 0, cw, ch);
      words(g, "$$$", cw / 2, 0.76, 0.78, { font: SANS, weight: 800, align: "center" });
    }), 1.5, 1.7, 1.66),
  ));

  // The agents.
  w.scout = add(beetle(C.teal, (head) => lampOn(head)));
  w.beam = new THREE.SpotLight("#ffe2a0", 0, 16, 0.42, 0.45, 1.1);
  w.beam.castShadow = true;
  w.beam.shadow.mapSize.set(1024, 1024);
  w.beam.shadow.bias = -0.0006;
  add(w.beam);
  add(w.beam.target);
  w.critic = add(beetle(C.plum, (head) => glassesOn(head)));
  w.builders = [0, 1, 2].map(() => add(beetle(C.yellow, craneOn)));
  w.checker = add(beetle(C.green, (head) => lampOn(head)));
  w.lantern = new THREE.PointLight("#ffd58a", 0, 7, 1.6);
  add(w.lantern);

  // What the scout reads: stacks of paper and pinned sheets.
  const stackRnd = random(77);
  for (const [x, z, n] of [[10.2, -4.6, 16], [11.7, -4.9, 9], [13.4, -4.8, 21], [15.2, -4.9, 12], [16.8, -4.7, 18], [18.1, -4.5, 8], [10.5, -2.7, 5], [17.6, -2.7, 6]]) {
    for (let i = 0; i < n; i++) {
      const sheet = box(1.15, 0.13, 0.85, mat(["#fff4dc", "#f0e0c0", "#dfe8e6", "#f4d6bf", "#c9d9dc"][Math.floor(stackRnd() * 5)]), x + (stackRnd() - 0.5) * 0.16, 0.07 + i * 0.135, z + (stackRnd() - 0.5) * 0.12, 0.02);
      sheet.rotation.y = (stackRnd() - 0.5) * 0.35;
      add(sheet);
    }
  }
  w.sheets = [
    ["FORUM", "How do you all keep\ntrack of who's due?", 11.4, 4.05, -0.05],
    ["REVIEW", "Great app, if you have\nan office to run it.", 14.55, 4.35, 0.04],
    ["TRADE ARTICLE", "Half my autumn is\nphoning last year's list.", 17.7, 4.0, -0.03],
  ].map(([kind, text, x, y, turn]) => {
    const draw = (lit) => (g, cw, ch) => {
      g.fillStyle = "#fffaf0";
      g.fillRect(0, 0, cw, ch);
      words(g, kind, 0.18, 0.36, 0.22, { font: SANS, weight: 800, fill: C.teal });
      if (lit) {
        g.fillStyle = "#ffe169";
        g.fillRect(0.12, 0.6, cw - 0.24, 0.42);
        g.fillRect(0.12, 1.04, cw * 0.84, 0.42);
      }
      words(g, text, 0.18, 0.93, 0.37, { fit: cw - 0.36 });
      g.strokeStyle = "#cfc6b2";
      g.lineWidth = 0.04;
      for (let i = 0; i < 2; i++) {
        g.beginPath();
        g.moveTo(0.18, 1.72 + i * 0.2);
        g.lineTo(cw - 0.4 - i * 0.7, 1.72 + i * 0.2);
        g.stroke();
      }
    };
    const plain = at(board(3.05, 2.1, draw(false), { depth: 0.03 }), x, y, -5.55);
    const marked = at(board(3.05, 2.1, draw(true), { depth: 0.03, glow: 0.05 }), x, y, -5.53);
    for (const s of [plain, marked]) {
      s.rotation.z = turn;
      s.add(ball(0.08, mat(C.red), 0, 0.92, 0.05));
      add(s);
    }
    return { plain, marked };
  });

  // The trades to choose from, on strings.
  w.trades = [["Florists", C.green, 3.2], ["Chimney sweeps", C.red, 5.8], ["Pet sitters", C.denim, 8.4]].map(([text, colour, x]) => {
    const plate = board(2.35, 0.72, (g, cw, ch) => {
      g.fillStyle = C.paper;
      g.fillRect(0, 0, cw, ch);
      g.fillStyle = colour;
      g.fillRect(0, 0, cw, 0.1);
      words(g, text, cw / 2, 0.52, 0.42, { align: "center", fit: cw - 0.2 });
    }, { glow: 0.05 });
    const sign = group(at(plate, 0, -2.9, 0), ...[-0.9, 0.9].map((dx) => cyl(0.015, 0.015, 2.6, mat(C.ink), dx, -1.3, 0, 6)));
    return Object.assign(add(at(sign, x, 7, -3.4)), { plate });
  });

  // Ideas, and the wagons that carry them.
  w.cards = { nell: ideaCard("Who's due\nthis year?", "due", C.red, [["forum", "12 Mar"], ["review", "3 May"], ["article", "20 Jun"]]), soot: ideaCard("Soot colour\nchart", "soot", C.plum, [["forum", "9 Jan"]]), ladder: ideaCard("Ladder\nsharing", "ladder", C.denim, [["review", "28 Feb"], ["forum", "17 Apr"], ["forum", "2 Jul"]]) };
  w.wagons = {};
  for (const name of ["empty", "nell", "soot", "ladder"]) w.wagons[name] = add(wagon());
  for (const name of ["nell", "soot", "ladder"]) w.wagons[name].load.add(w.cards[name]);
  w.flag = group(cyl(0.03, 0.03, 1.5, mat(C.pine), -0.95, 0.75, 0, 8), at(board(1.9, 0.72, (g, cw, ch) => {
    g.fillStyle = C.paper;
    g.fillRect(0, 0, cw, ch);
    words(g, "0 ideas  ✓", cw / 2, 0.5, 0.44, { align: "center" });
  }, { glow: 0.24 }), 0.02, 1.15, 0));
  w.wagons.empty.load.add(w.flag);

  // The critic's rods.
  w.rods = ["Real?", "Would pay?", "Buildable?", "Low risk?"].map((text, i) => {
    const bead = mesh(new THREE.SphereGeometry(0.27, 32, 20), new THREE.MeshPhysicalMaterial({ color: C.brass, roughness: 0.3, clearcoat: 1 }));
    const plate = board(1.42, 0.42, (g, cw, ch) => {
      g.fillStyle = C.ink;
      g.fillRect(0, 0, cw, ch);
      words(g, text, cw / 2, 0.295, 0.25, { font: SANS, weight: 700, fill: C.paper, align: "center" });
    }, { glow: 0.2 });
    const rod = group(box(1.46, 0.5, 0.5, mat(C.walnut), 0, 0.25, 0), cyl(0.05, 0.05, 2.7, brass(), 0, 1.75, 0, 16), at(plate, 0, 0.26, 0.27), bead, ball(0.09, brass(), 0, 3.12, 0));
    add(at(rod, 20.7 + i * 1.62, 1.72, -3.1));
    return Object.assign(rod, { bead });
  });
  add(box(6.9, 1.7, 1.1, mat("#ffffff", { map: wood("#7a4d30", 88, 3, [1, 0.4]) }), 23.13, 0.85, -3.1));

  // The test: a page on an easel, notes, shops, two jars.
  const page = board(3.3, 2.5, (g, cw, ch) => {
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, cw, ch);
    g.fillStyle = "#e6e9ee";
    g.fillRect(0, 0, cw, 0.34);
    g.fillStyle = "#fff";
    g.fillRect(0.3, 0.07, 2.4, 0.2);
    words(g, "name.autoshed.app", 0.38, 0.225, 0.155, { font: SANS, weight: 600 });
    words(g, "Know which chimney\nis due next", 0.25, 0.8, 0.33, { font: SANS, weight: 800, fit: cw - 0.5 });
    words(g, "An idea for one-person sweeps.", 0.25, 1.45, 0.17, { font: SANS, weight: 500, fill: "#4b5468" });
    g.fillStyle = C.teal;
    g.beginPath();
    g.roundRect(0.25, 1.72, 1.65, 0.42, 0.1);
    g.fill();
    words(g, "I'd try it", 1.075, 2.005, 0.22, { font: SANS, weight: 700, fill: "#fff", align: "center" });
    icon(g, "due", 2.8, 1.95, 0.5);
  });
  w.page = add(at(group(at(page, 0, 2.55, 0.1), box(3.5, 0.14, 0.34, mat(C.pine), 0, 1.22, 0.12), ...[-1.1, 1.1].map((x) => {
    const leg = box(0.12, 3.9, 0.12, mat(C.pine), x, 1.95, -0.1);
    leg.rotation.z = -x * 0.08;
    return leg;
  })), 32.7, 0, -3.4));
  w.page.rotation.y = 0.06;
  // Sometimes an early version stands beside the page: the app in cardboard.
  w.early = add(at(board(1.2, 2.1, (g, cw, ch) => {
    g.fillStyle = "#d9b27c";
    g.fillRect(0, 0, cw, ch);
    g.fillStyle = "#fbf3e0";
    g.fillRect(0.12, 0.16, cw - 0.24, ch - 0.32);
    words(g, "early\nversion", cw / 2, 0.56, 0.32, { align: "center", fit: cw - 0.36 });
    g.strokeStyle = "#8c93a3";
    g.lineWidth = 0.03;
    for (let i = 0; i < 3; i++) g.strokeRect(0.24, 1.15 + i * 0.27, cw - 0.48, 0.2);
  }, { depth: 0.14 }), 35.05, 1.07, -2.9));
  // Zach's writing desk, sloped towards the camera.
  const slope = box(4.6, 0.12, 1.35, mat(C.pine), 0, 1.02, 0);
  slope.rotation.x = 0.42;
  w.desk = add(at(group(slope, ...[-2, 2].flatMap((x) => [-0.4, 0.4].map((z) => box(0.14, 1.05 - z * 0.45, 0.14, mat(C.walnut), x, 0.5 - z * 0.22, z)))), 30, 0, 2.55));
  w.shops = [0, 1, 2, 3].map((i) => {
    const shop = house(1.5, 1.15, 1.1, walls[(i * 2 + 1) % 6], roofs[i], { chimney: false, seed: 800 + i, lit: [] });
    shop.add(box(1.4, 0.1, 0.5, mat([C.red, C.teal, C.yellow, C.plum][i]), 0, 1.12, 0.75));
    return add(at(shop, 35.2 + i * 1.5, 4.28, -5.0));
  });
  add(box(6.5, 0.16, 1.7, mat(C.walnut), 37.45, 4.2, -5.05));
  w.notes = [0, 1, 2, 3].map((i) => {
    const note = board(1.15, 0.8, (g, cw, ch) => {
      g.fillStyle = "#fffaf0";
      g.fillRect(0, 0, cw, ch);
      words(g, ["Hello,", "Hi there,", "Hello,", "Hi,"][i], 0.1, 0.25, 0.22);
      g.strokeStyle = "#8c93a3";
      g.lineWidth = 0.028;
      for (let k = 0; k < 3; k++) {
        g.beginPath();
        g.moveTo(0.1, 0.38 + k * 0.13);
        g.lineTo(0.95 - k * 0.12, 0.38 + k * 0.13);
        g.stroke();
      }
    }, { depth: 0.015, px: 220 });
    const ok = board(0.66, 0.36, (g, cw, ch) => {
      g.fillStyle = C.denim;
      g.fillRect(0, 0, cw, ch);
      words(g, "SENT", cw / 2, 0.255, 0.21, { font: SANS, weight: 800, fill: "#fff", align: "center" });
    }, { depth: 0.012 });
    ok.position.set(0.22, -0.12, 0.02);
    note.add(ok);
    return Object.assign(add(note), { ok });
  });
  w.stamp = add(group(box(0.5, 0.2, 0.5, mat(C.walnut), 0, 0.1, 0), cyl(0.09, 0.13, 0.4, mat(C.walnut), 0, 0.4, 0), ball(0.17, brass(), 0, 0.68, 0)));
  w.table = add(at(group(box(4.2, 0.16, 1.3, mat(C.pine), 0, 1.65, 0), ...[-1.9, 1.9].flatMap((x) => [-0.5, 0.5].map((z) => box(0.16, 1.6, 0.16, mat(C.walnut), x, 0.8, z)))), 37.9, 0, -2.5));
  const glass = new THREE.MeshPhysicalMaterial({ color: "#e4f6f7", transparent: true, opacity: 0.24, roughness: 0.05, clearcoat: 1, side: 2, depthWrite: false });
  w.jars = [36.9, 38.9].map((x) => {
    const wall = mesh(new THREE.CylinderGeometry(0.72, 0.72, 2.05, 48, 1, true), glass, 0, 1.05, 0);
    const lip = mesh(new THREE.TorusGeometry(0.72, 0.05, 12, 48).rotateX(Math.PI / 2), glass, 0, 2.08, 0);
    const foot = cyl(0.72, 0.72, 0.06, glass, 0, 0.03, 0);
    for (const part of [wall, lip, foot]) {
      part.castShadow = false;
      part.userData.flat = true;
      part.renderOrder = 3;
    }
    const string = mesh(new THREE.TorusGeometry(0.75, 0.05, 12, 60).rotateX(Math.PI / 2), own(mat(C.red)), 0, 1.22, 0);
    const tag = board(1.22, 0.42, (g, cw, ch) => {
      g.fillStyle = C.red;
      g.fillRect(0, 0, cw, ch);
      words(g, "pass mark", cw / 2, 0.29, 0.25, { font: SANS, weight: 700, fill: "#fff", align: "center", fit: cw - 0.16 });
    }, { depth: 0.02, glow: 0.12 });
    const mark = group(string, at(tag, 0, 1.22, 0.84));
    const told = at(board(1.22, 0.42, (g, cw, ch) => {
      g.fillStyle = x > 38 ? C.good : C.ink;
      g.fillRect(0, 0, cw, ch);
      words(g, x > 38 ? "reached" : "too few", cw / 2, 0.29, 0.25, { font: SANS, weight: 700, fill: "#fff", align: "center", fit: cw - 0.16 });
    }, { depth: 0.02, glow: 0.2 }), 0, 1.22, 0.88);
    const name = at(board(1.8, 0.68, (g, cw, ch) => {
      g.fillStyle = C.paper;
      g.fillRect(0, 0, cw, ch);
      words(g, x > 38 ? "Nell's idea" : "Ladder sharing", cw / 2, 0.27, 0.27, { font: SANS, weight: 700, align: "center", fit: cw - 0.16 });
      words(g, "replies", cw / 2, 0.57, 0.27, { font: SANS, weight: 700, fill: C.red, align: "center", fit: cw - 0.16 });
    }, { glow: 0.15 }), 0, -0.24, 0.85);
    return Object.assign(add(at(group(wall, lip, foot, mark, told, name), x, 1.73, -2.4)), { mark, told });
  });
  const replyRnd = random(31);
  w.replies = [2, 9].map((count, j) => Array.from({ length: count }, (_, i) => {
    const reply = mesh(new RoundedBoxGeometry(0.58, 0.3, 0.42, 3, 0.05), mat(["#fff6e2", "#ffd9c7", "#d5ecf0", "#ffe9a8"][i % 4]));
    reply.add(ball(0.05, mat(C.red), 0, 0.15, 0));
    const angle = replyRnd() * 6.28;
    const r = 0.27;
    return Object.assign(add(reply), {
      rest: new THREE.Vector3(w.jars[j].position.x + Math.cos(angle) * r, 1.95 + Math.floor(i / 2) * 0.34, -2.4 + (i % 2 ? 1 : -1) * r * 0.8),
      turn: replyRnd() * 3,
    });
  }));

  // The app: a phone on a wagon, with parts that click in.
  const screen = (x, y, cw, ch, draw, glow = 0.12) => at(board(cw, ch, draw, { depth: 0.07, glow, px: 220 }), x, y, 0.2);
  const app = group(box(2.5, 4.1, 0.32, mat("#222938", { roughness: 0.35 }), 0, 2.05, 0, 0.15), box(2.24, 3.84, 0.02, mat("#f4efe3"), 0, 2.05, 0.165, 0.01));
  const parts = ["Sign-in", "Database", "Payments"].map((text, i) => screen(0, 0.38 + i * 0.42, 2.1, 0.37, (g, cw, ch) => {
    g.fillStyle = [C.denim, "#28707a", "#7a5a2c"][i];
    g.fillRect(0, 0, cw, ch);
    words(g, text, 0.36, 0.265, 0.24, { font: SANS, weight: 700, fill: "#fff" });
    g.fillStyle = C.good;
    g.beginPath();
    g.arc(0.19, 0.185, 0.07, 0, 7);
    g.fill();
  }));
  const tiles = [
    screen(0, 3.6, 2.1, 0.55, (g, cw, ch) => {
      g.fillStyle = C.red;
      g.fillRect(0, 0, cw, ch);
      words(g, "Due this month", cw / 2, 0.37, 0.29, { font: SANS, weight: 800, fill: "#fff", align: "center", fit: cw - 0.3 });
    }),
    ...[["Hale", "Tue"], ["Ortiz", "Wed"], ["Finch", "Fri"]].map(([who, day], i) => screen(0, 3.0 - i * 0.53, 2.1, 0.47, (g, cw, ch) => {
      g.fillStyle = "#ffffff";
      g.fillRect(0, 0, cw, ch);
      icon(g, "due", 0.25, 0.31, 0.24);
      words(g, who, 0.52, 0.325, 0.29, { font: SANS, weight: 700 });
      words(g, day, 1.95, 0.325, 0.27, { font: SANS, weight: 600, fill: C.teal, align: "right" });
    })),
  ];
  app.add(...parts, ...tiles);
  w.app = Object.assign(app, { parts, tiles });
  w.appWagon = add(wagon());
  w.appWagon.load.add(app);
  const tick = board(0.7, 0.7, (g) => {
    g.fillStyle = C.good;
    g.fillRect(0, 0, 0.7, 0.7);
    g.strokeStyle = "#fff";
    g.lineWidth = 0.12;
    g.beginPath();
    g.moveTo(0.15, 0.37);
    g.lineTo(0.3, 0.52);
    g.lineTo(0.56, 0.19);
    g.stroke();
  }, { glow: 0.6 });
  w.tick = tick;
  // The pointer of the test browser.
  const arrow = new THREE.Shape([[0, 0], [0, -0.95], [0.24, -0.72], [0.4, -1.08], [0.56, -1.0], [0.41, -0.66], [0.72, -0.64]].map(([x, y]) => new THREE.Vector2(x, y)));
  const layer = (size, z, colour) => mesh(new THREE.ExtrudeGeometry(arrow, { depth: 0.05, bevelEnabled: true, bevelSize: size, bevelThickness: 0.02 }), mat(colour), 0, 0, z);
  w.pointer = add(group(layer(0.085, 0, "#f4efe3"), layer(0.005, 0.06, C.ink)));

  // The line of checks.
  w.arches = X.arches.map((x, i) => {
    const lamp = new THREE.MeshStandardMaterial({ color: "#39404d", emissive: "#000000", emissiveIntensity: 2.4, roughness: 0.3 });
    const post = mat("#2d5963");
    const text = ["types", "style", "tests", "build", "browser"][i];
    const arch = group(box(0.42, 5.3, 0.42, post, 0, 2.65, -1.7), box(0.5, 0.5, 3.3, post, 0, 5.35, -0.25), box(0.2, 1.5, 0.2, post, 0, 4.75, -1.15));
    const plate = board(1.75, 0.55, (g, cw, ch) => {
      g.fillStyle = C.ink;
      g.fillRect(0, 0, cw, ch);
      words(g, text, cw / 2, 0.39, 0.37, { font: SANS, weight: 700, fill: C.paper, align: "center" });
    }, { glow: 0.2 });
    arch.children[2].rotation.x = -0.75;
    arch.add(at(plate, 0, 5.35, 1.44), ball(0.34, lamp, 0, 5.95, 1.1));
    const light = new THREE.PointLight("#58d68a", 0, 6, 1.8);
    light.position.set(0, 5.6, 2.2);
    if (i === 4) arch.add(light);
    return Object.assign(add(at(arch, x, 0, 0)), { lamp, light });
  });
  const stripes = canvas(512, 64, (g) => {
    for (let i = 0; i < 8; i++) {
      g.fillStyle = i % 2 ? "#fff" : C.red;
      g.fillRect(i * 64, 0, 64, 64);
    }
  });
  // A level-crossing arm: it hangs up beside the last post and swings down across the track.
  const disc = new THREE.CylinderGeometry(0.5, 0.5, 0.12, 48).rotateX(Math.PI / 2);
  const bar = group(
    mesh(new THREE.BoxGeometry(0.16, 0.34, 3.7), new THREE.MeshStandardMaterial({ map: stripes }), 0, 0, 1.85),
    at(group(mesh(disc, mat(C.red)), box(0.62, 0.17, 0.04, mat("#f4efe3"), 0, 0, 0.07, 0.01)), 0, 0, 3.75),
  );
  w.barrier = add(at(bar, X.arches[4] + 0.42, 1.6, -1.7));

  // Night round: a ring path, three lamps, a bell.
  w.ring = add(at(mesh(new THREE.RingGeometry(2.5, 2.75, 90).rotateX(-Math.PI / 2), mat("#f3c65f")), X.app, 0.03, 0));
  w.checks = ["It answers", "Stays private"].map((text, i) => {
    const glow = new THREE.MeshStandardMaterial({ color: "#3a404c", emissive: "#000", emissiveIntensity: 2 });
    const plate = board(3.3, 0.78, (g, cw, ch) => {
      g.fillStyle = C.ink;
      g.fillRect(0, 0, cw, ch);
      words(g, text, 0.8, 0.52, 0.4, { font: SANS, weight: 700, fill: C.paper, fit: cw - 0.98 });
    }, { glow: 0.4 });
    const sign = group(plate, ball(0.2, glow, -1.25, 0, 0.08));
    return Object.assign(add(at(sign, X.app + 3.55, 5.32 - i * 0.84, -1.6)), { glow });
  });
  w.checkPost = add(box(0.16, 5, 0.16, mat(C.walnut), X.app + 3.55, 2.5, -1.75));
  const bellMetal = new THREE.MeshStandardMaterial({ color: "#f0b23c", metalness: 1, roughness: 0.22 });
  const bellShape = [[0.02, 0.8], [0.2, 0.76], [0.32, 0.5], [0.4, 0.2], [0.6, 0]].map(([x, y]) => new THREE.Vector2(x, y));
  const bell = group(mesh(new THREE.LatheGeometry(bellShape, 40), Object.assign(bellMetal, { side: 2 })), ball(0.12, brass(), 0, 0.02, 0));
  bell.children.forEach((c) => (c.position.y -= 0.8));
  w.bell = add(at(bell, 61.7, 5.2, -2.1));
  w.bellPost = add(group(box(0.16, 5.5, 0.16, mat(C.walnut), 60.9, 2.75, -2.1), box(1.1, 0.14, 0.14, mat(C.walnut), 61.35, 5.4, -2.1)));
  w.cord = add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 8), mat(C.red)));

  // Steps for the end: trust still to be earned.
  w.steps = [0, 1, 2, 3].map((i) => add(box(1.5, 0.55 * (i + 1), 1.5, mat(["#e6d3ac", "#ddc18a", "#d3ae66", "#e0a63a"][i]), 56.6 + i * 1.5, 0, 2.1)));
  // The levers that open the floor: only Zach pulls them.
  w.levers = [[24.3, 2.35], [37.75, 2.35]].map(([x, z]) => {
    const knob = ball(0.17, mat(C.red), 0, 0.95, 0);
    const arm = at(group(cyl(0.05, 0.05, 0.95, brass(), 0, 0.47, 0, 12), knob), 0, 0.55, 0);
    return Object.assign(add(at(group(box(0.5, 0.55, 0.5, mat(C.walnut), 0, 0.275, 0), arm), x, 0, z)), { arm, knob });
  });
  // The real app that people can be invited to: not Nell's, so it looks different.
  w.realApp = add(board(1.05, 1.95, (g, cw, ch) => {
    g.fillStyle = "#2b4a8c";
    g.fillRect(0, 0, cw, ch);
    g.fillStyle = "#f4f7ff";
    g.fillRect(0.08, 0.14, cw - 0.16, ch - 0.28);
    words(g, "the real\napp", cw / 2, 0.5, 0.24, { font: SANS, weight: 800, fill: "#2b4a8c", align: "center", fit: cw - 0.28 });
    g.fillStyle = "#b9c8ee";
    for (let i = 0; i < 3; i++) g.fillRect(0.18, 0.95 + i * 0.27, cw - 0.36, 0.18);
  }, { depth: 0.12, glow: 0.35 }));
  w.realApp.geometry.translate(0, 0.975, 0);
  w.realApp.scale.setScalar(1.3);
  w.realApp.rotation.y = -0.45;

  // Nell's list, at the end.
  w.list = add(board(1.05, 1.35, (g, cw, ch) => {
    g.fillStyle = "#fffdf6";
    g.fillRect(0, 0, cw, ch);
    g.fillStyle = C.red;
    g.fillRect(0, 0, cw, 0.3);
    words(g, "Due", cw / 2, 0.23, 0.24, { font: SANS, weight: 800, fill: "#fff", align: "center" });
    ["Hale", "Ortiz", "Finch"].forEach((n, i) => words(g, n, 0.32, 0.6 + i * 0.3, 0.26, { font: SANS, weight: 600 }));
    g.strokeStyle = C.good;
    g.lineWidth = 0.05;
    g.beginPath();
    g.moveTo(0.1, 0.52);
    g.lineTo(0.16, 0.58);
    g.lineTo(0.26, 0.42);
    g.stroke();
  }, { depth: 0.05 }));

  // Light.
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
  w.fill = new THREE.PointLight("#ffd9a0", 0, 30, 1.4);
  add(w.fill);
  w.drawerLight = new THREE.PointLight("#ffbe7a", 0, 12, 1.5);
  add(w.drawerLight);
  return w;
}

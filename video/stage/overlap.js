/**
 * Finds things that pass through each other. Every mesh in the set counts as the convex hull of its points, shrunk by
 * SLACK on each side so that things may rest against one another. A frame's answer is the list of pairs that overlap,
 * where at least one of the two moves; the ground and the camera count as things too.
 */
import * as THREE from "three";

/** How far two things may sink into each other before it counts: a centimetre and a half on a two-metre person. */
export const SLACK = 0.012;
const CAMERA = 0.3; // the camera is a ball this wide

/* ---------- do two convex shapes meet? (Gilbert, Johnson and Keerthi's method) ---------- */

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const less = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const minus = (a) => [-a[0], -a[1], -a[2]];

function furthest(points, d) {
  let best = 0;
  let most = -Infinity;
  for (let i = 0; i < points.length; i += 3) {
    const v = points[i] * d[0] + points[i + 1] * d[1] + points[i + 2] * d[2];
    if (v > most) [most, best] = [v, i];
  }
  return [points[best], points[best + 1], points[best + 2]];
}

/** Narrows the simplex to the part nearest the origin; returns the next direction, or null when it holds the origin. */
function nearest(s) {
  const o = minus(s[0]);
  if (s.length === 2) {
    const ab = less(s[1], s[0]);
    if (dot(ab, o) > 0) return cross(cross(ab, o), ab);
    s.length = 1;
    return o;
  }
  if (s.length === 3) {
    const [a, b, c] = s;
    const ab = less(b, a);
    const ac = less(c, a);
    const abc = cross(ab, ac);
    if (dot(cross(abc, ac), o) > 0 && dot(ac, o) > 0) {
      s.splice(0, 3, a, c);
      return cross(cross(ac, o), ac);
    }
    if (dot(cross(ab, abc), o) > 0 || dot(cross(abc, ac), o) > 0) {
      s.splice(0, 3, a, b);
      return nearest(s);
    }
    if (dot(abc, o) > 0) return abc;
    s.splice(0, 3, a, c, b);
    return minus(abc);
  }
  const [a, b, c, d] = s;
  const [ab, ac, ad] = [less(b, a), less(c, a), less(d, a)];
  if (dot(cross(ab, ac), o) > 0) s.splice(0, 4, a, b, c);
  else if (dot(cross(ac, ad), o) > 0) s.splice(0, 4, a, c, d);
  else if (dot(cross(ad, ab), o) > 0) s.splice(0, 4, a, d, b);
  else return null;
  return nearest(s);
}

export function meet(p, q) {
  const support = (d) => less(furthest(p, d), furthest(q, minus(d)));
  let d = [1, 0.31, 0.17];
  const simplex = [support(d)];
  d = minus(simplex[0]);
  for (let i = 0; i < 40; i++) {
    if (dot(d, d) < 1e-14) return true; // the origin lies on the simplex: they touch
    const point = support(d);
    if (dot(point, d) <= 0) return false;
    simplex.unshift(point);
    d = nearest(simplex);
    if (!d) return true;
  }
  return true; // no answer in time is a graze: say so, and let a person look
}

/** Roughly how deep: the least overlap along the two shapes' own axes. */
function depth(p, q) {
  let least = Infinity;
  for (const axis of [...p.axes, ...q.axes, ...p.axes.flatMap((a) => q.axes.map((b) => cross(a, b)))]) {
    const size = Math.hypot(...axis);
    if (size < 1e-3) continue;
    const reach = (points, d) => dot(furthest(points, d), d) / size;
    least = Math.min(least, reach(p.points, axis) + reach(q.points, minus(axis)));
  }
  return least;
}

/* ---------- the set's shapes ---------- */

/** Directions spread over a ball, to thin a round shape's points down to the ones that matter. */
const AROUND = Array.from({ length: 90 }, (_, i) => {
  const y = 1 - (2 * i + 1) / 90;
  const r = Math.sqrt(1 - y * y);
  return [Math.cos(i * 2.39996) * r, y, Math.sin(i * 2.39996) * r];
}).concat([-1, 1].flatMap((x) => [-1, 1].flatMap((y) => [-1, 1].map((z) => [x, y, z]))));

const hulls = new Map();
function hull(geometry) {
  if (!hulls.has(geometry)) {
    const { array } = geometry.attributes.position;
    const spread = AROUND.map((d) => furthest(array, d));
    const kept = array.length > 3 * spread.length ? new Map(spread.map((p) => [p.join(), p])) : new Map();
    if (!kept.size)
      for (let i = 0; i < array.length; i += 3)
        kept.set([array[i], array[i + 1], array[i + 2]].join(), [array[i], array[i + 1], array[i + 2]]);
    geometry.computeBoundingBox();
    hulls.set(geometry, { points: [...kept.values()], box: geometry.boundingBox });
  }
  return hulls.get(geometry);
}

const spot = new THREE.Vector3();
const size = new THREE.Vector3();

function place(shape) {
  const { mesh, points } = shape;
  const { points: flat, box } = hull(mesh.geometry);
  const m = mesh.matrixWorld;
  const [centre, half] = [box.getCenter(new THREE.Vector3()), box.getSize(new THREE.Vector3()).multiplyScalar(0.5)];
  size.setFromMatrixScale(m);
  const keep = ["x", "y", "z"].map((k) => Math.max(0.02, 1 - SLACK / Math.max(1e-6, half[k] * size[k])));
  shape.low = [Infinity, Infinity, Infinity];
  shape.high = [-Infinity, -Infinity, -Infinity];
  flat.forEach(([x, y, z], i) => {
    spot
      .set(
        centre.x + (x - centre.x) * keep[0],
        centre.y + (y - centre.y) * keep[1],
        centre.z + (z - centre.z) * keep[2],
      )
      .applyMatrix4(m);
    [spot.x, spot.y, spot.z].forEach((v, k) => {
      points[i * 3 + k] = v;
      if (v < shape.low[k]) shape.low[k] = v;
      if (v > shape.high[k]) shape.high[k] = v;
    });
  });
  const e = m.elements;
  shape.axes = [
    [e[0], e[1], e[2]],
    [e[4], e[5], e[6]],
    [e[8], e[9], e[10]],
  ];
}

const apart = (a, b) =>
  a.low[0] > b.high[0] ||
  b.low[0] > a.high[0] ||
  a.low[1] > b.high[1] ||
  b.low[1] > a.high[1] ||
  a.low[2] > b.high[2] ||
  b.low[2] > a.high[2];

export function makeOverlap({ scene, solids, ground }) {
  scene.updateMatrixWorld(true);
  const shapes = [];
  const known = new Set();
  for (const { name, object, moves } of solids) {
    object.traverse((mesh) => {
      known.add(mesh);
      if (!mesh.isMesh || mesh.userData.ghost) return;
      const line = []; // from the mesh up to the scene: hidden anywhere on it, it isn't there
      for (let o = mesh; o; o = o.parent) line.push(o);
      shapes.push({
        name: mesh.userData.part ? `${name}'s ${mesh.userData.part}` : name,
        owner: name,
        mesh,
        line,
        moves,
        points: new Float32Array(hull(mesh.geometry).points.length * 3),
      });
    });
  }
  const strays = [];
  scene.traverse((mesh) => {
    if (mesh.isMesh && !known.has(mesh) && !ground.includes(mesh) && !mesh.userData.ghost && !mesh.userData.flat)
      strays.push(mesh.geometry.type);
  });
  if (strays.length)
    throw new Error(`${strays.length} things in the set have no name, so nothing checks them: ${[...new Set(strays)]}`);

  const still = shapes.filter((shape) => !shape.moves);
  const moving = shapes.filter((shape) => shape.moves);
  for (const shape of still) {
    place(shape);
    shape.where = shape.mesh.matrixWorld.toArray().join();
  }
  const eye = {
    name: "camera",
    owner: "camera",
    axes: [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ],
    points: new Float32Array(AROUND.length * 3),
  };
  const thrown = (list) =>
    list.filter((shape) => shape.line.every((o) => o.visible) && shape.mesh.getWorldScale(size).length() > 0.05);

  /** The pairs that overlap now, as [one, other, depth]; `view` is where the camera is. */
  return function overlaps(view) {
    scene.updateMatrixWorld();
    const found = new Map();
    const note = (a, b, deep) => {
      const key = [a, b].sort().join(" | ");
      found.set(key, Math.max(found.get(key) ?? 0, deep));
    };
    AROUND.forEach((d, i) => d.forEach((v, k) => (eye.points[i * 3 + k] = view[k] + (v / Math.hypot(...d)) * CAMERA)));
    eye.low = [0, 1, 2].map((k) => view[k] - CAMERA);
    eye.high = [0, 1, 2].map((k) => view[k] + CAMERA);
    const here = thrown(moving);
    const round = thrown(still);
    for (const shape of here) {
      place(shape);
      if (shape.low[1] < -0.004) note(shape.name, "ground", -shape.low[1]);
    }
    if (eye.low[1] < 0) note("camera", "ground", -eye.low[1]);
    const compare = (a, b) => {
      if (a.owner !== b.owner && !apart(a, b) && meet(a.points, b.points)) note(a.name, b.name, depth(a, b));
    };
    here.forEach((a, i) => {
      for (const b of round) compare(a, b);
      for (let j = i + 1; j < here.length; j++) compare(a, here[j]);
      compare(a, eye);
    });
    const stirred = round.filter((b) => b.mesh.matrixWorld.toArray().join() !== b.where).map((b) => b.name);
    if (stirred.length)
      throw new Error(`These move, but the set says they stand still: ${[...new Set(stirred)].join(", ")}`);
    for (const b of round) compare(eye, b);
    return [...found].map(([pair, deep]) => [...pair.split(" | "), deep]);
  };
}

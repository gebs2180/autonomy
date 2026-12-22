/* How things get about: driving a route, and passing a thing from hook to hand to table. Both are worked out from the
   time alone, so any frame can be drawn on its own. */
import * as THREE from "three";

import { io, part } from "./look.js";

const { PI, atan2, hypot, max, min } = Math;
/** Half the time over which corners, starts and stops are rounded off. */
const EASE = 0.3;
const TAPS = [-0.875, -0.625, -0.375, -0.125, 0.125, 0.375, 0.625, 0.875].map((k) => [k * EASE, (1 - Math.abs(k)) / 4]);

/** One route of marks `[time, x, z, how]`. `how`: nothing drives nose first, "back" reverses, a number turns to that
    heading on the way (0 looks along +x, PI / 2 away from the camera, -PI / 2 towards it). */
function route(marks) {
  const legs = [];
  let heading = typeof marks[0][3] === "number" ? marks[0][3] : 0;
  let run = 0;
  for (let i = 1; i < marks.length; i++) {
    const [t0, x0, z0] = marks[i - 1];
    const [t1, x1, z1, how] = marks[i];
    const far = hypot(x1 - x0, z1 - z0);
    const from = { heading, run };
    let to = heading;
    if (typeof how === "number") to = how;
    else if (far > 0.01) {
      to = atan2(-(z1 - z0), x1 - x0) + (how === "back" ? PI : 0);
      to += 2 * PI * Math.round((heading - to) / (2 * PI));
      from.heading = to;
    }
    run += how === "back" ? -far : far;
    legs.push({ t0, t1, x0, x1, z0, z1, h0: from.heading, h1: to, r0: from.run, r1: run });
    heading = to;
  }
  const raw = (t) => {
    let leg = legs[0];
    for (const next of legs) if (next.t0 <= t) leg = next;
    const k = part(t, leg.t0, leg.t1);
    return [
      leg.x0 + (leg.x1 - leg.x0) * k,
      leg.z0 + (leg.z1 - leg.z0) * k,
      leg.h0 + (leg.h1 - leg.h0) * k,
      leg.r0 + (leg.r1 - leg.r0) * k,
    ];
  };
  return (t) => {
    const sum = [0, 0, 0, 0];
    for (const [dt, weight] of TAPS) raw(t + dt).forEach((v, i) => (sum[i] += v * weight));
    const [ahead, behind] = [raw(t + EASE / 2), raw(t - EASE / 2)];
    return {
      x: sum[0],
      z: sum[1],
      ry: sum[2],
      run: sum[3],
      speed: hypot(ahead[0] - behind[0], ahead[1] - behind[1]) / EASE,
    };
  };
}

/** Several routes, one after another: at a cut in the film a thing may start again from somewhere else. A route is its
    marks, or `{ marks, from }` when it counts from later than its first mark. */
export function drive(...routes) {
  const all = routes.map((r) => ({ from: r.from ?? (r.marks ?? r)[0][0], pose: route(r.marks ?? r) }));
  return (t) => (all.findLast((r) => r.from <= t) ?? all[0]).pose(t);
}

/** Where a carried thing is. `steps`: `[time, place]`, a place being `[x, y, z, scale?]` or a function of time giving
    one; it takes `slow` seconds to get from one to the next. A step with `cut: true` is there at once. */
export function carry(steps, slow = 0.4) {
  const spot = (place, t) => (typeof place === "function" ? place(t) : place);
  return (t) => {
    const i = max(
      0,
      steps.findLastIndex(([when]) => when <= t),
    );
    const now = spot(steps[i][1], t);
    const { cut, over = slow, lift = 0 } = steps[i][2] ?? {};
    const k = i && !cut ? io(part(t, steps[i][0], steps[i][0] + over)) : 1;
    if (k === 1) return now;
    const old = spot(steps[i - 1][1], t);
    const at = [0, 1, 2, 3].map((c) => (old[c] ?? 1) + ((now[c] ?? 1) - (old[c] ?? 1)) * k);
    at[1] += lift * 4 * k * (1 - k);
    return at;
  };
}

/** How firmly a hand is on something held from `from` until `to`: 0 to 1, reaching out just before. */
export const grip = (t, from, to, reach = 0.35) => io(min(part(t, from - reach, from), 1 - part(t, to, to + reach)));

const local = new THREE.Vector3();
const up = new THREE.Vector3(0, 1, 0);
const along = new THREE.Vector3();
/** Puts an agent's two hands on world points, `firm` of the way from where they rest. */
export function reach(agent, points, firm) {
  agent.updateMatrixWorld(true);
  agent.arms.forEach((arm, i) => {
    arm.hand.position.copy(arm.rest);
    if (points && firm > 0) arm.hand.position.lerp(agent.worldToLocal(local.set(...points[i])), firm);
    along.copy(arm.hand.position).sub(arm.from);
    arm.rod.position.copy(arm.from).addScaledVector(along, 0.5);
    arm.rod.scale.set(1, along.length(), 1);
    arm.rod.quaternion.setFromUnitVectors(up, along.normalize());
  });
}

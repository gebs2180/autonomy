/** The thumbnail: Zach with the punched tag in front of the open shed, and the agents coming out with their tools. */
import * as cast from "./cast.js";
import { decisionTag, hands } from "./day.js";
import { at, C, camera, tint } from "./draw.js";
import * as props from "./props.js";
import { put, yard } from "./shed.js";
import { headline } from "./type.js";

const HOLD = 3;

export function thumbnail() {
  const stand = (x, z, turn = 0) => cast.walk(HOLD, [[0, x, z], [60, x, z]], { face: turn });
  camera({ x: -300, y: -352, zoom: 1.12, atX: 960, atY: 560 }, () => {
    const things = [
      put(cast.ops, HOLD, { ...stand(-82, 0.5), left: [-76, -84], other: { name: "wrench", s: 0.93, r: -0.35, draw: () => props.wrench() } }),
      put(cast.scout, HOLD, { ...stand(318, 1.1, -20), right: [84, -120], tool: { name: "lens", s: 0.93, draw: () => props.lens() } }),
      put(cast.checker, HOLD, { ...stand(112, 0.75), right: [62, -108], tool: { name: "lantern", s: 0.93, draw: () => props.lantern() } }),
      put(cast.zach, HOLD, {
        ...stand(-268, 2.1, 15), left: hands([-56, -14], [-124, -172], 1),
        other: { name: "Zach's tag", s: 0.95, r: -0.07, draw: () => decisionTag(3, -1, C.gold) },
        right: [66, -26],
        tool: { name: "Zach's punch", s: 0.42, r: 1.2, draw: () => at(-200, 0, {}, () => props.punch(0)) },
      }),
    ];
    yard({ ground: tint(C.gold, C.amber, 0.55), hill: "#FFD25E", open: 1, gone: ["wrench", "lens", "lantern"], things, clock: 1 });
  });
  headline(HOLD, "Agents / do the / work. / *Zach / decides.*", 0, 60, { x: 84, y: 218, size: 160, lead: 1.02, accent: C.brick });
}

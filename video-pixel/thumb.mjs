/** The picture shown before the film plays: the open shed with everyone setting off, drawn on the film's own grid. */
import { name } from "./buildings.mjs";
import { C, GLOW, Grid, H, savePng, W } from "./px.mjs";
import { actor, picture, putBench, putShed, putYard, using, walk } from "./stage.mjs";

const [X, Y, WIDE, HIGH, SCALE] = [72, 54, 240, 135, 8]; // the part of the grid that is shown, 1920x1080 once scaled
const CAM = 898;
const MIDDLE = CAM + W / 2;

const crew = [
  ["scout", "scout", 1010, 7, -1, "lamp"],
  ["critic", "critic", 1053, 7, -1, "scales"],
  ["builder", "builder", 1092, 7, 1, "wrench"],
  ["checker", "checker", 1134, 7, 1, "lantern"],
];

const shot = {
  from: 0,
  to: 1,
  cam: () => CAM,
  hour: () => ({ from: "dusk", to: "dusk", share: 0 }),
  clouds: () => 0.3,
  build(stage, t) {
    putYard(stage, t);
    putShed(stage, t, { left: 1, right: 1, away: crew.map(([, , , , , tool]) => tool) });
    putBench(stage);
    actor(stage, "Zach", "zach", { x: 1160, z: 1.5, dir: -1 }, t, { hands: [{ x: -9, y: -36 }] });
    for (const [id, kind, x, z, dir, tool] of crew) {
      const stands = walk([[0, x, z]], dir);
      const held = using(stage, id, stands, t, { tool, take: -9, state: { lit: true } });
      actor(stage, id, kind, stands, t, { ...held, eyes: "happy" });
    }
    stage.label((g) => {
      g.box(MIDDLE - 106, Y + 2, 212, 37, C.t0 + GLOW, C.k1 + GLOW);
      g.rect(MIDDLE - 105, Y + 3, 210, 1, C.t2 + GLOW);
      name(g, MIDDLE, Y + 7, 4, C.s5 + GLOW, { split: C.y3 + GLOW, shadow: C.k1 + GLOW });
    });
  },
};

const { pixels } = picture(new Grid(W, H), shot, 0.5);
const cut = new Uint8Array(WIDE * HIGH);
for (let y = 0; y < HIGH; y++) cut.set(pixels.subarray((y + Y) * W + X, (y + Y) * W + X + WIDE), y * WIDE);
savePng("out/autoshed-thumbnail.png", cut, WIDE, HIGH, SCALE);

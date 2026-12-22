/* How the set is seen: sky, light by time of day, camera moves and the lens (contact shadows, depth of field, glow). */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { GTAOPass } from "three/addons/postprocessing/GTAOPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** How far t is from a to b, 0 to 1. */
export const part = (t, a, b) => clamp((t - a) / (b - a));
export const io = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
export const soft = (k) => k * k * (3 - 2 * k);
export const out = (k) => 1 - (1 - k) ** 3;
export const fall = (k) => k * k;
/** Goes a little past the end and settles. */
export const back = (k) => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;
export const mix = (a, b, k) => (typeof a === "number" ? a + (b - a) * k : a.map((v, i) => v + (b[i] - v) * k));

/** A value that moves between [time, value] marks, resting where two neighbours are equal. */
export function track(t, marks, ease = io) {
  if (t <= marks[0][0]) return marks[0][1];
  for (let i = 1; i < marks.length; i++) {
    const [to, value, own] = marks[i];
    if (t < to) return mix(marks[i - 1][1], value, (own ?? ease)(part(t, marks[i - 1][0], to)));
  }
  return marks.at(-1)[1];
}

/** One smooth camera path through all marks: a curve that never swings past a mark. */
export function rail(marks) {
  const n = marks.length;
  const slopes = marks[0].slice(1).map((_, c) => {
    const d = [];
    for (let i = 0; i < n - 1; i++) d.push((marks[i + 1][c + 1] - marks[i][c + 1]) / (marks[i + 1][0] - marks[i][0]));
    return marks.map((_, i) => {
      if (i === 0 || i === n - 1) return 0;
      const [a, b] = [d[i - 1], d[i]];
      if (a * b <= 0) return 0;
      const [h0, h1] = [marks[i][0] - marks[i - 1][0], marks[i + 1][0] - marks[i][0]];
      return (3 * (h0 + h1)) / ((2 * h1 + h0) / a + (h1 + 2 * h0) / b);
    });
  });
  return (t) => {
    if (t <= marks[0][0]) return marks[0].slice(1);
    if (t >= marks[n - 1][0]) return marks[n - 1].slice(1);
    let i = 0;
    while (marks[i + 1][0] < t) i++;
    const h = marks[i + 1][0] - marks[i][0];
    const k = (t - marks[i][0]) / h;
    return slopes.map((m, c) => {
      const [p, q] = [marks[i][c + 1], marks[i + 1][c + 1]];
      return (
        p * (1 + 2 * k) * (1 - k) ** 2 + h * m[i] * k * (1 - k) ** 2 + q * k * k * (3 - 2 * k) + h * m[i + 1] * k * k * (k - 1)
      );
    });
  };
}

/* sun: colour, strength, direction · sky: top, horizon · hemi: strength · env: reflections · lamps · expo · bloom */
const DAY = {
  gold: { sun: "#ffc27a", power: 4.4, from: [0.75, 0.62, 0.62], top: "#5fa3bd", low: "#ffd9a0", hemi: 0.95, env: 0.35, lamps: 0, windows: 0, expo: 0.98 },
  dusk: { sun: "#ff9a5e", power: 2.6, from: [0.8, 0.5, 0.75], top: "#39527e", low: "#f2a07b", hemi: 0.7, env: 0.28, lamps: 16, windows: 0.9, expo: 1.0 },
  evening: { sun: "#8fa8e8", power: 0.75, from: [0.45, 0.8, 0.6], top: "#141d3d", low: "#3c4a7c", hemi: 0.42, env: 0.2, lamps: 46, windows: 1.8, expo: 1.08 },
  morning: { sun: "#ffe6bd", power: 3.9, from: [0.5, 0.75, 0.7], top: "#6fb7cf", low: "#e4f0e2", hemi: 1.05, env: 0.4, lamps: 0, windows: 0, expo: 0.96 },
  noon: { sun: "#fff2da", power: 3.6, from: [0.15, 1, 0.62], top: "#5aaed0", low: "#cfeaf0", hemi: 1.1, env: 0.42, lamps: 3, windows: 0, expo: 0.95 },
  sunset: { sun: "#ff8a55", power: 3.4, from: [-0.8, 0.42, 0.55], top: "#54467f", low: "#ff9f73", hemi: 0.72, env: 0.3, lamps: 14, windows: 1.2, expo: 1.0 },
  night: { sun: "#8ea9f5", power: 0.95, from: [-0.45, 0.85, 0.55], top: "#0b1230", low: "#27376b", hemi: 0.36, env: 0.18, lamps: 30, windows: 2.1, expo: 1.12 },
  dawn: { sun: "#ffc089", power: 3.7, from: [0.62, 0.52, 0.7], top: "#8cb9cf", low: "#ffe0b8", hemi: 0.95, env: 0.36, lamps: 5, windows: 0.5, expo: 1.0 },
};
for (const day of Object.values(DAY)) {
  for (const key of ["sun", "top", "low"]) day[key] = new THREE.Color(day[key]).toArray();
}

const LENS = {
  uniforms: { tDiffuse: { value: null }, tDepth: { value: null }, focus: { value: 10 }, open: { value: 1 }, near: { value: 0.5 }, far: { value: 400 } },
  vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  // Gathers a spiral of neighbours, each as wide as its own blur, so sharp things keep clean edges.
  fragmentShader: `
    varying vec2 vUv;
    uniform sampler2D tDiffuse, tDepth;
    uniform float focus, open, near, far;
    const float WIDEST = 15.0;
    float distanceAt(vec2 uv) {
      float z = texture2D(tDepth, uv).x;
      return near * far / (far - z * (far - near));
    }
    float blurAt(float d) { return clamp(max(abs(1.0 - focus / d) - 0.05, 0.0) * open, 0.0, WIDEST); }
    void main() {
      vec2 px = 1.0 / vec2(1920.0, 1080.0);
      float d = distanceAt(vUv);
      float own = blurAt(d);
      vec3 sum = texture2D(tDiffuse, vUv).rgb;
      float n = 1.0;
      float r = 0.5;
      for (float a = 0.0; a < 400.0; a += 2.39996323) {
        if (r > WIDEST) break;
        vec2 uv = vUv + vec2(cos(a), sin(a)) * px * r;
        vec3 c = min(texture2D(tDiffuse, uv).rgb, vec3(12.0));
        float sd = distanceAt(uv);
        float s = blurAt(sd);
        if (sd > d) s = min(s, own * 2.0);
        sum += mix(sum / n, c, smoothstep(r - 0.5, r + 0.5, s));
        n += 1.0;
        r += 0.62 / r;
      }
      gl_FragColor = vec4(sum / n, 1.0);
    }`,
};

export function makeLook(world, canvas) {
  const { scene } = world;
  const renderer = new THREE.WebGLRenderer({ canvas, preserveDrawingBuffer: true, powerPreference: "high-performance" });
  renderer.setSize(1920, 1080, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(300, 32, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: { top: { value: new THREE.Color() }, low: { value: new THREE.Color() } },
      vertexShader: "varying float h; void main() { h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "varying float h; uniform vec3 top, low; void main() { gl_FragColor = vec4(mix(low, top, smoothstep(-0.02, 0.55, h)), 1.0); }",
    }),
  );
  sky.userData.flat = true;
  scene.add(sky);
  scene.fog = new THREE.Fog("#fff", 60, 260);

  const camera = new THREE.PerspectiveCamera(35, 1920 / 1080, 0.5, 400);
  // The words sit at the bottom, so what the camera looks at sits above the middle.
  camera.setViewOffset(1920, 1080, 0, 120, 1920, 1080);

  const target = new THREE.WebGLRenderTarget(1920, 1080, { type: THREE.HalfFloatType, samples: 8 });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const contact = new GTAOPass(scene, camera, 1920, 1080);
  contact.updateGtaoMaterial({ radius: 0.9, distanceExponent: 1.3, thickness: 1.2, scale: 1.15, samples: 16 });
  contact.blendIntensity = 0.95;
  const hidden = [];
  contact._overrideVisibility = () => {
    scene.traverse((o) => {
      if (o.userData.flat && o.visible) {
        o.visible = false;
        hidden.push(o);
      }
    });
  };
  contact._restoreVisibility = () => hidden.splice(0).forEach((o) => (o.visible = true));
  composer.addPass(contact);
  const lens = new ShaderPass(LENS);
  lens.uniforms.tDepth.value = contact.depthTexture;
  composer.addPass(lens);
  const bloom = new UnrealBloomPass(new THREE.Vector2(960, 540), 0.2, 0.5, 1.15);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  function light(t, marks, look) {
    let i = 0;
    while (i < marks.length - 2 && marks[i + 1][0] <= t) i++;
    const k = soft(part(t, marks[i][0], marks[i + 1][0]));
    const [a, b] = [DAY[marks[i][1]], DAY[marks[i + 1][1]]];
    const now = Object.fromEntries(Object.keys(a).map((key) => [key, mix(a[key], b[key], k)]));
    world.sun.color.fromArray(now.sun);
    world.sun.intensity = now.power;
    // The shadow's window follows the camera in whole steps, so shadow edges don't crawl.
    const reach = look.span;
    const step = reach / 8;
    const centre = [look.x, 0, look.z].map((v) => Math.round(v / step) * step);
    world.sun.target.position.set(...centre);
    world.sun.position.set(...centre.map((v, c) => v + now.from[c] * 60));
    const box = world.sun.shadow.camera;
    if (box.right !== reach) {
      Object.assign(box, { left: -reach, right: reach, top: reach, bottom: -reach });
      box.updateProjectionMatrix();
    }
    world.sky.color.fromArray(now.top).lerp(new THREE.Color("#ffffff"), 0.45);
    world.sky.groundColor.fromArray(now.low).multiplyScalar(0.45);
    world.sky.intensity = now.hemi;
    scene.environmentIntensity = now.env;
    sky.material.uniforms.top.value.fromArray(now.top);
    sky.material.uniforms.low.value.fromArray(now.low);
    scene.fog.color.fromArray(now.low);
    renderer.toneMappingExposure = now.expo;
    for (const lamp of world.lamps) {
      lamp.light.intensity = now.lamps;
      lamp.glow.emissiveIntensity = 0.15 + now.lamps / 14;
    }
    for (const glow of world.lit) glow.emissiveIntensity = now.windows;
  }

  function shoot([x, y, z, tx, ty, tz, fov, open]) {
    camera.position.set(x, y, z);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.lookAt(tx, ty, tz);
    sky.position.copy(camera.position);
    lens.uniforms.focus.value = Math.hypot(tx - x, ty - y, tz - z);
    lens.uniforms.open.value = open;
    composer.render();
  }
  return { light, shoot };
}

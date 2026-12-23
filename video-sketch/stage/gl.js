/** Puts ink and wash on paper: the grain, the rough edge of a line, the dark rim of a drying wash, the desk. */
const VERTEX = `#version 300 es
in vec2 p; out vec2 uv; void main() { uv = p * 0.5 + 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv; out vec4 color;
uniform sampler2D ink, wash; uniform vec2 size; uniform vec3 cam; uniform vec4 page;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
void main() {
  vec2 px = vec2(uv.x, 1.0 - uv.y) * size;
  vec2 world = (px - vec2(size.x * 0.5, cam.y)) / cam.z + vec2(cam.x, 0.0);
  // The grain sits still on the paper; seen from further away its finest part blurs out.
  vec2 g = world * 0.42;
  float fine = clamp(cam.z * 1.3 - 0.25, 0.0, 1.0);
  float tooth = mix(0.5, noise(g * 1.9), fine) * 0.6 + noise(g * 0.55) * 0.4;
  float fibre = noise(vec2(world.x * 0.03, world.y * 0.42)) * 0.5 + noise(vec2(world.x * 0.36, world.y * 0.025)) * 0.5;
  float cloud = fbm(world * 0.0022);
  vec3 paper = vec3(0.957, 0.922, 0.850);
  paper *= 0.955 + 0.045 * tooth + 0.018 * fibre;
  paper *= mix(vec3(0.965, 0.945, 0.905), vec3(1.0), smoothstep(0.25, 0.7, cloud));

  // Wash: pulled about a little, stronger where the pigment settles and at its drying edge.
  vec2 pull = (vec2(fbm(world * 0.021), fbm(world * 0.021 + 31.0)) - 0.47) * 13.0 * cam.z;
  vec2 at = (px + pull) / size; at.y = 1.0 - at.y;
  vec3 w = textureLod(wash, at, 1.0).rgb;
  vec3 far = textureLod(wash, at, 4.6).rgb;
  vec3 rim = clamp(w - far, 0.0, 1.0) * 0.55;
  float settle = 0.62 + 0.62 * fbm(world * 0.017 + 9.0) + 0.16 * (tooth - 0.5);
  vec3 amount = clamp(w * settle + rim * w, 0.0, 1.35);
  paper *= mix(vec3(1.0), vec3(0.665, 0.640, 0.620), clamp(amount.b, 0.0, 1.0));
  paper *= mix(vec3(1.0), vec3(1.0, 0.78, 0.30), clamp(amount.g, 0.0, 1.0));
  paper = mix(paper, paper * vec3(0.88, 0.155, 0.105), clamp(amount.r * 1.08, 0.0, 1.0));

  // Ink: a slightly ragged edge where it runs into the tooth of the paper, and an uneven black.
  vec2 rag = (vec2(noise(world * 0.8), noise(world * 0.8 + 17.0)) - 0.5) * 1.1;
  vec2 iu = (px + rag) / size; iu.y = 1.0 - iu.y;
  vec3 i = texture(ink, iu).rgb;
  float black = i.r * (0.84 + 0.2 * smoothstep(0.15, 0.6, tooth) - 0.10 * smoothstep(0.55, 0.8, cloud));
  float pencil = i.b * (0.18 + 0.75 * smoothstep(0.35, 0.75, tooth));
  float red = i.g * (0.86 + 0.18 * smoothstep(0.1, 0.55, tooth));
  paper = mix(paper, vec3(0.45, 0.43, 0.43), clamp(pencil, 0.0, 1.0));
  paper = mix(paper, vec3(0.772, 0.125, 0.085) * (0.93 + 0.12 * tooth), clamp(red, 0.0, 1.0));
  paper = mix(paper, vec3(0.112, 0.102, 0.118), clamp(black, 0.0, 1.0));

  // The desk, once the camera is far enough back to see past the page.
  vec2 d = max(page.xy - world, world - page.zw);
  float outside = max(d.x, d.y);
  if (outside > -40.0) {
    float grain = fbm(vec2(world.x * 0.0018, world.y * 0.03)) * 0.6 + fbm(vec2(world.x * 0.006, world.y * 0.12)) * 0.4;
    vec3 desk = mix(vec3(0.335, 0.262, 0.205), vec3(0.47, 0.375, 0.295), grain);
    vec2 s = max(page.xy + vec2(20.0, 30.0) - world, world - page.zw - vec2(34.0, 46.0));
    float shadow = 1.0 - smoothstep(-30.0, 60.0, max(s.x, s.y));
    desk *= 1.0 - 0.5 * shadow;
    paper = mix(paper * (1.0 - 0.05 * smoothstep(-40.0, 0.0, outside)), desk, smoothstep(-1.5, 1.5, outside * min(1.0, cam.z * 2.0)));
  }
  vec2 v = uv - 0.5;
  paper *= 1.0 - 0.16 * smoothstep(0.35, 0.85, length(v * vec2(1.0, 0.85)));
  color = vec4(paper, 1.0);
}`;

export function compositor(canvas) {
  const gl = canvas.getContext("webgl2", { preserveDrawingBuffer: true, antialias: false });
  if (!gl) throw new Error("No WebGL 2");
  const program = gl.createProgram();
  for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  const place = (name) => gl.getUniformLocation(program, name);
  const textures = ["ink", "wash"].map((name, i) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, i ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.uniform1i(place(name), i);
    return texture;
  });
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  return (ink, wash, { x, y, zoom }, page) => {
    [ink, wash].forEach((source, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, textures[i]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      if (i) gl.generateMipmap(gl.TEXTURE_2D);
    });
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(place("size"), canvas.width, canvas.height);
    gl.uniform3f(place("cam"), x, y, zoom);
    gl.uniform4f(place("page"), ...page);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.finish();
  };
}

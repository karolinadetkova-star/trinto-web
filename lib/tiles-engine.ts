// @ts-nocheck -- plain WebGL2 internals; the exported API below is typed.
// Trinto · metallic tile field. Real-time WebGL2, no dependencies. Client-only.

export type TilesFinish = 'graphite' | 'champagne';
export type TilesOptions = {
  grid?: number;               // tiles per side (default 12)
  shift?: number;              // pushes the field right of the headline (0 on phones)
  shiftY?: number;             // pushes the field down (use on phones, where text sits on top)
  finish?: TilesFinish;        // graphite with gold edges (brand) or brushed champagne
  reducedMotion?: boolean;     // final pose, no animation
  pointerTarget?: HTMLElement; // element whose pointer moves lift the tiles
};
export type TilesHandle = {
  ok: boolean;                 // false when WebGL2 is unavailable: show the poster
  setProgress(p: number): void;
  setShift(s: number, sy?: number): void;
  jump(p: number): void;
  renderNow?(): void;
  destroy(): void;
};

export function mountTilesHero(canvas: HTMLCanvasElement, opts: TilesOptions = {}): TilesHandle {
  opts = opts || {};
  const N = opts.grid || 12;
  const reduced = !!opts.reducedMotion;
  const FINISH = {
    graphite: { a: [0.17, 0.18, 0.19], b: [0.25, 0.26, 0.27], edge: [1.0, 0.80, 0.42], amt: 1.0, exposure: 1.25, soft: 0.3 },
    champagne: { a: [0.70, 0.62, 0.53], b: [0.82, 0.72, 0.60], edge: [0.95, 0.80, 0.60], amt: 0.0, exposure: 1.35, soft: 1.0 },
  };
  const fin = FINISH[opts.finish] || FINISH.graphite;
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
  if (!gl) return { ok: false, setProgress() {}, setShift() {}, destroy() {} };

  const VS = `#version 300 es
  precision highp float;
  in vec3 aCore; in vec3 aNor; in vec4 iData;
  uniform mat4 uVP; uniform float uP, uT, uR, uMouseOn; uniform vec2 uMouse;
  out vec3 vN; out vec3 vW; out vec3 vC; out float vH; out float vGlow; out float vSeed; out float vY;
  float ss(float a, float b, float x) { float t = clamp((x - a) / (b - a), 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
  mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
  mat3 rotZ(float a) { float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
  void main() {
    vec2 g = iData.xy;
    float s1 = iData.z, s2 = iData.w;
    float d = length(g) / uR;
    float r = ss(0.16 + d * 0.22, 0.52 + d * 0.26, uP);
    float mid = sin(3.14159 * r);
    float stepH = floor(s1 * 4.0) / 4.0;
    float hf = 0.55 + stepH * 0.75 + (1.0 - min(d, 1.0)) * 0.45;
    float h = mix(0.5, hf, r) + mid * (s2 - 0.35) * 0.9;
    h += 0.04 * sin(uT * 0.9 + s1 * 6.283) * r;
    vec2 dm = g - uMouse;
    float m = exp(-dot(dm, dm) / 3.2) * uMouseOn;
    h += m * 0.9;
    h = max(h, 0.3);
    float rest = 0.06 + 0.06 * r;
    mat3 R = rotX((mid * 0.42 + rest) * (s1 - 0.5)) * rotZ((mid * 0.42 + rest) * (s2 - 0.5));
    // rounded block: flat core plus a radius along the normal
    float rad = 0.11;
    vec3 he = vec3(0.46, h * 0.5, 0.46);
    vec3 lp = aCore * (he - rad) + aNor * rad + vec3(0.0, h * 0.5, 0.0);
    vec3 w = R * lp + vec3(g.x, 0.0, g.y);
    vW = w; vN = R * aNor; vC = aCore; vH = h; vSeed = s1 + s2 * 0.37; vY = lp.y;
    float diag = (g.x + g.y) / (2.0 * uR);
    float band = mix(-1.3, 1.4, ss(0.22, 0.86, uP));
    vGlow = exp(-pow((diag - band) / 0.16, 2.0)) * ss(0.2, 0.3, uP) * (1.0 - ss(0.9, 1.0, uP)) + m * 0.8;
    gl_Position = uVP * vec4(w, 1.0);
  }`;

  const FS = `#version 300 es
  precision highp float;
  in vec3 vN; in vec3 vW; in vec3 vC; in float vH; in float vGlow; in float vSeed; in float vY;
  uniform vec3 uCam; uniform float uExposure; uniform vec3 uF0a, uF0b, uEdge; uniform float uEdgeAmt, uSoft;
  out vec4 o;
  // studio: one big warm softbox, two long strip lights, a cool fill, dark floor
  vec3 env(vec3 d, float rough) {
    float sh = mix(1.0, 0.25, rough);
    vec3 c = vec3(0.012, 0.011, 0.010);
    c += vec3(0.10, 0.092, 0.082) * smoothstep(-0.15, 1.0, d.y) * uSoft;
    vec3 L1 = normalize(vec3(-0.5, 0.82, 0.28));
    float k1 = max(dot(d, L1), 0.0);
    c += vec3(1.0, 0.85, 0.68) * (3.2 * pow(k1, 60.0 * sh) + 0.6 * uSoft * pow(k1, 6.0));
    // strip light 1: long horizontal bar behind-left
    vec3 s1 = normalize(vec3(-0.9, 0.35, -0.25));
    float a1 = dot(d, s1);
    float bar1 = smoothstep(0.86 - 0.1 * rough, 0.97, a1) * smoothstep(0.35, 0.0, abs(d.y - 0.35));
    c += vec3(1.0, 0.9, 0.78) * 2.4 * bar1;
    // strip light 2: vertical bar on the right
    vec3 s2 = normalize(vec3(0.95, 0.15, -0.3));
    float bar2 = smoothstep(0.9 - 0.1 * rough, 0.985, dot(normalize(vec3(d.x, 0.0, d.z) + 1e-4), normalize(vec3(s2.x, 0.0, s2.z)))) * smoothstep(-0.2, 0.5, d.y);
    c += vec3(0.98, 0.82, 0.66) * 1.6 * bar2;
    // cool fill from the front
    vec3 L3 = normalize(vec3(0.25, 0.5, 0.9));
    c += vec3(0.62, 0.68, 0.78) * 0.5 * pow(max(dot(d, L3), 0.0), 10.0 * sh);
    return c;
  }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec3 N = normalize(vN);
    vec3 V = normalize(uCam - vW);
    bool top = N.y > 0.92;
    // brushed metal: fine streaks bend the normal a little
    float streak = hash(vec2(floor(vC.x * 260.0 + vSeed * 31.0), floor(vC.z * 3.0)));
    float rough = 0.16 + 0.22 * fract(vSeed * 5.17);
    if (top) N = normalize(N + vec3(0.0, 0.0, (streak - 0.5) * 0.05));
    float nv = max(dot(N, V), 0.0);
    vec3 F0 = mix(uF0a, uF0b, fract(vSeed * 3.3));
    // rounded edges (normal between two faces) get the brand metal inlay
    vec3 an = abs(normalize(vN));
    float edgeK = smoothstep(0.985, 0.90, max(an.x, max(an.y, an.z)));
    F0 = mix(F0, uEdge, edgeK * uEdgeAmt);
    vec3 F = F0 + (1.0 - F0) * pow(1.0 - nv, 5.0);
    vec3 R = reflect(-V, N);
    vec3 spec = mix(env(R, rough), env(normalize(R + N * 0.5), 1.0) * uSoft, rough * 1.2);
    vec3 col = spec * F;
    // anisotropic sheen along the brushing direction
    vec3 Lk = normalize(vec3(-0.5, 0.82, 0.28));
    vec3 Hh = normalize(Lk + V);
    vec3 T = normalize(cross(N, vec3(0.0, 0.0, 1.0)) + 1e-4);
    float th = dot(T, Hh);
    col += vec3(1.0, 0.88, 0.72) * F0 * pow(sqrt(max(1.0 - th * th, 0.0)), 90.0) * 0.45 * (top ? 1.0 : 0.25);
    if (top) col *= 0.93 + 0.1 * streak;
    // a pool of light over the field, falling off to the edges
    vec2 pc = vW.xz - vec2(-1.0, -1.2);
    col *= 0.38 + 0.95 * exp(-dot(pc, pc) / 50.0);
    // contact shadow towards the floor
    float ao = mix(0.22, 1.0, smoothstep(0.0, 0.9, vY));
    col *= ao;
    col += vec3(1.0, 0.74, 0.5) * vGlow * (top ? 0.34 : 0.1);
    col = vec3(1.0) - exp(-col * uExposure);
    col = pow(col, vec3(1.0 / 2.2));
    o = vec4(col, 1.0);
  }`;

  function sh(type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  } catch (e) {
    if (typeof console !== 'undefined') console.warn('tiles: shader error', e);
    return { ok: false, setProgress() {}, setShift() {}, destroy() {} };
  }

  // rounded-cube mesh: each face is a grid whose outer rows wrap round the edges
  const Cc = [], Nn = [], I = [];
  const rr = 0.35;                                  // share of the half-size used by the arc (unit space)
  const steps = [];
  const A = 5;
  for (let k = 0; k <= A; k++) steps.push(-1 + rr * (k / A));
  for (let k = 0; k <= A; k++) steps.push(1 - rr + rr * (k / A));
  const M = steps.length;
  const faces = [
    [[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]],
    [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]],
    [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]],
  ];
  faces.forEach(([n, u, v]) => {
    const base = Cc.length / 3;
    for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
      const a = steps[i], b = steps[j];
      const p = [n[0] + u[0] * a + v[0] * b, n[1] + u[1] * a + v[1] * b, n[2] + u[2] * a + v[2] * b];
      const inner = p.map((c) => Math.max(-(1 - rr), Math.min(1 - rr, c)));
      let dn = [p[0] - inner[0], p[1] - inner[1], p[2] - inner[2]];
      const l = Math.hypot(dn[0], dn[1], dn[2]) || 1;
      dn = dn.map((c) => c / l);
      Cc.push(inner[0] / (1 - rr), inner[1] / (1 - rr), inner[2] / (1 - rr));
      Nn.push(dn[0], dn[1], dn[2]);
    }
    for (let j = 0; j < M - 1; j++) for (let i = 0; i < M - 1; i++) {
      const q = base + j * M + i;
      I.push(q, q + 1, q + M + 1, q, q + M + 1, q + M);
    }
  });
  // instances
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const inst = [];
  const pitch = 1.0, half = (N - 1) / 2;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) inst.push((i - half) * pitch, (j - half) * pitch, rnd(), rnd());
  const R = half * pitch;

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const buf = (data, loc, size, divisor) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    if (divisor) gl.vertexAttribDivisor(loc, 1);
    return b;
  };
  const bufs = [
    buf(Cc, gl.getAttribLocation(prog, 'aCore'), 3, false),
    buf(Nn, gl.getAttribLocation(prog, 'aNor'), 3, false),
    buf(inst, gl.getAttribLocation(prog, 'iData'), 4, true),
  ];
  const ib = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW);
  gl.bindVertexArray(null);

  const U = {};
  ['uVP', 'uP', 'uT', 'uR', 'uMouse', 'uMouseOn', 'uCam', 'uExposure', 'uF0a', 'uF0b', 'uEdge', 'uEdgeAmt', 'uSoft'].forEach((k) => (U[k] = gl.getUniformLocation(prog, k)));

  // ---- small matrix helpers (column-major) ----
  const persp = (fy, a, n, f) => { const t = 1 / Math.tan(fy / 2), nf = 1 / (n - f); return [t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) * nf, -1, 0, 0, 2 * f * n * nf, 0]; };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const lookAt = (e, c, up) => { const z = norm(sub(e, c)), x = norm(cross(up, z)), y = cross(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]; };
  const mul = (a, b) => { const o = new Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + j] * b[i * 4 + k]; o[i * 4 + j] = s; } return o; };
  const inv = (m) => {
    const a = m, o = new Array(16);
    const b00 = a[0] * a[5] - a[1] * a[4], b01 = a[0] * a[6] - a[2] * a[4], b02 = a[0] * a[7] - a[3] * a[4], b03 = a[1] * a[6] - a[2] * a[5], b04 = a[1] * a[7] - a[3] * a[5], b05 = a[2] * a[7] - a[3] * a[6];
    const b06 = a[8] * a[13] - a[9] * a[12], b07 = a[8] * a[14] - a[10] * a[12], b08 = a[8] * a[15] - a[11] * a[12], b09 = a[9] * a[14] - a[10] * a[13], b10 = a[9] * a[15] - a[11] * a[13], b11 = a[10] * a[15] - a[11] * a[14];
    let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (!det) return null; det = 1 / det;
    o[0] = (a[5] * b11 - a[6] * b10 + a[7] * b09) * det; o[1] = (a[2] * b10 - a[1] * b11 - a[3] * b09) * det; o[2] = (a[13] * b05 - a[14] * b04 + a[15] * b03) * det; o[3] = (a[10] * b04 - a[9] * b05 - a[11] * b03) * det;
    o[4] = (a[6] * b08 - a[4] * b11 - a[7] * b07) * det; o[5] = (a[0] * b11 - a[2] * b08 + a[3] * b07) * det; o[6] = (a[14] * b02 - a[12] * b05 - a[15] * b01) * det; o[7] = (a[8] * b05 - a[10] * b02 + a[11] * b01) * det;
    o[8] = (a[4] * b10 - a[5] * b08 + a[7] * b06) * det; o[9] = (a[1] * b08 - a[0] * b10 - a[3] * b06) * det; o[10] = (a[12] * b04 - a[13] * b02 + a[15] * b00) * det; o[11] = (a[9] * b02 - a[8] * b04 - a[11] * b00) * det;
    o[12] = (a[5] * b07 - a[4] * b09 - a[6] * b06) * det; o[13] = (a[0] * b09 - a[1] * b07 + a[2] * b06) * det; o[14] = (a[13] * b01 - a[12] * b03 - a[14] * b00) * det; o[15] = (a[8] * b03 - a[9] * b01 + a[10] * b00) * det;
    return o;
  };
  const ease = (t) => t * t * (3 - 2 * t);

  let target = reduced ? 1 : 0, cur = target, shift = opts.shift == null ? 0.25 : opts.shift, shiftY = opts.shiftY || 0;
  let mouse = [0, 0], mouseOn = 0, mouseTarget = 0, raf = 0, dead = false, visible = true;
  let VPinv = null, camPos = [0, 0, 0];
  const t0 = performance.now();

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }

  function frame(now) {
    raf = 0;
    if (dead) return;
    resize();
    const d = target - cur;
    cur = Math.abs(d) < 0.0005 ? target : cur + d * 0.12;
    mouseOn += (mouseTarget - mouseOn) * 0.12;
    const p = cur, e = ease(Math.min(1, Math.max(0, (p - 0.08) / 0.9)));
    // camera: far and high -> close and low, slow orbit
    const az = (0.78 - 0.16 * e) + (reduced ? 0 : 0.03 * Math.sin((now - t0) / 4000));
    const el = 0.95 - 0.38 * e;
    const dist = 36 - 16 * e;
    const tgt = [0, 0.5 * e, 0];
    camPos = [tgt[0] + dist * Math.cos(el) * Math.sin(az), tgt[1] + dist * Math.sin(el), tgt[2] + dist * Math.cos(el) * Math.cos(az)];
    const aspect = canvas.width / canvas.height;
    const proj = persp(0.52, aspect, 0.5, 200);
    proj[8] = -shift;                               // push the field right of the headline
    proj[9] = shiftY;                               // and down, on phones
    const VP = mul(proj, lookAt(camPos, tgt, [0, 1, 0]));
    VPinv = inv(VP);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.CULL_FACE);
    gl.useProgram(prog);
    gl.uniformMatrix4fv(U.uVP, false, new Float32Array(VP));
    gl.uniform1f(U.uP, p);
    gl.uniform1f(U.uT, reduced ? 0 : (now - t0) / 1000);
    gl.uniform1f(U.uR, R);
    gl.uniform2f(U.uMouse, mouse[0], mouse[1]);
    gl.uniform1f(U.uMouseOn, mouseOn);
    gl.uniform3f(U.uCam, camPos[0], camPos[1], camPos[2]);
    gl.uniform1f(U.uExposure, fin.exposure);
    gl.uniform3fv(U.uF0a, fin.a); gl.uniform3fv(U.uF0b, fin.b); gl.uniform3fv(U.uEdge, fin.edge); gl.uniform1f(U.uEdgeAmt, fin.amt); gl.uniform1f(U.uSoft, fin.soft);
    gl.bindVertexArray(vao);
    gl.drawElementsInstanced(gl.TRIANGLES, I.length, gl.UNSIGNED_SHORT, 0, N * N);
    gl.bindVertexArray(null);
    const busy = cur !== target || Math.abs(mouseTarget - mouseOn) > 0.002;
    if (visible && (!reduced || busy)) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); };

  function onMove(ev) {
    if (!VPinv || reduced) return;
    const r = canvas.getBoundingClientRect();
    const x = ((ev.clientX - r.left) / r.width) * 2 - 1, y = 1 - ((ev.clientY - r.top) / r.height) * 2;
    const un = (z) => { const v = [x, y, z, 1], o = [0, 0, 0, 0]; for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) o[i] += VPinv[k * 4 + i] * v[k]; return [o[0] / o[3], o[1] / o[3], o[2] / o[3]]; };
    const a = un(-1), b = un(1), dir = sub(b, a);
    if (Math.abs(dir[1]) < 1e-5) return;
    const t = (0.6 - a[1]) / dir[1];
    mouse = [a[0] + dir[0] * t, a[2] + dir[2] * t];
    mouseTarget = 1; kick();
  }
  const onLeave = () => { mouseTarget = 0; kick(); };
  const host = opts.pointerTarget || canvas;
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerleave', onLeave);
  let io = null;
  if (typeof IntersectionObserver === 'function') {
    io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (visible) kick(); });
    io.observe(canvas);
  }
  let ro = null;
  if (typeof ResizeObserver === 'function') { ro = new ResizeObserver(kick); ro.observe(canvas); }
  kick();

  return {
    ok: true,
    setProgress(p) { target = Math.max(0, Math.min(1, p)); if (reduced) cur = target; kick(); },
    setShift(s, sy) { shift = s; if (sy != null) shiftY = sy; kick(); },
    renderNow() { if (raf) { cancelAnimationFrame(raf); raf = 0; } frame(performance.now()); },
    jump(p) { target = cur = Math.max(0, Math.min(1, p)); kick(); },
    destroy() {
      dead = true; if (raf) cancelAnimationFrame(raf);
      host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave);
      if (io) io.disconnect(); if (ro) ro.disconnect();
      bufs.concat([ib]).forEach((b) => gl.deleteBuffer(b)); gl.deleteVertexArray(vao); gl.deleteProgram(prog);
    },
  };
}

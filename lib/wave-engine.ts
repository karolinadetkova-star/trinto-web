// @ts-nocheck -- plain WebGL2 internals; the exported API below is typed.
// Trinto · waves of stars behind "What is true today". Randomly scattered stars ride three broad waves and one near stripe of big stars,
// that flow and twist; size and brightness follow distance, and every star shimmers softly. Real-time WebGL2, no dependencies, client-only.

export type WaveOptions = {
  reducedMotion?: boolean; // one still frame, no animation
  manual?: boolean;        // tests only: draw on render() calls
};
export type WaveHandle = { render(tSec: number): void; destroy(): void };

/** Returns null without WebGL2: keep the SVG dots instead. */
export function mountWave(canvas: HTMLCanvasElement, opts: WaveOptions = {}): WaveHandle | null {
  const gl = canvas.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  const reduced = !!opts.reducedMotion, manual = !!opts.manual;

  const VS = `#version 300 es
  precision highp float;
  in vec4 aP;               // s along the wave, w across it, wave index (-1 = loose star), seed
  uniform float uT, uAsp, uDpr, uH;
  uniform vec2 uPtr;
  out vec3 vCol; out float vB; out float vHalo;
  float hash(float n) { return fract(sin(n * 91.3458) * 47453.5453); }
  void main() {
    float s = aP.x, w = aP.y, r = aP.z, seed = aP.w, t = uT;
    float h1 = hash(seed), h2 = hash(seed + 1.7), h3 = hash(seed + 3.1), h4 = hash(seed + 5.3);
    // star magnitude: most are faint, a few are bright
    float m = pow(h4, r > 2.5 ? 2.2 : 4.0);
    vec3 p; float shape = 1.0;
    if (r < 0.0) {
      // loose stars filling the section, drifting very slowly
      p = vec3(mix(-4.2, 4.2, fract(h1 + t * 0.004)), mix(-2.4, 2.4, h2), mix(-2.6, 1.6, h3));
      shape = 0.55;
    } else {
      float ph = r * 2.4 + 0.4;
      float x = mix(-3.6, 3.6, s);
      // where each wave sits on screen: far one along the top, middle one low, near one rising through the top right
      // the fourth, nearest stripe of big stars runs through the open lower right
      float centre = r < 0.5 ? 1.55 : (r < 1.5 ? -0.6 : (r < 2.5 ? 0.12 : -0.8));
      float slope = r < 0.5 ? 1.6 : (r < 1.5 ? 2.0 : (r < 2.5 ? 1.6 : 1.75));
      float amp = r < 0.5 ? 0.4 : (r < 1.5 ? 0.34 : (r < 2.5 ? 0.22 : 0.16));
      float y = amp * sin(s * 2.3 + ph + t * 0.16) + 0.1 * sin(s * 5.1 - t * 0.27 + ph * 1.7)
              + (s - 0.5) * slope + centre;
      float z = r > 2.5 ? 1.15 + 0.15 * sin(s * 2.7 + t * 0.13 + ph) : (r - 1.0) * 0.85 + 0.35 * sin(s * 2.7 + t * 0.13 + ph);
      float a = s * 2.1 + t * 0.2 + ph;
      float width = 0.5 + 0.18 * sin(r * 2.1 + s * 3.3 + t * 0.22);
      vec3 n = vec3(0.0, cos(a), sin(a));
      vec3 b = vec3(0.0, -sin(a), cos(a));
      // scattered, not gridded: spread across the width and through the thickness
      float thick = (h1 + h2 + h3 - 1.5) * (r > 2.5 ? 0.2 : 0.12);
      p = vec3(x, y, z) + n * (w - 0.5) * width + b * thick;
      p.x += (h3 - 0.5) * 0.05;
      shape = 0.35 + 0.65 * (1.0 - pow(abs(w - 0.5) * 2.0, 2.0));
    }
    p.xy += uPtr * vec2(0.06, 0.035) * (0.4 + p.z * 0.5);
    float d = 3.2 - p.z;
    float f = 1.75;
    gl_Position = vec4(p.x * f / d / uAsp, (p.y - 0.05) * f / d, 0.0, 1.0);
    // nearer stars are bigger and brighter, far ones are pinpricks
    float near = 3.2 / d;
    float size = (0.7 + 3.4 * m) * pow(near, 1.7) * uDpr * uH;
    float bright = (0.18 + 0.95 * m) * pow(near, 1.2) * shape;
    bright *= 0.35 + 0.65 * smoothstep(5.2, 2.4, d);
    // light pooling where the waves cross, a little right of centre
    if (r >= 0.0 && r < 2.5) bright *= 0.55 + 1.3 * exp(-pow(p.x - 0.7, 2.0) / 1.6 - pow(p.y - 0.15, 2.0) / 0.9);
    if (r > 2.5) bright *= 1.35;
    // every star shimmers softly
    bright *= 0.72 + 0.28 * sin(t * (0.6 + h2 * 2.2) + seed * 0.61);
    gl_PointSize = max(size, 0.75);
    vB = bright;
    vHalo = smoothstep(0.55, 1.0, m);
    vCol = mix(vec3(1.0, 0.95, 0.88), vec3(0.95, 0.80, 0.56), step(0.78, h3) * 0.8);
  }`;
  const FS = `#version 300 es
  precision highp float;
  in vec3 vCol; in float vB; in float vHalo;
  out vec4 o;
  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float d2 = dot(q, q);
    float core = exp(-d2 * 40.0);
    float halo = exp(-d2 * 9.0) * 0.22 * vHalo;
    vec3 c = vCol * vB * (core + halo);
    o = vec4(c, max(c.r, max(c.g, c.b)));
  }`;

  function sh(type, src) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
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
    if (typeof console !== 'undefined') console.warn('wave: shader error', e);
    return null;
  }
  const U = {};
  ['uT', 'uAsp', 'uDpr', 'uH', 'uPtr'].forEach((n) => { U[n] = gl.getUniformLocation(prog, n); });

  // 3 broad waves of randomly scattered stars, plus loose stars around them
  const WAVES = 3, PER_WAVE = 20000, BIG = 3600, LOOSE = 2600;
  const count = WAVES * PER_WAVE + BIG + LOOSE;
  const data = new Float32Array(count * 4);
  let seedN = 1;
  const rnd = () => { seedN = (seedN * 16807) % 2147483647; return seedN / 2147483647; };
  let k = 0;
  for (let r = 0; r < WAVES; r++) for (let i = 0; i < PER_WAVE; i++) {
    data[k++] = rnd();
    // denser towards the middle of each wave, with stragglers at the edges
    const g = (rnd() + rnd() + rnd() + rnd()) / 4;
    data[k++] = rnd() < 0.88 ? g : rnd();
    data[k++] = r;
    data[k++] = i * 7.31 + r * 1913.7;
  }
  // a sparser fourth stripe of big, near stars
  for (let i = 0; i < BIG; i++) {
    data[k++] = rnd();
    const g = (rnd() + rnd() + rnd()) / 3;
    data[k++] = rnd() < 0.85 ? g : rnd();
    data[k++] = 3;
    data[k++] = 90000 + i * 5.13;
  }
  for (let i = 0; i < LOOSE; i++) { data[k++] = 0; data[k++] = 0; data[k++] = -1; data[k++] = 50000 + i * 3.77; }
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aP'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  let raf = 0, visible = true, dead = false, t0 = performance.now(), Wd = 1, Hd = 1, dpr = 1;
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    Wd = w; Hd = h;
  }
  function draw(t) {
    resize();
    ptr.x += (ptr.tx - ptr.x) * 0.04; ptr.y += (ptr.ty - ptr.y) * 0.04;
    gl.viewport(0, 0, Wd, Hd);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(prog);
    gl.uniform1f(U.uT, t);
    gl.uniform1f(U.uAsp, Wd / Hd);
    gl.uniform1f(U.uDpr, dpr);
    gl.uniform1f(U.uH, Math.max(0.5, Math.min(1.3, Math.min(Wd, Hd) / dpr / 800)));
    gl.uniform2f(U.uPtr, ptr.x, ptr.y);
    gl.bindVertexArray(vao);
    gl.drawArrays(gl.POINTS, 0, count);
    gl.bindVertexArray(null);
  }
  function frame(now) {
    raf = 0;
    if (dead) return;
    draw(reduced ? 6.0 : (now - t0) / 1000);
    if (!reduced && !manual && visible) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && !manual && !dead) raf = requestAnimationFrame(frame); }

  const io = typeof IntersectionObserver !== 'undefined'
    ? new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); })
    : null;
  if (io) io.observe(canvas);
  const host = canvas.parentElement && canvas.parentElement.parentElement;
  function onMove(e) {
    const r = canvas.getBoundingClientRect(); if (!r.width) return;
    ptr.tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ptr.ty = -((e.clientY - r.top) / r.height - 0.5) * 2;
  }
  function onLeave() { ptr.tx = 0; ptr.ty = 0; }
  if (host && !reduced) { host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave); }
  const onResize = () => { if (reduced) kick(); };
  window.addEventListener('resize', onResize);
  kick();

  return {
    render(tSec) { draw(tSec); },
    destroy() {
      dead = true; cancelAnimationFrame(raf);
      if (io) io.disconnect();
      if (host) { host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); }
      window.removeEventListener('resize', onResize);
    },
  };
}

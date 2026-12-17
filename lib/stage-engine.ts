// @ts-nocheck -- plain WebGL2 internals; the exported API below is typed.
// Trinto · "From asset to token" stage: plinth + glass case + asset, spinning coins, wallets and servers.
// Real-time WebGL2, no dependencies, client-only. Same studio lighting as lib/tiles-engine.ts.

export type StageOptions = {
  reducedMotion?: boolean; // one still frame per change, no animation
  manual?: boolean;        // tests only: draw on render() calls, no animation loop
};
export type StageHandle = {
  set(step: number, example: number): void; // step 0..2, example 0..3 (real estate, company, fund, loan)
  render(tSec: number): void;
  snap(): void;
  destroy(): void;
};

/** Returns null when WebGL2 or the shaders are unavailable: show the poster instead. */
export function mountStage(canvas: HTMLCanvasElement, opts: StageOptions = {}): StageHandle | null {
  opts = opts || {};
  var gl = canvas.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true });
  if (!gl) return null;
  var reduced = !!opts.reducedMotion, manual = !!opts.manual;

  var VS = '#version 300 es\n' +
  'precision highp float;\n' +
  'in vec3 aCore; in vec3 aNor;\n' +
  'uniform mat4 uVP, uM; uniform vec3 uHalf; uniform float uRad; uniform int uKind;\n' +
  'out vec3 vW; out vec3 vN; out vec3 vL; out vec3 vLN;\n' +
  'void main(){\n' +
  '  vec3 lp = aCore;\n' +
  '  if (uKind == 0) lp = aCore * (uHalf - uRad) + aNor * uRad;\n' +
  '  else if (uKind == 2) lp = aCore * uHalf;\n' +
  '  vL = lp; vLN = aNor;\n' +
  '  vec4 w = uM * vec4(lp, 1.0);\n' +
  '  vW = w.xyz; vN = normalize(mat3(uM) * aNor);\n' +
  '  gl_Position = uVP * w;\n' +
  '}';

  var FS = '#version 300 es\n' +
  'precision highp float;\n' +
  'in vec3 vW; in vec3 vN; in vec3 vL; in vec3 vLN;\n' +
  'uniform vec3 uCam, uCol, uEdge, uHalf; uniform float uRough, uEdgeAmt, uT, uEnv, uAlpha, uSeed, uRad;\n' +
  'uniform int uMat; uniform mat4 uM; uniform sampler2D uTex; uniform vec2 uCell, uBack;\n' +
  'out vec4 o;\n' +
  'vec3 envRaw(vec3 d, float rough){\n' +
  '  float sh = mix(1.0, 0.25, rough);\n' +
  '  vec3 c = vec3(0.014, 0.013, 0.012);\n' +
  '  c += vec3(0.10, 0.092, 0.082) * smoothstep(-0.15, 1.0, d.y) * 0.9;\n' +
  '  vec3 L1 = normalize(vec3(-0.5, 0.82, 0.28)); float k1 = max(dot(d, L1), 0.0);\n' +
  '  c += vec3(1.0, 0.86, 0.68) * (3.0 * pow(k1, 60.0 * sh) + 0.35 * pow(k1, 5.0));\n' +
  '  vec3 s1 = normalize(vec3(-0.9, 0.35, -0.25));\n' +
  '  float bar1 = smoothstep(0.86 - 0.1 * rough, 0.97, dot(d, s1)) * smoothstep(0.35, 0.0, abs(d.y - 0.35));\n' +
  '  c += vec3(1.0, 0.9, 0.78) * 2.2 * bar1;\n' +
  '  vec3 s2 = normalize(vec3(0.95, 0.15, -0.3));\n' +
  '  float bar2 = smoothstep(0.9 - 0.1 * rough, 0.985, dot(normalize(vec3(d.x, 0.0, d.z) + 1e-4), normalize(vec3(s2.x, 0.0, s2.z)))) * smoothstep(-0.2, 0.5, d.y);\n' +
  '  c += vec3(0.98, 0.82, 0.66) * 1.5 * bar2;\n' +
  '  vec3 L3 = normalize(vec3(0.25, 0.5, 0.9));\n' +
  '  c += vec3(0.62, 0.68, 0.78) * 0.45 * pow(max(dot(d, L3), 0.0), 10.0 * sh);\n' +
  '  return c;\n' +
  '}\n' +
  'vec3 env(vec3 d, float r){ float a = uEnv; float c = cos(a), s = sin(a); d = vec3(c*d.x + s*d.z, d.y, -s*d.x + c*d.z); return envRaw(d, r); }\n' +
  'float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }\n' +
  'vec3 metal(vec3 N, vec3 V, vec3 F0, float rough){\n' +
  '  float nv = max(dot(N, V), 0.0);\n' +
  '  vec3 F = F0 + (1.0 - F0) * pow(1.0 - nv, 5.0);\n' +
  '  vec3 R = reflect(-V, N);\n' +
  '  vec3 sp = mix(env(R, rough), env(normalize(R + N * 0.6), 1.0) * 0.35, clamp(rough * 1.3, 0.0, 1.0));\n' +
  '  vec3 Lk = normalize(vec3(-0.5, 0.82, 0.28));\n' +
  '  sp += vec3(1.0, 0.9, 0.78) * (0.05 + 0.4 * max(dot(N, Lk), 0.0)) * (0.1 + rough * 0.7);\n' +
  '  return sp * F;\n' +
  '}\n' +
  'vec3 dielectric(vec3 N, vec3 V, vec3 alb, float rough){\n' +
  '  float nv = max(dot(N, V), 0.0);\n' +
  '  float F = 0.04 + 0.96 * pow(1.0 - nv, 5.0);\n' +
  '  vec3 L = normalize(vec3(-0.5, 0.82, 0.28));\n' +
  '  vec3 dif = alb * (0.16 + 0.95 * max(dot(N, L), 0.0) + 0.25 * max(dot(N, normalize(vec3(0.6, 0.3, 0.8))), 0.0));\n' +
  '  return dif * (1.0 - F) + env(reflect(-V, N), rough) * F;\n' +
  '}\n' +
  'float hcoin(vec2 uv){ return texture(uTex, uv).r; }\n' +
  'void main(){\n' +
  '  vec3 N = normalize(vN); vec3 V = normalize(uCam - vW);\n' +
  '  vec3 an = abs(normalize(vLN));\n' +
  '  float edgeK = smoothstep(0.985, 0.90, max(an.x, max(an.y, an.z)));\n' +
  '  vec3 col; float alpha = 1.0;\n' +
  '  if (uMat == 0) {\n' +   // metal with optional gold edge inlay
  '    vec3 F0 = mix(uCol, uEdge, edgeK * uEdgeAmt);\n' +
  '    float streak = hash(vec2(floor((vL.x + vL.z) * 220.0), floor(vL.y * 4.0)));\n' +
  '    col = metal(normalize(N + vec3(0.0, 0.0, (streak - 0.5) * 0.03)), V, F0, uRough) * (0.94 + 0.08 * streak);\n' +
  '  } else if (uMat == 1) {\n' +   // facade: recessed windows, metal frame, floor slabs
  '    bool side = an.y < 0.9 && edgeK < 0.5;\n' +
  '    if (!side) { col = metal(N, V, an.y > 0.9 ? vec3(0.30, 0.29, 0.28) : vec3(0.62, 0.52, 0.36), 0.3); }\n' +
  '    else {\n' +
  '      bool xf = an.x > an.z;\n' +
  '      float u = xf ? vL.z : vL.x;\n' +
  '      float cw = 0.15, ch = 0.19;\n' +
  '      vec2 cell = vec2(floor(u / cw), floor((vL.y + 5.0) / ch));\n' +
  '      vec2 f = vec2(fract(u / cw), fract((vL.y + 5.0) / ch));\n' +
  '      vec2 dEdge = min(f, 1.0 - f);\n' +
  '      float inx = smoothstep(0.10, 0.16, dEdge.x), iny = smoothstep(0.14, 0.22, dEdge.y);\n' +
  '      float win = inx * iny;\n' +
  '      float halfW = xf ? uHalf.z : uHalf.x;\n' +
  '      win *= smoothstep(halfW - uRad - 0.02, halfW - uRad - 0.08, abs(u));\n' +
  '      win *= smoothstep(0.08, 0.2, vL.y + uHalf.y) * smoothstep(0.05, 0.16, uHalf.y - vL.y);\n' +
  '      // bevel: the frame slopes into the recess, so the normal tilts at the window edge\n' +
  '      vec3 T = xf ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);\n' +
  '      float gx = (f.x < 0.5 ? 1.0 : -1.0) * (1.0 - inx) * inx * 4.0;\n' +
  '      float gy = (f.y < 0.5 ? 1.0 : -1.0) * (1.0 - iny) * iny * 4.0;\n' +
  '      vec3 Nl = normalize(vLN + T * gx * 0.6 * sign(dot(vLN, xf ? vec3(1.0,0.0,0.0) : vec3(0.0,0.0,1.0))) + vec3(0.0, gy * 0.6, 0.0));\n' +
  '      vec3 Nb = normalize(mat3(uM) * Nl);\n' +
  '      vec3 frame = metal(Nb, V, vec3(0.50, 0.48, 0.45), 0.26);\n' +
  '      float slab = smoothstep(0.08, 0.0, abs(f.y - 0.02));\n' +
  '      frame += metal(Nb, V, vec3(0.85, 0.68, 0.40), 0.25) * slab * 0.8;\n' +
  '      float lit = step(0.78, hash(cell + uSeed));\n' +
  '      float warm = 0.55 + 0.45 * hash(cell * 1.7 + uSeed);\n' +
  '      vec3 glass = env(reflect(-V, N), 0.04) * (0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0)) * 0.9 + vec3(0.01, 0.012, 0.016);\n' +
  '      glass += vec3(1.0, 0.52, 0.14) * lit * warm * 0.62 * (0.5 + 0.7 * f.y);\n' +
  '      glass += vec3(0.02, 0.028, 0.04) * (1.0 - lit);\n' +
  '      float occl = mix(0.55, 1.0, smoothstep(0.0, 0.35, min(dEdge.x - 0.16, dEdge.y - 0.22) + 0.2));\n' +
  '      col = mix(frame, glass * occl, win);\n' +
  '      col *= mix(0.45, 1.0, smoothstep(0.0, 0.45, vL.y + uHalf.y));\n' +
  '      col *= 0.8 + 0.35 * max(dot(N, normalize(vec3(-0.5, 0.3, 0.6))), 0.0);\n' +
  '    }\n' +
  '  } else if (uMat == 2) {\n' +   // glass case
  '    float nv = abs(dot(N, V));\n' +
  '    float F = 0.04 + 0.96 * pow(1.0 - nv, 5.0);\n' +
  '    vec3 R = reflect(-V, N);\n' +
  '    vec3 edgeGold = vec3(1.0, 0.82, 0.48) * edgeK * 0.45;\n' +
  '    col = env(R, 0.03) * F * 1.3 + edgeGold;\n' +
  '    float sheen = smoothstep(0.55, 1.0, 1.0 - abs(fract((vL.x + vL.y * 0.6 + vL.z) * 0.35) - 0.5) * 2.0) * 0.06;\n' +
  '    col += vec3(1.0, 0.95, 0.85) * sheen;\n' +
  '    alpha = clamp(F * 1.1 + 0.05 + sheen + edgeK * 0.4, 0.0, 1.0);\n' +
  '    col *= uAlpha; alpha *= uAlpha;\n' +
  '    o = vec4(col, alpha); \n' +
  '    o.rgb = vec3(1.0) - exp(-o.rgb * 1.3); o.rgb = pow(o.rgb, vec3(1.0/2.2)) * alpha; return;\n' +
  '  } else if (uMat == 3) {\n' +   // coin: embossed faces, knurled rim
  '    vec3 ln = normalize(vLN);\n' +
  '    vec3 F0 = uCol;\n' +
  '    if (abs(ln.z) > 0.97) {\n' +
  '      bool front = ln.z > 0.0;\n' +
  '      vec2 p = vL.xy; if (!front) p.x = -p.x;\n' +
  '      vec2 cell = front ? uCell : uBack;\n' +
  '      vec2 uv = vec2((cell.x + p.x * 0.5 + 0.5) * 0.25, (cell.y + 0.5 - p.y * 0.5) * 0.5);\n' +
  '      float e = 1.0 / 1024.0;\n' +
  '      float h = hcoin(uv);\n' +
  '      float dx = hcoin(uv + vec2(e, 0.0)) - hcoin(uv - vec2(e, 0.0));\n' +
  '      float dy = hcoin(uv - vec2(0.0, e)) - hcoin(uv + vec2(0.0, e));\n' +
  '      if (!front) dx = -dx;\n' +
  '      vec3 nl = normalize(vec3(-dx * 7.0, -dy * 7.0, 1.0)); nl.z *= sign(ln.z);\n' +
  '      vec3 Nb = normalize(mat3(uM) * nl);\n' +
  '      float rough = mix(0.32, 0.08, smoothstep(0.2, 0.6, h));\n' +
  '      float rings = 0.5 + 0.5 * sin(length(p) * 260.0);\n' +
  '      col = metal(Nb, V, F0 * mix(0.86, 1.0, h), rough) * mix(0.9 + 0.1 * rings, 1.0, h);\n' +
  '    } else {\n' +
  '      float a = atan(vL.y, vL.x);\n' +
  '      float k = sin(a * 150.0);\n' +
  '      vec3 tang = vec3(-sin(a), cos(a), 0.0);\n' +
  '      vec3 nl = normalize(ln + tang * k * 0.45 * (1.0 - edgeK));\n' +
  '      col = metal(normalize(mat3(uM) * nl), V, F0 * (0.88 + 0.12 * k), 0.2);\n' +
  '    }\n' +
  '  } else if (uMat == 4) {\n' +   // certificate paper
  '    vec3 alb = vec3(0.90, 0.87, 0.80);\n' +
  '    if (an.y > 0.9) {\n' +
  '      vec2 p = vec2(vL.x / uHalf.x, vL.z / uHalf.z);\n' +
  '      float border = step(0.86, max(abs(p.x), abs(p.y))) * step(max(abs(p.x), abs(p.y)), 0.9);\n' +
  '      alb = mix(alb, vec3(0.62, 0.50, 0.30), border);\n' +
  '      float rowsY = fract((p.y + 1.0) * 6.0);\n' +
  '      float line = step(0.45, rowsY) * step(rowsY, 0.58) * step(abs(p.x + 0.1), 0.6) * step(-0.55, p.y) * step(p.y, 0.45);\n' +
  '      alb = mix(alb, vec3(0.55, 0.52, 0.47), line * 0.8);\n' +
  '      float title = step(abs(p.y + 0.66), 0.06) * step(abs(p.x), 0.5);\n' +
  '      alb = mix(alb, vec3(0.42, 0.34, 0.2), title);\n' +
  '    }\n' +
  '    col = dielectric(N, V, alb, 0.5);\n' +
  '  } else if (uMat == 5) {\n' +   // server
  '    vec3 F0 = vec3(0.22, 0.22, 0.24);\n' +
  '    float slot = 0.0; float led = 0.0;\n' +
  '    if (vLN.z > 0.95) {\n' +
  '      float fy = fract((vL.y + 5.0) / 0.12);\n' +
  '      slot = step(0.82, fy);\n' +
  '      float row = floor((vL.y + 5.0) / 0.12);\n' +
  '      vec2 lp = vec2(vL.x - (uHalf.x - 0.1), fy - 0.4);\n' +
  '      float blink = step(0.5, fract(uT * (0.4 + hash(vec2(row, uSeed)) * 0.9) + hash(vec2(uSeed, row))));\n' +
  '      led = smoothstep(0.035, 0.015, length(vec2(lp.x, lp.y * 0.12))) * (0.35 + 0.65 * blink);\n' +
  '    }\n' +
  '    col = metal(N, V, mix(F0, uEdge, edgeK * uEdgeAmt), 0.3) * (1.0 - slot * 0.75);\n' +
  '    col += vec3(1.0, 0.78, 0.42) * led * 2.2;\n' +
  '  } else {\n' +   // soft contact shadow on the floor
  '    float r = length(vL.xz / uHalf.xz);\n' +
  '    float a = exp(-r * r * 3.2) * uAlpha;\n' +
  '    o = vec4(0.0, 0.0, 0.0, a * 0.85); return;\n' +
  '  }\n' +
  '  col = vec3(1.0) - exp(-col * 1.6);\n' +
  '  col = pow(col, vec3(1.0 / 2.2));\n' +
  '  o = vec4(col * uAlpha, uAlpha);\n' +
  '}';

  function sh(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  }
  var prog = gl.createProgram();
  try {
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  } catch (e) { if (typeof console !== 'undefined') console.warn('stage: shader error', e); return null; }
  gl.useProgram(prog);
  var U = {};
  ['uVP','uM','uHalf','uRad','uKind','uCam','uCol','uEdge','uRough','uEdgeAmt','uT','uEnv','uAlpha','uSeed','uMat','uTex','uCell','uBack'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); });

  function vao(core, nor, idx) {
    var v = gl.createVertexArray(); gl.bindVertexArray(v);
    var b1 = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b1); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(core), gl.STATIC_DRAW);
    var l1 = gl.getAttribLocation(prog, 'aCore'); gl.enableVertexAttribArray(l1); gl.vertexAttribPointer(l1, 3, gl.FLOAT, false, 0, 0);
    var b2 = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b2); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(nor), gl.STATIC_DRAW);
    var l2 = gl.getAttribLocation(prog, 'aNor'); gl.enableVertexAttribArray(l2); gl.vertexAttribPointer(l2, 3, gl.FLOAT, false, 0, 0);
    var b3 = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b3); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.STATIC_DRAW);
    gl.bindVertexArray(null);
    return { vao: v, n: idx.length };
  }

  // rounded box (same construction as the hero tiles)
  var BOX = (function () {
    var C = [], Nn = [], I = [], rr = 0.35, steps = [], A = 6, k;
    for (k = 0; k <= A; k++) steps.push(-1 + rr * (k / A));
    for (k = 0; k <= A; k++) steps.push(1 - rr + rr * (k / A));
    var M = steps.length;
    var faces = [[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]]];
    faces.forEach(function (f) {
      var n = f[0], u = f[1], v = f[2], base = C.length / 3;
      for (var j = 0; j < M; j++) for (var i = 0; i < M; i++) {
        var a = steps[i], b = steps[j];
        var p = [n[0] + u[0]*a + v[0]*b, n[1] + u[1]*a + v[1]*b, n[2] + u[2]*a + v[2]*b];
        var inner = p.map(function (c) { return Math.max(-(1 - rr), Math.min(1 - rr, c)); });
        var dn = [p[0]-inner[0], p[1]-inner[1], p[2]-inner[2]];
        var l = Math.hypot(dn[0], dn[1], dn[2]) || 1;
        C.push(inner[0]/(1-rr), inner[1]/(1-rr), inner[2]/(1-rr));
        Nn.push(dn[0]/l, dn[1]/l, dn[2]/l);
      }
      for (var jj = 0; jj < M - 1; jj++) for (var ii = 0; ii < M - 1; ii++) {
        var q = base + jj * M + ii; I.push(q, q + 1, q + M + 1, q, q + M + 1, q + M);
      }
    });
    return vao(C, Nn, I);
  })();

  // coin: lathe of a rounded-rim profile around z (faces look along +z / -z)
  var COIN = (function () {
    var t = 0.075, e = 0.035, S = 192, prof = [], k;
    prof.push([0, t, 0, 1]);
    for (k = 1; k <= 24; k++) prof.push([(1 - e) * k / 24, t, 0, 1]);
    for (k = 1; k <= 8; k++) { var a = (k / 8) * Math.PI / 2; prof.push([1 - e + Math.sin(a) * e, t - e + Math.cos(a) * e, Math.sin(a), Math.cos(a)]); }
    prof.push([1, -(t - e), 1, 0]);
    for (k = 1; k <= 8; k++) { var b = (k / 8) * Math.PI / 2; prof.push([1 - e + Math.cos(b) * e, -(t - e) - Math.sin(b) * e, Math.cos(b), -Math.sin(b)]); }
    for (k = 23; k >= 0; k--) prof.push([(1 - e) * k / 24, -t, 0, -1]);
    var C = [], Nn = [], I = [], R = prof.length;
    for (var s = 0; s <= S; s++) {
      var an = (s / S) * Math.PI * 2, c = Math.cos(an), sn = Math.sin(an);
      for (var r = 0; r < R; r++) { var p = prof[r]; C.push(p[0]*c, p[0]*sn, p[1]); Nn.push(p[2]*c, p[2]*sn, p[3]); }
    }
    for (var s2 = 0; s2 < S; s2++) for (var r2 = 0; r2 < R - 1; r2++) {
      var q = s2 * R + r2; I.push(q, q + R + 1, q + R, q, q + 1, q + R + 1);
    }
    return vao(C, Nn, I);
  })();

  var QUAD = vao([-1,0,-1, 1,0,-1, 1,0,1, -1,0,1], [0,1,0, 0,1,0, 0,1,0, 0,1,0], [0,1,2, 0,2,3]);

  // emblem height maps: 4 icons (front) + back face, drawn once into a 2048x1024 atlas
  var tex = gl.createTexture();
  function drawAtlas() {
    var cv = document.createElement('canvas'); cv.width = 2048; cv.height = 1024;
    var c = cv.getContext('2d');
    c.fillStyle = '#000'; c.fillRect(0, 0, 2048, 1024);
    function cell(cx, cy, draw) {
      c.save(); c.translate(cx * 512 + 256, cy * 512 + 256);
      c.strokeStyle = '#fff'; c.fillStyle = '#fff'; c.lineCap = 'round'; c.lineJoin = 'round';
      c.filter = 'blur(3px)';
      c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 222, 0, Math.PI * 2); c.stroke();
      c.lineWidth = 3; c.beginPath(); c.arc(0, 0, 200, 0, Math.PI * 2); c.stroke();
      draw(); c.restore();
    }
    function icon(paths, sc) {
      c.save(); c.scale(sc, sc); c.lineWidth = 2.8;
      paths.forEach(function (d) { c.stroke(new Path2D(d)); });
      c.restore();
    }
    var ICONS = [
      ['M-14 18V-10l14-7v35M0 18V-6l14 6v18M-18 18h36', 'M-9 -6v2M-9 1v2M-9 8v2M-5 -6v2M-5 1v2M-5 8v2M5 4v2M9 4v2M5 10v2M9 10v2'],
      ['M-18 18V-2l10 6V-2l10 6V-2l10 6v14z', 'M8 -2V-16h6V4', 'M-12 10h4M-2 10h4M8 10h4'],
      ['M-16 18h32', 'M-13 18V8h6v10M-3 18V0h6v18M7 18V-8h6v26', 'M-15 -2l9-8 7 5 13-11', 'M8 -16h6v6'],
      ['M-12 -18h18l7 7v29h-25z', 'M6 -18v7h7', 'M-7 -6h12M-7 0h14M-7 6h8', 'M7 12a4 4 0 1 0 0.1 0']
    ];
    for (var i = 0; i < 4; i++) cell(i, 0, (function (p) { return function () { icon(p, 6.2); }; })(ICONS[i]));
    cell(0, 1, function () {
      c.font = '700 120px "Manrope Variable", Manrope, "Helvetica Neue", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('1/1,000', 0, -18);
      c.font = '600 46px "Manrope Variable", Manrope, "Helvetica Neue", Arial, sans-serif'; c.fillText('U N I T', 0, 78);
    });
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  drawAtlas();
  var dead = false;
  try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!dead) { drawAtlas(); kick(); } }); } catch (e) {}

  // ---------- math ----------
  function mul(a, b) { var o = new Float32Array(16); for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) { var s = 0; for (var k = 0; k < 4; k++) s += a[k*4+r] * b[c*4+k]; o[c*4+r] = s; } return o; }
  function persp(f, asp, n, fa) { var t = 1 / Math.tan(f / 2), o = new Float32Array(16); o[0] = t / asp; o[5] = t; o[10] = (fa + n) / (n - fa); o[11] = -1; o[14] = 2 * fa * n / (n - fa); return o; }
  function sub(a, b) { return [a[0]-b[0], a[1]-b[1], a[2]-b[2]]; }
  function cross(a, b) { return [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]; }
  function norm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0]/l, a[1]/l, a[2]/l]; }
  function dot(a, b) { return a[0]*b[0] + a[1]*b[1] + a[2]*b[2]; }
  function look(e, t) {
    var z = norm(sub(e, t)), x = norm(cross([0,1,0], z)), y = cross(z, x);
    return new Float32Array([x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -dot(x,e),-dot(y,e),-dot(z,e),1]);
  }
  function model(p, r, s) {
    var cx = Math.cos(r[0]), sx = Math.sin(r[0]), cy = Math.cos(r[1]), sy = Math.sin(r[1]), cz = Math.cos(r[2]), sz = Math.sin(r[2]);
    // R = Ry * Rx * Rz
    var m00 = cy*cz + sy*sx*sz, m01 = -cy*sz + sy*sx*cz, m02 = sy*cx;
    var m10 = cx*sz, m11 = cx*cz, m12 = -sx;
    var m20 = -sy*cz + cy*sx*sz, m21 = sy*sz + cy*sx*cz, m22 = cy*cx;
    return new Float32Array([m00*s,m10*s,m20*s,0, m01*s,m11*s,m21*s,0, m02*s,m12*s,m22*s,0, p[0],p[1],p[2],1]);
  }
  function ease(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function back(x) { x = Math.max(0, Math.min(1, x)); var c = 1.5; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  // ---------- palette ----------
  var GOLD = [1.0, 0.70, 0.30], GOLD2 = [0.93, 0.74, 0.42], SILVER = [0.80, 0.81, 0.84], GRAPH = [0.20, 0.20, 0.21], EDGE = [1.0, 0.80, 0.42];

  // ---------- state ----------
  var step = 0, example = 0;
  var w = [1, 0, 0], ex = [1, 0, 0, 0];
  var cam = { yaw: -0.55, ty: 1.25, dist: 8.2, h: 2.6 };
  var CAMS = [{ yaw: -0.6, ty: 1.35, dist: 8.4, h: 2.9 }, { yaw: 0.0, ty: 1.15, dist: 7.6, h: 1.6 }, { yaw: 0.0, ty: 1.0, dist: 8.2, h: 2.2 }];
  var pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  var VP = null, eye = [0, 0, 0], W = 1, H = 1;
  var t0 = performance.now(), last = t0, raf = 0, visible = true;

  // screen (0..1) -> world point on the plane y = py
  function unproject(sx, sy, py) {
    var asp = W / H, f = 0.56, t = Math.tan(f / 2);
    var nx = sx * 2 - 1, ny = 1 - sy * 2;
    var target = [0, cam.ty, 0];
    var z = norm(sub(eye, target)), x = norm(cross([0,1,0], z)), y = cross(z, x);
    var d = norm([x[0]*nx*t*asp + y[0]*ny*t - z[0], x[1]*nx*t*asp + y[1]*ny*t - z[1], x[2]*nx*t*asp + y[2]*ny*t - z[2]]);
    var k = (py - eye[1]) / d[1];
    return [eye[0] + d[0]*k, py, eye[2] + d[2]*k];
  }
  function unprojectZ(sx, sy) {
    var asp = W / H, t = Math.tan(0.28), nx = sx * 2 - 1, ny = 1 - sy * 2;
    var z = norm(sub(eye, [0, cam.ty, 0])), x = norm(cross([0,1,0], z)), y = cross(z, x);
    var d = norm([x[0]*nx*t*asp + y[0]*ny*t - z[0], x[1]*nx*t*asp + y[1]*ny*t - z[1], x[2]*nx*t*asp + y[2]*ny*t - z[2]]);
    var k = -eye[2] / d[2];
    return [eye[0] + d[0]*k, eye[1] + d[1]*k, 0];
  }
  // world -> screen (0..1)
  function project(p) {
    var v = VP; var x = v[0]*p[0]+v[4]*p[1]+v[8]*p[2]+v[12], y = v[1]*p[0]+v[5]*p[1]+v[9]*p[2]+v[13], ww = v[3]*p[0]+v[7]*p[1]+v[11]*p[2]+v[15];
    return [(x / ww) * 0.5 + 0.5, 0.5 - (y / ww) * 0.5];
  }

  // ---------- draw helpers ----------
  var list = [];
  function box(o) { o.kind = 0; list.push(o); }
  function coin(o) { o.kind = 1; o.mat = 3; list.push(o); }
  function shadow(p, sx, sz, a) { list.push({ kind: 2, mat: 6, pos: p, half: [sx, 1, sz], alpha: a, shadow: true }); }

  // ---------- scenes ----------
  var PL = 0.26; // plinth top
  function plinth(k) {
    var s = back(k);
    box({ mat: 0, pos: [0, PL / 2 - 0.0, 0], half: [1.55 * s, PL / 2, 1.55 * s], rad: 0.06, col: GRAPH, rough: 0.22, edgeAmt: 1 });
    box({ mat: 0, pos: [0, PL + 0.015, 0], half: [1.38 * s, 0.015, 1.38 * s], rad: 0.012, col: [0.15, 0.15, 0.16], rough: 0.5, edgeAmt: 0 });
  }
  function facade(p, h, seed, k) { box({ mat: 1, pos: [p[0], PL + h[1] * k, p[2]], half: [h[0], h[1] * k, h[2]], rad: 0.03, seed: seed }); }
  function gold(p, h, rad, rough) { box({ mat: 0, pos: p, half: h, rad: rad || 0.02, col: GOLD, rough: rough == null ? 0.18 : rough, edgeAmt: 0 }); }

  function assetRealEstate(k, t) {
    facade([0.25, 0, 0.35], [0.95, 0.34, 0.55], 1.0, k);
    facade([-0.2, 0, -0.25], [0.5, 1.15, 0.5], 2.0, k);
    facade([0.62, 0, -0.42], [0.3, 0.78, 0.3], 3.0, k);
    if (k > 0.98) {
      gold([-0.2, PL + 2.3 + 0.05, -0.25], [0.42, 0.05, 0.42], 0.03);
      gold([-0.2, PL + 2.35 + 0.22, -0.25], [0.035, 0.22, 0.035], 0.02);
      gold([0.62, PL + 1.56 + 0.035, -0.42], [0.24, 0.035, 0.24], 0.02);
    }
  }
  function assetCompany(k) {
    facade([0, 0, 0.15], [1.0, 0.42, 0.6], 4.0, k);
    facade([0.7, 0, -0.55], [0.32, 0.62, 0.3], 5.0, k);
    if (k > 0.98) {
      for (var i = 0; i < 3; i++) box({ mat: 0, pos: [-0.62 + i * 0.6, PL + 0.84 + 0.13, 0.15], rot: [0, 0, 0.55], half: [0.3, 0.025, 0.58], rad: 0.02, col: GOLD, rough: 0.2, edgeAmt: 0 });
      box({ mat: 0, pos: [-0.68, PL + 0.75, -0.6], half: [0.13, 0.75, 0.13], rad: 0.06, col: GRAPH, rough: 0.3, edgeAmt: 1 });
      gold([-0.68, PL + 1.3, -0.6], [0.145, 0.04, 0.145], 0.03);
    }
  }
  function assetFund(k, t) {
    var hs = [0.32, 0.55, 0.8, 1.1];
    for (var i = 0; i < 4; i++) {
      var h = hs[i] * k;
      box({ mat: 0, pos: [-0.85 + i * 0.5, PL + h, -0.2 + i * 0.05], half: [0.19, h, 0.19], rad: 0.07, col: i % 2 ? GOLD : GRAPH, rough: i % 2 ? 0.16 : 0.3, edgeAmt: i % 2 ? 0 : 1 });
    }
    for (var j = 0; j < 4; j++) coin({ pos: [0.7, PL + 0.08 + j * 0.155 * k, 0.75], rot: [Math.PI / 2, 0.3 * j, 0], scale: 0.42, col: GOLD, cell: [2, 0] });
  }
  function assetLoan(k, t) {
    var tilt = -0.95;
    box({ mat: 0, pos: [0, PL + 0.08, -0.1], half: [0.95, 0.08, 0.35], rad: 0.06, col: GRAPH, rough: 0.3, edgeAmt: 1 });
    box({ mat: 4, pos: [0, PL + 0.82 * k, 0.05], rot: [tilt, 0, 0], half: [0.9, 0.018, 1.15 * k], rad: 0.012 });
    if (k > 0.98) {
      var sp = [0.52, PL + 0.35, 0.47];
      coin({ pos: sp, rot: [tilt + Math.PI / 2 - 0.02, 0, 0], scale: 0.26, col: GOLD, cell: [3, 0] });
      box({ mat: 0, pos: [0.44, PL + 0.08, 0.68], rot: [0.2, 0, 0.35], half: [0.05, 0.012, 0.22], rad: 0.01, col: [0.7, 0.18, 0.14], rough: 0.4, edgeAmt: 0 });
      box({ mat: 0, pos: [0.62, PL + 0.08, 0.68], rot: [0.2, 0, -0.35], half: [0.05, 0.012, 0.22], rad: 0.01, col: [0.7, 0.18, 0.14], rough: 0.4, edgeAmt: 0 });
    }
  }
  var ASSETS = [assetRealEstate, assetCompany, assetFund, assetLoan];

  function scene1(k, t) {
    if (k <= 0.001) return;
    shadow([0, 0.002, 0], 2.3 * k, 2.3 * k, 0.9 * k);
    plinth(k);
    for (var i = 0; i < 4; i++) if (ex[i] > 0.001) ASSETS[i](ease(Math.min(k, ex[i])), t);
    if (k > 0.3) list.push({ kind: 0, mat: 2, pos: [0, PL + 1.5, 0], half: [1.25, 1.5 * ease((k - 0.3) / 0.7), 1.25], rad: 0.04, alpha: ease((k - 0.3) / 0.7), glass: true });
  }

  function scene2(k, t) {
    if (k <= 0.001) return;
    var s = back(k);
    var spin = reduced ? 0.5 : t * 0.9;
    var cell = [example, 0];
    shadow([0, 0.002, 0.2], 1.4 * s, 0.45 * s, 0.8 * k);
    coin({ pos: [0, 1.35, 0], rot: [0, spin, 0], scale: 1.12 * s, col: GOLD, cell: cell });
    var sw = reduced ? 0 : Math.sin(t * 0.7) * 0.12;
    shadow([-1.95, 0.002, 0.1], 0.9 * s, 0.32 * s, 0.6 * k);
    shadow([1.95, 0.002, 0.1], 0.9 * s, 0.32 * s, 0.6 * k);
    coin({ pos: [-1.95, 1.2, -0.2], rot: [0.05, 1.05 + sw, 0.06], scale: 0.78 * s, col: SILVER, cell: cell });
    coin({ pos: [1.95, 1.2, -0.2], rot: [-0.05, -1.05 - sw, -0.06], scale: 0.78 * s, col: SILVER, cell: cell });
  }

  var anchors = {};
  function scene3(k, t) {
    if (k <= 0.001) return;
    var s = back(k);
    var xs = [0.215, 0.405, 0.595, 0.785];
    for (var i = 0; i < 4; i++) {
      var g = unproject(xs[i], 0.94, 0);
      shadow([g[0], 0.002, g[2]], 0.48 * s, 0.48 * s, 0.7 * k);
      box({ mat: 5, pos: [g[0], 0.32 * s, g[2]], rot: [0, -0.18, 0], half: [0.25 * s, 0.32 * s, 0.25 * s], rad: 0.05, col: GRAPH, edgeAmt: 1, seed: i + 1 });
    }
    // the coin travels from Ana's wallet to Ben's
    var a = unprojectZ(walletAt[0][0], walletAt[0][1]), b = unprojectZ(walletAt[1][0], walletAt[1][1]);
    var cyc = reduced ? 0.5 : ((t * 0.29) % 1);
    var u = ease(Math.min(1, Math.max(0, (cyc - 0.08) / 0.8)));
    var p = [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(u * Math.PI) * 0.32, 0];
    var vis = Math.min(1, Math.min(u, 1 - u) * 10) * k;
    if (vis > 0.01) coin({ pos: p, rot: [0, t * 5.5, 0], scale: 0.36 * vis, col: GOLD, cell: [example, 0] });
  }

  // Ana's and Ben's wallet rings are HTML over the canvas (Mosaic.tsx), placed by CSS that differs
  // on narrow screens; the coin flies between them, as fractions of the canvas, starting just
  // below each ring's centre (0.018 of the height, as tuned for the wide layout).
  var walletAt = [[0.2, 0.17], [0.8, 0.17]];
  function findWallets(r) {
    var rings = canvas.parentElement ? canvas.parentElement.querySelectorAll('.wallet-ring') : [];
    if (rings.length < 2 || !r.width || !r.height) return;
    for (var i = 0; i < 2; i++) {
      var b = rings[i].getBoundingClientRect();
      walletAt[i] = [(b.left + b.width / 2 - r.left) / r.width, (b.top + b.height / 2 - r.top) / r.height + 0.018];
    }
  }

  // ---------- frame ----------
  function resize() {
    var r = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var cw = Math.max(1, Math.round(r.width * dpr)), ch = Math.max(1, Math.round(r.height * dpr));
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; findWallets(r); }
    W = cw; H = ch;
  }

  function frame(now) {
    raf = 0;
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    var t = (now - t0) / 1000;
    resize();
    var kk = reduced ? 1 : 1 - Math.pow(0.0025, dt);
    for (var i = 0; i < 3; i++) w[i] += ((i === step ? 1 : 0) - w[i]) * kk;
    for (var j = 0; j < 4; j++) ex[j] += ((j === example ? 1 : 0) - ex[j]) * (reduced ? 1 : 1 - Math.pow(0.0008, dt));
    var C = CAMS[step], kc = reduced ? 1 : 1 - Math.pow(0.08, dt);
    cam.yaw += (C.yaw - cam.yaw) * kc; cam.ty += (C.ty - cam.ty) * kc; cam.dist += (C.dist - cam.dist) * kc; cam.h += (C.h - cam.h) * kc;
    pointer.x += (pointer.tx - pointer.x) * 0.06; pointer.y += (pointer.ty - pointer.y) * 0.06;
    var yaw = cam.yaw + (reduced ? 0 : Math.sin(t * 0.25) * 0.06) + pointer.x * 0.12;
    eye = [Math.sin(yaw) * cam.dist, cam.h + pointer.y * 0.4, Math.cos(yaw) * cam.dist];
    VP = mul(persp(0.56, W / H, 0.1, 60), look(eye, [0, cam.ty, 0]));

    list = [];
    // scenes fade out fast, fade in after a beat
    var k1 = w[0], k2 = w[1], k3 = w[2];
    scene1(step === 0 ? k1 : Math.pow(k1, 3), t);
    scene2(step === 1 ? k2 : Math.pow(k2, 3), t);
    scene3(step === 2 ? k3 : Math.pow(k3, 3), t);

    gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.useProgram(prog);
    gl.uniformMatrix4fv(U.uVP, false, VP);
    gl.uniform3fv(U.uCam, eye);
    gl.uniform1f(U.uT, t);
    gl.uniform1f(U.uEnv, reduced ? 0.3 : 0.3 + Math.sin(t * 0.35) * 0.45);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(U.uTex, 0);
    gl.uniform2fv(U.uBack, [0, 1]);

    function drawOne(o) {
      var m = model(o.pos, o.rot || [0, 0, 0], o.scale || 1);
      gl.uniformMatrix4fv(U.uM, false, m);
      gl.uniform1i(U.uKind, o.kind);
      gl.uniform1i(U.uMat, o.mat);
      gl.uniform3fv(U.uHalf, o.half || [1, 1, 1]);
      gl.uniform1f(U.uRad, o.rad || 0);
      gl.uniform3fv(U.uCol, o.col || GOLD);
      gl.uniform3fv(U.uEdge, EDGE);
      gl.uniform1f(U.uRough, o.rough == null ? 0.2 : o.rough);
      gl.uniform1f(U.uEdgeAmt, o.edgeAmt || 0);
      gl.uniform1f(U.uAlpha, o.alpha == null ? 1 : o.alpha);
      gl.uniform1f(U.uSeed, o.seed || 0);
      gl.uniform2fv(U.uCell, o.cell || [0, 0]);
      var g = o.kind === 1 ? COIN : o.kind === 2 ? QUAD : BOX;
      gl.bindVertexArray(g.vao);
      gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_INT, 0);
    }
    // 1) contact shadows
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
    list.forEach(function (o) { if (o.shadow) drawOne(o); });
    // 2) solid things
    gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.depthMask(true);
    gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
    list.forEach(function (o) { if (!o.shadow && !o.glass) drawOne(o); });
    // 3) glass: back faces, then front faces
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    list.forEach(function (o) { if (o.glass) { gl.cullFace(gl.FRONT); drawOne(o); gl.cullFace(gl.BACK); drawOne(o); } });
    gl.depthMask(true); gl.disable(gl.BLEND);
    gl.bindVertexArray(null);

    if (!reduced && !manual && visible) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && !manual) raf = requestAnimationFrame(frame); }

  var io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) kick(); }) : null;
  if (io) io.observe(canvas);
  function onMove(e) {
    var r = canvas.getBoundingClientRect(); if (!r.width) return;
    pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2; pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  }
  function onLeave() { pointer.tx = 0; pointer.ty = 0; }
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  kick();

  return {
    set: function (s, e) { step = s; example = e; kick(); },
    render: function (tSec) { t0 = performance.now() - tSec * 1000; last = performance.now() - 16; frame(performance.now()); },
    snap: function () { for (var i = 0; i < 3; i++) w[i] = i === step ? 1 : 0; for (var j = 0; j < 4; j++) ex[j] = j === example ? 1 : 0; var C = CAMS[step]; cam.yaw = C.yaw; cam.ty = C.ty; cam.dist = C.dist; cam.h = C.h; },
    destroy: function () { dead = true; cancelAnimationFrame(raf); raf = -1; if (io) io.disconnect(); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerleave', onLeave); }
  };
}

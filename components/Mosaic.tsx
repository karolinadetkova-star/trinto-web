'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Kicker, Title } from './ui';
import { mosaic } from '@/lib/content';
import { seeded } from '@/lib/iso';

const N = 9, S = 36, OX = 320, OY = 160, CYCLE = 4600;
type Cell = { h: number; l: number; p: number };

/** Three formations on a 9x9 grid of glass tiles: the asset, the units, the network. */
function buildForms() {
  const A: Cell[] = [], B: Cell[] = [], C: Cell[] = [];
  const bandSizes = [27, 20, 14, 12, 8], bandLit = [0.95, 0.62, 0.4, 0.22, 0.08], bandH = [32, 25, 19, 14, 9];
  const nodes = ['1,1', '7,1', '4,4', '1,7', '7,7'];
  const paths: Record<string, number> = { '2,2': 1, '3,3': 2, '6,2': 1, '5,3': 2, '2,6': 1, '3,5': 2, '6,6': 1, '5,5': 2 };
  const rnd = seeded(11);
  const r: number[] = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i;
    r[k] = rnd();
    let h = 6, l = 0;
    if (i >= 1 && i <= 7 && j >= 3 && j <= 5) { h = 30; l = 0.1; }
    if (i >= 3 && i <= 5 && j >= 2 && j <= 6) { h = 64; l = (i + j) % 2 === 0 ? 0.5 : 0.16; }
    if (i === 4 && (j === 3 || j === 4)) { h = 118; l = 0.95; }
    A[k] = { h, l, p: 0 };
    let b = 0, acc = bandSizes[0];
    while (k >= acc) { b++; acc += bandSizes[b]; }
    B[k] = { h: bandH[b], l: bandLit[b], p: 0 };
    const key = `${i},${j}`;
    if (nodes.includes(key)) C[k] = { h: key === '4,4' ? 74 : 50, l: 1, p: 0 };
    else if (paths[key]) C[k] = { h: 14, l: 0.15, p: paths[key] };
    else C[k] = { h: 4, l: 0, p: 0 };
  }
  const order: number[] = [];
  for (let d = 0; d <= 2 * (N - 1); d++) for (let j = 0; j < N; j++) { const i = d - j; if (i >= 0 && i < N) order.push(j * N + i); }
  return { forms: [A, B, C], order, rnd: r };
}

const iso = (x: number, y: number, z: number) => `${(OX + (x - y) * S * 0.866).toFixed(1)},${(OY + (x + y) * S * 0.5 - z).toFixed(1)}`;

export default function Mosaic() {
  const { forms, order, rnd } = useMemo(buildForms, []);
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [, setTick] = useState(0);
  const z = useRef(forms[0].map((c) => c.h));
  const lit = useRef(forms[0].map((c) => c.l));
  const delay = useRef(forms[0].map(() => 0));
  const mouse = useRef<{ x: number; y: number } | null>(null);
  const raf = useRef(0);
  const stepRef = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const reduced = useRef(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const visible = useRef(true);

  const frame = useCallback((now: number) => {
    raf.current = 0;
    const st = stepRef.current, f = forms[st];
    let moving = false;
    for (let k = 0; k < z.current.length; k++) {
      const i = k % N, j = Math.floor(k / N);
      let th = f[k].h, tl = f[k].l;
      if (st === 2 && f[k].p) {
        const pulse = Math.pow(Math.max(0, Math.sin(now / 320 - f[k].p * 1.3)), 6);
        tl = 0.15 + 0.8 * pulse; th += 6 * pulse;
      } else if (st === 2 && f[k].l === 1) tl = 0.8 + 0.2 * Math.sin(now / 500 + k);
      if (mouse.current) {
        const dx = i + 0.5 - mouse.current.x, dy = j + 0.5 - mouse.current.y;
        const m = Math.exp(-(dx * dx + dy * dy) / 1.8);
        th += 28 * m; tl = Math.min(1, tl + 0.75 * m);
      }
      if (now < delay.current[k]) { moving = true; continue; }
      const e = reduced.current ? 1 : 0.13;
      const dz = th - z.current[k], dl = tl - lit.current[k];
      z.current[k] += dz * e; lit.current[k] += dl * e;
      if (Math.abs(dz) > 0.25 || Math.abs(dl) > 0.01) moving = true;
    }
    setTick(now);
    if (!reduced.current && visible.current && (moving || st === 2 || mouse.current)) raf.current = requestAnimationFrame(frame);
  }, [forms]);

  const kick = useCallback(() => { if (!raf.current) raf.current = requestAnimationFrame(frame); }, [frame]);

  const go = useCallback((next: number) => {
    const now = performance.now();
    for (let k = 0; k < z.current.length; k++) delay.current[k] = reduced.current ? 0 : now + rnd[k] * 700;
    stepRef.current = next;
    setStep(next);
    setCycle((c) => c + 1);
    kick();
    clearTimeout(timer.current);
    if (!reduced.current) timer.current = setTimeout(() => go((next + 1) % 3), CYCLE);
  }, [kick, rnd]);

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced.current) {
      const now = performance.now();
      for (let k = 0; k < z.current.length; k++) { z.current[k] = 0; lit.current[k] = 0; delay.current[k] = now + 200 + rnd[k] * 1300; }
      kick();
      timer.current = setTimeout(() => go(1), CYCLE);
    }
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; if (e.isIntersecting) kick(); });
    if (svgRef.current) io.observe(svgRef.current);
    return () => { cancelAnimationFrame(raf.current); clearTimeout(timer.current); io.disconnect(); };
  }, [go, kick, rnd]);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (!r.width) return;
    const sx = ((e.clientX - r.left) * 640) / r.width, sy = ((e.clientY - r.top) * 540) / r.height + 20;
    const dx = (sx - OX) / (S * 0.866), dy = (sy - OY) / (S * 0.5);
    mouse.current = { x: (dx + dy) / 2, y: (dy - dx) / 2 };
    kick();
  };
  const onLeave = () => { mouse.current = null; kick(); };

  const g = 0.1;
  const tiles = order.map((k) => {
    const i = k % N, j = Math.floor(k / N), h = Math.max(1, z.current[k]);
    const x0 = i + g, y0 = j + g, x1 = i + 1 - g, y1 = j + 1 - g;
    const t0 = iso(x0, y0, h), t1 = iso(x1, y0, h), t2 = iso(x1, y1, h), t3 = iso(x0, y1, h);
    const b0 = iso(x1, y0, 0), b1 = iso(x1, y1, 0), b2 = iso(x0, y1, 0);
    const l = Math.max(0, Math.min(1, lit.current[k]));
    return { k, top: `${t0} ${t1} ${t2} ${t3}`, left: `${t3} ${t2} ${b1} ${b2}`, right: `${t1} ${t2} ${b1} ${b0}`, l };
  });

  return (
    <section className="section" aria-labelledby="mosaic-title">
      <div className="wrap mosaic-grid">
        <div className="stack" style={{ gap: 28 }}>
          <Kicker>{mosaic.kicker}</Kicker>
          <h2 id="mosaic-title" className="h2">{mosaic.titleA} <em>{mosaic.titleB}</em></h2>
          <p className="lead">{mosaic.lead}</p>
        </div>
        <div className="mosaic-art">
          <svg ref={svgRef} viewBox="0 0 640 540" role="img" aria-label={`Tiles forming ${mosaic.steps[step].name.toLowerCase()}`} onPointerMove={onMove} onPointerLeave={onLeave}>
            <defs>
              <radialGradient id="mglow" cx="50%" cy="55%" r="50%"><stop offset="0" stopColor="#c9ab6f" stopOpacity="0.3" /><stop offset="0.45" stopColor="#c9ab6f" stopOpacity="0.07" /><stop offset="1" stopColor="#c9ab6f" stopOpacity="0" /></radialGradient>
              <linearGradient id="mtop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.16" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.03" /></linearGradient>
              <linearGradient id="mtopLit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e2b8" stopOpacity="0.95" /><stop offset="1" stopColor="#a8873f" stopOpacity="0.6" /></linearGradient>
              <linearGradient id="msideL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity="0.1" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.01" /></linearGradient>
              <linearGradient id="msideR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9ab6f" stopOpacity="0.24" /><stop offset="1" stopColor="#c9ab6f" stopOpacity="0" /></linearGradient>
            </defs>
            <ellipse cx="320" cy="320" rx="310" ry="230" fill="url(#mglow)" />
            {tiles.map((t) => (
              <g key={t.k}>
                <polygon points={t.left} fill="url(#msideL)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
                <polygon points={t.right} fill="url(#msideR)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
                <polygon points={t.top} fill="url(#mtop)" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
                <polygon points={t.top} fill="url(#mtopLit)" fillOpacity={t.l.toFixed(3)} stroke="#f6e7c4" strokeOpacity={(t.l * 0.9).toFixed(3)} strokeWidth="1.2" />
              </g>
            ))}
          </svg>
          <p className="tag">0{step + 1} · {mosaic.steps[step].name}</p>
        </div>
      </div>
      <div className="wrap">
        <div className="steps" role="group" aria-label="What the tiles show" style={{ ['--cycle' as string]: `${CYCLE}ms` }}>
          {mosaic.steps.map((s, i) => (
            <button
              key={`${s.name}-${i === step ? cycle : 0}`}
              type="button"
              className={`step${i === step ? ' on' : ''}${i < step ? ' done' : ''}`}
              aria-pressed={i === step}
              onClick={() => go(i)}
            >
              <span className="step-bar"><span /></span>
              <span className="step-txt"><span className="step-n">0{i + 1}</span><span className="step-t">{s.text}</span></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

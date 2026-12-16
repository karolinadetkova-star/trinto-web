'use client';

import { useEffect, useRef, useState } from 'react';
import { Kicker } from './ui';
import { t } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { mountWave } from '@/lib/wave-engine';

/** Dotted wave behind the figures, computed once. */
const DOTS = (() => {
  const out: { x: number; y: number; r: number; o: number; gold: boolean }[] = [];
  const rows = 26, cols = 70;
  for (let r = 0; r < rows; r++) {
    const depth = r / (rows - 1);
    for (let c = 0; c < cols; c++) {
      const u = c / (cols - 1);
      const x = 60 + u * 900 + (depth - 0.5) * 80;
      const y = 120 + depth * 230 - 70 * Math.sin(u * 5.2 + depth * 2.4) * (0.5 + 0.5 * u) - 40 * Math.sin(u * 2.1 - depth * 3);
      const fade = Math.min(1, u * 1.6) * (0.25 + 0.75 * depth);
      if (fade < 0.04) continue;
      out.push({ x, y, r: 0.6 + 1.2 * depth, o: fade * 0.75, gold: (r + c) % 5 === 0 });
    }
  }
  return out;
})();

export default function Facts({ locale }: { locale: Locale }) {
  const facts = t(locale).facts;
  const c = t(locale);
  const [vals, setVals] = useState(facts.items.map((f) => f.value));
  const gridRef = useRef<HTMLDivElement>(null);
  const waveRef = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState<boolean | null>(null); // null until we know; false keeps the SVG dots

  // Sparkling particle wave (WebGL2). Without it, the dotted SVG below stays.
  useEffect(() => {
    const c = waveRef.current;
    if (!c) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let h: ReturnType<typeof mountWave> = null;
    try { h = mountWave(c, { reducedMotion: reduced }); } catch { h = null; }
    setGl(!!h);
    return () => h?.destroy();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = gridRef.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { setVals(facts.items.map(() => 0)); return; }
      io.disconnect();
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / 2000), k = 1 - Math.pow(1 - p, 3);
        setVals(facts.items.map((f) => f.value * k));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="market" className={`section facts${gl ? ' facts-gl' : ''}`} aria-labelledby="facts-title">
      <div className={`wave${gl ? ' gl' : ''}`} aria-hidden="true">
        <canvas ref={waveRef} className="wave-canvas" />
        {gl === false && (
        <svg viewBox="0 0 900 420" preserveAspectRatio="xMaxYMid slice" style={{ width: '100%', height: '100%' }}>
          <g>
            {DOTS.map((d, i) => (
              <circle key={i} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={d.r.toFixed(2)} fill={d.gold ? '#c9ab6f' : '#fff'} fillOpacity={d.o.toFixed(2)} />
            ))}
          </g>
        </svg>
        )}
      </div>
      <div className="facts-shade" aria-hidden="true" />
      <div className="facts-fade" aria-hidden="true" />
      <div className="wrap stack pad" style={{ position: 'relative', gap: 64 }}>
        <div className="stack" style={{ gap: 28, maxWidth: 620 }}>
          <Kicker>{facts.kicker}</Kicker>
          <h2 id="facts-title" className="h2">{facts.titleA} <em>{facts.titleB}</em></h2>
          <p className="lead" style={{ maxWidth: 'none' }}>{facts.lead}</p>
        </div>
        <div ref={gridRef} className="fact-grid">
          {facts.items.map((f, i) => (
            <div key={f.source + i} className="fact">
              <p className="fact-v">{f.prefix}{vals[i].toLocaleString(c.numberLocale, { minimumFractionDigits: f.decimals, maximumFractionDigits: f.decimals })}<small>{f.unit}</small></p>
              <p className="fact-l">{f.label}</p>
              <p className="fact-s">{c.ui.source}: <a href={f.href} target="_blank" rel="noopener noreferrer">{f.source}</a></p>
            </div>
          ))}
        </div>
        <p className="note">{facts.note}</p>
      </div>
    </section>
  );
}

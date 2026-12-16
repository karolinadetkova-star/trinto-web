'use client';

import { useEffect, useRef, useState } from 'react';
import { Kicker } from './ui';
import { t } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { pts } from '@/lib/iso';

const CX = 210, CY = 270, S = 118, THICK = 14;
const T: [number, number][] = [[CX, CY - S * 0.5], [CX + S * 0.866 * 1.25, CY], [CX, CY + S * 0.5], [CX - S * 0.866 * 1.25, CY]];
const L: [number, number][] = [T[3], T[2], [T[2][0], T[2][1] + THICK], [T[3][0], T[3][1] + THICK]];
const R: [number, number][] = [T[2], T[1], [T[1][0], T[1][1] + THICK], [T[2][0], T[2][1] + THICK]];
const lerp = (a: [number, number], b: [number, number], f: number): [number, number] => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
const GRID = [1 / 3, 2 / 3].flatMap((f) => [[lerp(T[0], T[1], f), lerp(T[3], T[2], f)], [lerp(T[0], T[3], f), lerp(T[1], T[2], f)]]);

/** Five glass plates; they spread apart when the section comes into view, and lift on hover. */
export default function Layers({ locale }: { locale: Locale }) {
  const layers = t(locale).layers;
  const c = t(locale);
  const [open, setOpen] = useState(false);
  const [hl, setHl] = useState(-1);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOpen(true); return; }
    const el = svgRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOpen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const gap = open ? 92 : 58;
  const plates = [4, 3, 2, 1, 0]; // draw bottom plate first

  return (
    <section id="architecture" className="section" aria-labelledby="layers-title">
      <div className="wrap pad layers-grid">
        <div className="stack" style={{ gap: 28 }}>
          <Kicker>{layers.kicker}</Kicker>
          <h2 id="layers-title" className="h2">{layers.titleA} <em>{layers.titleB}</em></h2>
          <p className="lead">{layers.lead}</p>
          <div className="legend">
            <span><i style={{ background: 'rgba(201,171,111,0.45)', border: '1px solid var(--gold)' }} />{c.ui.groupA}</span>
            <span><i style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.45)' }} />{c.ui.groupB}</span>
          </div>
          <ol className="layer-list">
            {layers.items.map((it, k) => (
              <li
                key={it.n}
                className="layer-row"
                style={{ opacity: hl === -1 || hl === k ? 1 : 0.4 }}
                onPointerEnter={() => setHl(k)}
                onPointerLeave={() => setHl(-1)}
              >
                <span className="n" style={{ color: it.group === 'tokenization' ? 'var(--gold)' : 'var(--dim)' }}>{it.n}</span>
                <span><strong>{it.title}</strong><span className="d">{it.text}</span></span>
              </li>
            ))}
          </ol>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <svg ref={svgRef} viewBox="0 0 420 540" style={{ width: '100%', maxWidth: 420, height: 'auto', overflow: 'visible' }} role="img" aria-label={c.ui.layersLabel}>
            <defs>
              <radialGradient id="sglow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#c9ab6f" stopOpacity="0.22" /><stop offset="1" stopColor="#c9ab6f" stopOpacity="0" /></radialGradient>
              <linearGradient id="splate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.14" /><stop offset="1" stopColor="#fff" stopOpacity="0.02" /></linearGradient>
              <linearGradient id="splateA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9ab6f" stopOpacity="0.4" /><stop offset="1" stopColor="#c9ab6f" stopOpacity="0.04" /></linearGradient>
              <linearGradient id="splateHi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e2b8" stopOpacity="0.75" /><stop offset="1" stopColor="#a8873f" stopOpacity="0.2" /></linearGradient>
              <linearGradient id="sside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="1" stopColor="#fff" stopOpacity="0.02" /></linearGradient>
              <linearGradient id="ssideA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9ab6f" stopOpacity="0.45" /><stop offset="1" stopColor="#c9ab6f" stopOpacity="0.05" /></linearGradient>
            </defs>
            <ellipse cx="210" cy="270" rx="210" ry="230" fill="url(#sglow)" />
            <line x1={CX} y1="20" x2={CX} y2="520" stroke="#c9ab6f" strokeOpacity="0.35" strokeDasharray="2 5" />
            {plates.map((k) => {
              const gold = layers.items[k].group === 'tokenization';
              const dy = (k - 2) * gap + (hl === k ? -16 : 0);
              return (
                <g key={k} className="plate" style={{ transform: `translateY(${dy}px)` }} onPointerEnter={() => setHl(k)} onPointerLeave={() => setHl(-1)}>
                  <polygon points={pts(L)} fill={`url(#${gold ? 'ssideA' : 'sside'})`} stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
                  <polygon points={pts(R)} fill={`url(#${gold ? 'ssideA' : 'sside'})`} stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
                  <polygon points={pts(T)} fill={`url(#${gold ? 'splateA' : 'splate'})`} stroke={gold ? 'rgba(240,222,180,0.7)' : 'rgba(255,255,255,0.28)'} />
                  <polygon className="plate-hi" points={pts(T)} fill="url(#splateHi)" style={{ opacity: hl === k ? 1 : 0 }} />
                  <polyline points={pts([T[3], T[2], T[1]])} fill="none" stroke={gold ? '#f6e7c4' : '#fff'} strokeOpacity={gold ? 0.85 : 0.4} strokeWidth="1.3" />
                  {GRID.map(([a, b], n) => (
                    <line key={n} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#fff" strokeOpacity="0.1" strokeWidth="0.8" />
                  ))}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}

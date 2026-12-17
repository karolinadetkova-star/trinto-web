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

/** Keep in step with the matching media query in globals.css (.layers-track). */
const SCROLLY = '(max-width: 1079px) and (prefers-reduced-motion: no-preference)';

// Narrow-screen layout, in SVG units: a tight stack with one wide gap that carries the text.
const PLATE_H = S + THICK;      // top vertex to bottom of the side faces
const M_PAD = 20;               // space above and below the stack
const M_GAP = 46;               // plate to plate, closed
const M_OPEN = 230;             // extra room where the text sits
const M_H = M_PAD * 2 + 4 * M_GAP + M_OPEN + PLATE_H;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => { const v = clamp01(x); return v * v * (3 - 2 * v); };

/**
 * Five glass plates; they spread apart when the section comes into view, and lift on hover.
 * On narrow screens the stack pins and scrolling opens a gap that travels up it, from the
 * network (01) to the asset (05); each layer's text sits in the gap just above its plate.
 */
export default function Layers({ locale }: { locale: Locale }) {
  const layers = t(locale).layers;
  const c = t(locale);
  const count = layers.items.length;
  const [open, setOpen] = useState(false);
  const [hl, setHl] = useState(-1);
  // Index (into items, 0 = top plate) of the layer the gap sits above; fractional while moving.
  // null: the side-by-side layout, without the scroll-driven gap.
  const [at, setAt] = useState<number | null>(null);
  // Side-by-side layout: plate offsets, in SVG units, that put each plate level with its row.
  const [rowY, setRowY] = useState<number[] | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setOpen(true); return; }
    const el = svgRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOpen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(SCROLLY);
    let raf = 0;
    const update = () => {
      raf = 0;
      const track = trackRef.current, pin = pinRef.current;
      if (!mq.matches || !track || !pin) { setAt(null); return; }
      const travel = track.offsetHeight - pin.offsetHeight;
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const u = clamp01(travel > 0 ? (top - track.getBoundingClientRect().top) / travel : 0) * count;
      const i = Math.min(count - 1, Math.floor(u));
      // Each layer holds for the first half of its stretch, then the gap glides to the next one.
      const pos = i + (i < count - 1 ? smooth((u - i - 0.5) / 0.5) : 0);
      setAt(count - 1 - pos); // start at the bottom plate
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    mq.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      mq.removeEventListener('change', schedule);
    };
  }, [count]);

  // Line each plate up with the middle of its row (title and description) in the list beside it.
  const sideBySide = at === null;
  useEffect(() => {
    if (!sideBySide) return;
    const svg = svgRef.current, list = listRef.current;
    if (!svg || !list) return;
    const measure = () => {
      const box = svg.getBoundingClientRect();
      const scale = box.width / 420;
      const rows = [...list.children] as HTMLElement[];
      // Only when the list sits beside the plates; stacked, the plates keep their own spacing.
      const beside = rows.length === count && scale > 0 && list.getBoundingClientRect().right <= box.left;
      setRowY(beside ? rows.map((r) => {
        const b = r.getBoundingClientRect();
        return (b.top + (b.height - parseFloat(getComputedStyle(r).paddingBottom)) / 2 - box.top) / scale - CY;
      }) : null);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(svg);
    ro.observe(list);
    return () => ro.disconnect();
  }, [sideBySide, count]);

  const scrolly = at !== null;
  const aligned = !scrolly && rowY !== null;
  const active = scrolly ? Math.round(at) : hl;
  const gap = open ? 92 : 58;
  const plates = [4, 3, 2, 1, 0]; // draw bottom plate first
  const H = scrolly ? M_H : 540;

  /** Vertical offset of plate k, in SVG units. */
  const plateY = (k: number) => scrolly
    ? M_PAD - T[0][1] + k * M_GAP + M_OPEN * clamp01(k - at + 1)
    : aligned
      // Closed, the plates sit closer around the middle one; open, each is level with its row.
      ? rowY[2] + (rowY[k] - rowY[2]) * (open ? 1 : 0.63) + (hl === k ? -16 : 0)
      : (k - 2) * gap + (hl === k ? -16 : 0);
  const glowY = aligned ? CY + rowY[2] : H / 2;
  const glow = (k: number) => scrolly ? clamp01(1 - Math.abs(at - k) * 1.6) : hl === k ? 1 : 0;
  /** Middle of the gap above plate k, when the gap is there. */
  const captionY = (k: number) => M_PAD + (k * M_GAP + M_OPEN + (k - 1) * M_GAP + PLATE_H) / 2;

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
          <ol ref={listRef} className="layer-list">
            {layers.items.map((it, k) => (
              <li
                key={it.n}
                className="layer-row"
                style={{ opacity: active === -1 || active === k ? 1 : 0.4 }}
                onPointerEnter={() => setHl(k)}
                onPointerLeave={() => setHl(-1)}
              >
                <span className="n" style={{ color: it.group === 'tokenization' ? 'var(--gold)' : 'var(--dim)' }}>{it.n}</span>
                <span><strong>{it.title}</strong><span className="d">{it.text}</span></span>
              </li>
            ))}
          </ol>
        </div>
        <div ref={trackRef} className="layers-track">
          <div ref={pinRef} className="layers-pin">
            <div className="layers-figure">
              <svg ref={svgRef} className={`layers-svg${scrolly ? ' scrolly' : ''}`} viewBox={`0 0 420 ${H}`} role="img" aria-label={c.ui.layersLabel}>
                <defs>
                  <radialGradient id="sglow" cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#c9ab6f" stopOpacity="0.22" /><stop offset="1" stopColor="#c9ab6f" stopOpacity="0" /></radialGradient>
                  <linearGradient id="splate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.14" /><stop offset="1" stopColor="#fff" stopOpacity="0.02" /></linearGradient>
                  <linearGradient id="splateA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9ab6f" stopOpacity="0.4" /><stop offset="1" stopColor="#c9ab6f" stopOpacity="0.04" /></linearGradient>
                  <linearGradient id="splateHi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e2b8" stopOpacity="0.75" /><stop offset="1" stopColor="#a8873f" stopOpacity="0.2" /></linearGradient>
                  <linearGradient id="sside" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="1" stopColor="#fff" stopOpacity="0.02" /></linearGradient>
                  <linearGradient id="ssideA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9ab6f" stopOpacity="0.45" /><stop offset="1" stopColor="#c9ab6f" stopOpacity="0.05" /></linearGradient>
                </defs>
                <ellipse cx="210" cy={glowY} rx="210" ry={H * 0.43} fill="url(#sglow)" />
                {!scrolly && <line x1={CX} y1={aligned ? CY + rowY[0] - 90 : 20} x2={CX} y2={aligned ? CY + rowY[4] + 90 : H - 20} stroke="#c9ab6f" strokeOpacity="0.35" strokeDasharray="2 5" />}
                {plates.map((k) => {
                  const gold = layers.items[k].group === 'tokenization';
                  return (
                    <g key={k} className="plate" style={{ transform: `translateY(${plateY(k)}px)` }} onPointerEnter={() => setHl(k)} onPointerLeave={() => setHl(-1)}>
                      <polygon points={pts(L)} fill={`url(#${gold ? 'ssideA' : 'sside'})`} stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
                      <polygon points={pts(R)} fill={`url(#${gold ? 'ssideA' : 'sside'})`} stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" />
                      <polygon points={pts(T)} fill={`url(#${gold ? 'splateA' : 'splate'})`} stroke={gold ? 'rgba(240,222,180,0.7)' : 'rgba(255,255,255,0.28)'} />
                      <polygon className="plate-hi" points={pts(T)} fill="url(#splateHi)" style={{ opacity: glow(k) }} />
                      <polyline points={pts([T[3], T[2], T[1]])} fill="none" stroke={gold ? '#f6e7c4' : '#fff'} strokeOpacity={gold ? 0.85 : 0.4} strokeWidth="1.3" />
                      {GRID.map(([a, b], n) => (
                        <line key={n} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#fff" strokeOpacity="0.1" strokeWidth="0.8" />
                      ))}
                    </g>
                  );
                })}
              </svg>
              {/* The list's text, one layer at a time in the gap above its plate; the list stays for screen readers. */}
              {scrolly && layers.items.map((it, k) => {
                const o = clamp01(1 - Math.abs(at - k) * 2);
                return (
                  <div
                    key={it.n}
                    className="layer-cap"
                    aria-hidden="true"
                    style={{ top: `${(captionY(k) / M_H) * 100}%`, opacity: o, transform: `translate(-50%, calc(-50% + ${(k - at) * 24}px))` }}
                  >
                    <span className="n" style={{ color: it.group === 'tokenization' ? 'var(--gold)' : 'var(--dim)' }}>{it.n}</span>
                    <strong>{it.title}</strong>
                    <span className="d">{it.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

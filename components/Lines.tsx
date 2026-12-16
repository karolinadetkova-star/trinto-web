'use client';

import { useEffect, useRef, useState } from 'react';
import { Arrow, Icon, Kicker } from './ui';
import { lines } from '@/lib/content';

type Line = (typeof lines.items)[number];

/** A row of service cards: swipe on touch, drag with a mouse, or use the arrows and keyboard. */
function Deck({ line }: { line: Line }) {
  const track = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ p: 0, start: true, end: false });
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const update = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setPos({ p: max > 0 ? el.scrollLeft / max : 1, start: el.scrollLeft <= 2, end: el.scrollLeft >= max - 2 });
  };

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>('.deck-card');
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: 'smooth' });
  };

  // Mouse drag; touch and trackpads already scroll natively.
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current, el = track.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      el.setPointerCapture(e.pointerId);
      el.classList.add('dragging');
    }
    if (d.moved) el.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    const el = track.current;
    if (drag.current?.moved && el) {
      el.classList.remove('dragging');
      // Let snapping settle on the nearest card.
      const left = el.scrollLeft;
      el.scrollLeft = left + 1;
      el.scrollLeft = left;
    }
    drag.current = null;
  };

  return (
    <div className="deck">
      <div
        ref={track}
        className="deck-track"
        role="list"
        aria-label={`${line.titleA} ${line.titleB}: services`}
        tabIndex={0}
        onScroll={update}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        }}
      >
        {line.services.map((s, i) => (
          <article key={s.title} className="deck-card" role="listitem">
            <div className="deck-top">
              <Icon name={s.icon} />
              <span className="deck-n">{String(i + 1).padStart(2, '0')} / {String(line.services.length).padStart(2, '0')}</span>
            </div>
            <div>
              <h4 className="deck-t">{s.title}</h4>
              <p className="deck-d">{s.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="deck-foot">
        <a href={`#${line.id}`} className="more">{line.more} <Arrow /></a>
        <span className="deck-bar" aria-hidden="true"><span style={{ transform: `scaleX(${0.18 + pos.p * 0.82})` }} /></span>
        <div className="deck-nav">
          <button type="button" className="deck-btn prev" aria-label="Previous service" disabled={pos.start} onClick={() => step(-1)}><Arrow /></button>
          <button type="button" className="deck-btn" aria-label="Next service" disabled={pos.end} onClick={() => step(1)}><Arrow /></button>
        </div>
      </div>
    </div>
  );
}

export default function Lines() {
  return (
    <section id="services" className="section alt" aria-labelledby="lines-title">
      <div className="wrap stack" style={{ paddingTop: 112, paddingBottom: 72, gap: 56 }}>
        <div className="split">
          <div className="stack" style={{ gap: 28 }}>
            <Kicker>{lines.kicker}</Kicker>
            <h2 id="lines-title" className="h2">{lines.titleA} <em>{lines.titleB}</em></h2>
          </div>
          <p className="lead">{lines.lead}</p>
        </div>

        {lines.items.map((line) => (
          <article key={line.id} id={line.id} className="line" style={{ scrollMarginTop: 'var(--header)' }}>
            <div className="split" style={{ gap: '24px 64px' }}>
              <div className="stack" style={{ gap: 14 }}>
                <p className="tag">{line.tag}</p>
                <h3 className="h3">{line.titleA} <em>{line.titleB}</em></h3>
              </div>
              <p className="lead" style={{ fontSize: 16, maxWidth: 480 }}>{line.intro}</p>
            </div>
            <Deck line={line} />
          </article>
        ))}
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { Arrow, Icon, Kicker } from './ui';
import { t, type Content } from '@/lib/content';
import { byLine, catalog } from '@/lib/catalog';
import { pageUrl, serviceUrl, type Locale } from '@/lib/i18n';

type Line = Content['lines']['items'][number];

/**
 * A row of service cards, each a link to its service page.
 * Swipe on touch, drag with a mouse, or use the arrows and keyboard; a drag never opens a card.
 */
function Deck({ line, locale }: { line: Line; locale: Locale }) {
  const ui = t(locale).ui;
  const keys = byLine(line.id);
  const dragged = useRef(false);
  const track = useRef<HTMLUListElement>(null);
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
    dragged.current = false;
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
      dragged.current = true; // swallow the click that follows the drag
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
      <ul
        ref={track}
        className="deck-track"
        aria-label={`${line.titleA} ${line.titleB}: ${ui.servicesOf}`}
        tabIndex={0}
        onScroll={update}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onClickCapture={(e) => { if (dragged.current) { e.preventDefault(); e.stopPropagation(); dragged.current = false; } }}
        onDragStart={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        }}
      >
        {keys.map((k, i) => (
          <li key={k} className="deck-item">
            <a className="deck-card" href={serviceUrl(locale, k)}>
              <span className="deck-top">
                <Icon name={catalog[k].icon} />
                <span className="deck-n">{String(i + 1).padStart(2, '0')} / {String(keys.length).padStart(2, '0')}</span>
              </span>
              <span>
                <span className="deck-t">{catalog[k].title[locale]}</span>
                <span className="deck-d">{catalog[k].summary[locale]}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="deck-foot">
        <a href={pageUrl(locale, line.id)} className="more">{line.more} <Arrow /></a>
        <span className="deck-bar" aria-hidden="true"><span style={{ transform: `scaleX(${0.18 + pos.p * 0.82})` }} /></span>
        <div className="deck-nav">
          <button type="button" className="deck-btn prev" aria-label={ui.prevService} disabled={pos.start} onClick={() => step(-1)}><Arrow /></button>
          <button type="button" className="deck-btn" aria-label={ui.nextService} disabled={pos.end} onClick={() => step(1)}><Arrow /></button>
        </div>
      </div>
    </div>
  );
}

export default function Lines({ locale }: { locale: Locale }) {
  const lines = t(locale).lines;
  return (
    <section id="services" className="section alt" aria-labelledby="lines-title">
      <div className="wrap stack" style={{ paddingTop: 'var(--sec-t)', paddingBottom: 'var(--sec-b-sm)', gap: 56 }}>
        <div className="split">
          <div className="stack" style={{ gap: 28 }}>
            <Kicker>{lines.kicker}</Kicker>
            <h2 id="lines-title" className="h2">{lines.titleA} <em>{lines.titleB}</em></h2>
          </div>
          <p className="lead">{lines.lead}</p>
        </div>

        {lines.items.map((line) => (
          <article key={line.id} id={line.id} className="line">
            <div className="split" style={{ gap: '24px 64px' }}>
              <div className="stack" style={{ gap: 14 }}>
                <p className="tag">{line.tag}</p>
                <h3 className="h3">{line.titleA} <em>{line.titleB}</em></h3>
              </div>
              <p className="lead" style={{ fontSize: 16, maxWidth: 480 }}>{line.intro}</p>
            </div>
            <Deck line={line} locale={locale} />
          </article>
        ))}
      </div>
    </section>
  );
}

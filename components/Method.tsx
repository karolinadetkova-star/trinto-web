'use client';

import { useState } from 'react';
import { Arrow, Check, Kicker } from './ui';
import { t } from '@/lib/content';
import { pageUrl, type Locale } from '@/lib/i18n';

export default function Method({ locale }: { locale: Locale }) {
  const method = t(locale).method;
  const c = t(locale);
  const [ph, setPh] = useState(0);
  const cur = method.phases[ph];
  return (
    <section id="method" className="section" aria-labelledby="method-title">
      <div className="wrap pad stack" style={{ gap: 56 }}>
        <div className="split">
          <div className="stack" style={{ gap: 28 }}>
            <Kicker>{method.kicker}</Kicker>
            <h2 id="method-title" className="h2">{method.titleA} <em>{method.titleB}</em></h2>
          </div>
          <p className="lead">{method.lead}</p>
        </div>

        <div>
          <div role="tablist" aria-label={c.ui.phasesLabel} className="tabs">
            {method.phases.map((p, i) => (
              <button
                key={p.name}
                id={`tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === ph}
                aria-controls="phase-panel"
                aria-label={`0${i + 1} ${p.name}, ${p.duration}`}
                className={`tab${i < ph ? ' past' : ''}`}
                onClick={() => setPh(i)}
              >
                <span className="tab-dot"><i /><b>0{i + 1}</b></span>
                <span className="tab-name">{p.name}</span>
                <span className="tab-dur">{p.duration}</span>
              </button>
            ))}
          </div>
          <div className="track-line" aria-hidden="true"><span style={{ width: `${((ph + 1) / 4) * 100}%` }} /></div>
          <div id="phase-panel" role="tabpanel" aria-labelledby={`tab-${ph}`} className="panel">
            <div className="stack" style={{ gap: 18 }}>
              <p className="tag" style={{ letterSpacing: '0.18em' }}>{c.ui.phase} 0{ph + 1}<span className="tag-phase"> · {cur.name}</span> · {cur.duration}</p>
              <p className="panel-text">{cur.text}</p>
            </div>
            <div className="card stack panel-card" style={{ gap: 20, padding: '32px 36px' }}>
              <p className="tag" style={{ color: 'var(--muted)' }}>{c.ui.whatYouGet}</p>
              <ul className="ticks">
                {cur.items.map((t) => <li key={t}><Check /><span>{t}</span></li>)}
              </ul>
            </div>
            {/* Beside the card its bottom edge lines up with the card's; stacked, it comes after the card. */}
            <div className="panel-more"><a href={pageUrl(locale, 'method')} className="btn btn-line">{method.more} <Arrow /></a></div>
          </div>
        </div>
      </div>
    </section>
  );
}

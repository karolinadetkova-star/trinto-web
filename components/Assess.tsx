'use client';

import { useState } from 'react';
import { Arrow, Kicker } from './ui';
import { assess } from '@/lib/content';

const EMPTY = assess.questions.map(() => -1);

/** The 8-question readiness check. Everything is calculated in the browser; nothing is sent. */
export default function Assess() {
  const [i, setI] = useState(0);
  const [ans, setAns] = useState<number[]>(EMPTY);
  const [done, setDone] = useState(false);

  const qs = assess.questions;
  const score = (k: number) => (ans[k] >= 0 ? qs[k].o[ans[k]][1] : 0);
  const total = qs.reduce((sum, _, k) => sum + score(k), 0);
  const tier = assess.results.find((r) => total >= r.min) ?? assess.results[assess.results.length - 1];
  const gaps = qs.filter((q, k) => q.tip && score(k) < 2).map((q) => q.tip);
  const q = qs[i];

  const pick = (idx: number) => setAns((a) => a.map((v, k) => (k === i ? idx : v)));
  const next = () => {
    if (ans[i] < 0) return;
    if (i < qs.length - 1) setI(i + 1);
    else setDone(true);
  };
  const again = () => { setI(0); setAns(EMPTY); setDone(false); };

  const barClass = (k: number) => {
    if (done) {
      const s = k === 0 ? 2 : score(k);
      return s === 2 ? 'on' : s === 1 ? 'half' : '';
    }
    if (k < i || (k === i && ans[i] >= 0)) return 'on';
    return k === i ? 'cur' : '';
  };

  return (
    <section id="assess" className="section" aria-labelledby="assess-title" style={{ scrollMarginTop: 'var(--header)' }}>
      <div className="wrap pad assess-grid">
        {/* Same height as the quiz card: heading at the top, what you get at the bottom. */}
        <div className="assess-side">
          <div className="stack" style={{ gap: 28 }}>
            <Kicker>{assess.kicker}</Kicker>
            <h2 id="assess-title" className="h2">{assess.titleA} <em>{assess.titleB}</em></h2>
            <p className="lead" style={{ maxWidth: 460 }}>{assess.lead}</p>
          </div>
          <div className="stack" style={{ gap: 22 }}>
            <ul className="assess-points">
              {assess.points.map((p) => (
                <li key={p.title}>
                  <span className="assess-n" aria-hidden="true">{p.n}</span>
                  <span><b>{p.title}</b><span>{p.text}</span></span>
                </li>
              ))}
            </ul>
            <p className="micro" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
              {assess.privacy}
            </p>
          </div>
        </div>

        <div className="quiz">
          <div className="quiz-bar" aria-hidden="true">
            {qs.map((_, k) => <span key={k} className={barClass(k)} />)}
          </div>

          {!done ? (
            <>
              <fieldset>
                <legend>
                  <span className="tag" style={{ letterSpacing: '0.16em' }}>Question {i + 1} of {qs.length}</span>
                  <span className="quiz-q">{q.q}</span>
                </legend>
                {q.o.map(([label], idx) => (
                  <label key={label} className={`opt${ans[i] === idx ? ' sel' : ''}`}>
                    <input type="radio" name={`q${i}`} checked={ans[i] === idx} onChange={() => pick(idx)} />
                    <span>{label}</span>
                  </label>
                ))}
              </fieldset>
              <div className="quiz-nav">
                <button type="button" className="back" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>Back</button>
                <button type="button" className="btn btn-fill" onClick={next} disabled={ans[i] < 0}>
                  {i === qs.length - 1 ? 'See result' : 'Next'} <Arrow />
                </button>
              </div>
            </>
          ) : (
            <div aria-live="polite" className="stack" style={{ gap: 22 }}>
              <p className="tag" style={{ letterSpacing: '0.16em' }}>Your result</p>
              <p className="result-t">{tier.title}</p>
              <p className="lead" style={{ fontSize: 16, maxWidth: 'none' }}>{tier.text}</p>
              <div className="stack" style={{ gap: 14 }}>
                <p style={{ fontSize: 15, fontWeight: 500 }}>{gaps.length ? 'What is worth resolving' : 'We see no gaps in your answers.'}</p>
                <ul className="gaps">
                  {gaps.map((g) => <li key={g}><span className="diamond" /><span>{g}</span></li>)}
                </ul>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px 24px' }}>
                <a href="#contact" className="btn btn-fill">Book a feasibility call <Arrow /></a>
                <button type="button" className="link-u" style={{ background: 'none', border: 0, font: 'inherit', fontSize: 14.5, cursor: 'pointer', minHeight: 44 }} onClick={again}>Start again</button>
              </div>
              <p className="micro" style={{ fontSize: 12.5 }}>{assess.disclaimer}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

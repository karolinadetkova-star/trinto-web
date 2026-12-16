import { Kicker } from './ui';
import { principles } from '@/lib/content';

export default function Principles() {
  return (
    <section className="section alt" aria-labelledby="principles-title">
      <div className="wrap pad stack" style={{ gap: 56 }}>
        <div className="stack" style={{ gap: 28 }}>
          <Kicker>{principles.kicker}</Kicker>
          <h2 id="principles-title" className="h2">{principles.titleA} <em>{principles.titleB}</em></h2>
        </div>
        <div className="split" style={{ gap: '48px 72px', alignItems: 'start' }}>
          <div className="stack" style={{ gap: 40 }}>
            {principles.items.map((p, i) => (
              <div key={p.title} className="princ">
                <b>0{i + 1}</b>
                <div><h3>{p.title}</h3><p>{p.text}</p></div>
              </div>
            ))}
          </div>
          <div className="card stack" style={{ gap: 24, padding: 40 }}>
            <h3>{principles.notTitle}</h3>
            <ul className="not stack" style={{ gap: 18 }}>
              {principles.not.map((t) => (
                <li key={t}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

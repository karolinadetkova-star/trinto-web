import { Kicker } from './ui';
import { t } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

/** Commitments: three cards for what we put in writing, then a slim strip for what we do not do. */
export default function Principles({ locale }: { locale: Locale }) {
  const principles = t(locale).principles;
  return (
    <section id="commitments" className="section alt" aria-labelledby="principles-title">
      <div className="wrap pad stack" style={{ gap: 56 }}>
        <div className="stack" style={{ gap: 28 }}>
          <Kicker>{principles.kicker}</Kicker>
          <h2 id="principles-title" className="h2">{principles.titleA} <em>{principles.titleB}</em></h2>
        </div>

        <ol className="commit-grid">
          {principles.items.map((p, i) => (
            <li key={p.title} className="commit-card">
              <span className="commit-n">0{i + 1}</span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="not-strip">
          <h3>{principles.notTitle}</h3>
          <ul>
            {principles.not.map((t) => (
              <li key={t}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

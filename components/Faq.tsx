import { Kicker } from './ui';
import { t } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

export default function Faq({ locale }: { locale: Locale }) {
  const faq = t(locale).faq;
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="wrap pad faq-wrap">
        <div className="faq-head stack" style={{ gap: 28 }}>
          <Kicker>{faq.kicker}</Kicker>
          <h2 id="faq-title" className="h2" style={{ fontSize: 'clamp(36px, 4vw, 50px)' }}>{faq.titleA} <em>{faq.titleB}</em></h2>
          <div className="faq-mark" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/trinto-mark.webp" width={400} height={461} alt="" loading="lazy" />
          </div>
        </div>
        <div className="faq-list">
          {faq.items.map((it, i) => (
            <details key={it.q} open={i === 0}>
              <summary>
                <span>{it.q}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
              </summary>
              <p>{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

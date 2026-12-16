import { t } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

function Diamond() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <rect x="1" y="1" width="8" height="8" rx="1.5" fill="none" stroke="var(--gold)" strokeWidth="1.2" transform="rotate(45 5 5)" />
    </svg>
  );
}

export default function Ticker({ locale }: { locale: Locale }) {
  const terms = t(locale).terms;
  const c = t(locale);
  const run = terms.map((t) => (
    <span className="ticker-item" key={t}>{t}<Diamond /></span>
  ));
  return (
    <section className="ticker" aria-label={c.ui.tickerLabel}>
      <div className="ticker-in">
        <p className="tag ticker-label">{c.ui.builtAround}</p>
        <div className="ticker-mask">
          {/* the run is drawn twice so the loop is seamless; the copy is hidden from screen readers */}
          <div className="ticker-run">
            <span>{run}</span>
            <span aria-hidden="true">{run}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

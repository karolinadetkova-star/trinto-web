import { Site, meta } from './shared';
import { t } from '@/lib/content';
import { pageAlt, type Locale } from '@/lib/i18n';

type Kind = 'legal' | 'privacy';
export const legalMeta = (l: Locale, kind: Kind) => meta(l, t(l).pages[kind].seo, pageAlt(kind));

/** Legal notice and privacy: templates from the V0 site, still to be completed by a lawyer. */
export default function LegalPage({ locale, kind }: { locale: Locale; kind: Kind }) {
  const c = t(locale).pages[kind];
  return (
    <Site locale={locale} alt={pageAlt(kind)}>
      <section className="page-hero">
        <div className="wrap prose">
          <h1 className="h1">{c.title}</h1>
          <p className="warn">{c.warn}</p>
          {c.blocks.map(([h, p]) => (
            <div key={h} className="stack" style={{ gap: 10 }}>
              <h2 className="h3">{h}</h2>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </section>
    </Site>
  );
}

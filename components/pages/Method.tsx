import { Check } from '../ui';
import { CtaBand, Cube, PageHero, Site, Title, meta } from './shared';
import { t } from '@/lib/content';
import { contactUrl, pageAlt, type Locale } from '@/lib/i18n';

export const methodMeta = (l: Locale) => meta(l, t(l).pages.method.seo, pageAlt('method'));

/** How we work: the four phases in full, what you keep if we stop, and what we do not do. */
export default function MethodPage({ locale }: { locale: Locale }) {
  const c = t(locale);
  const p = c.pages.method;
  return (
    <Site locale={locale} alt={pageAlt('method')}>
      <PageHero kicker={p.kicker} title={{ a: p.titleA, b: p.titleB }} lead={p.lead} art={<Cube />} />

      <section className="section alt" aria-label={c.ui.phasesLabel}>
        <div className="wrap pad-sm">
          <ol className="phase-list">
            {c.method.phases.map((ph, i) => (
              <li key={ph.name}>
                <span className="phase-n">0{i + 1}</span>
                <div className="stack" style={{ gap: 8 }}>
                  <h2 className="h3">{ph.name}</h2>
                  <p className="tag">{ph.duration}</p>
                </div>
                <div className="stack" style={{ gap: 22 }}>
                  <p className="panel-text" style={{ fontSize: 22 }}>{ph.text}</p>
                  <ul className="ticks">{ph.items.map((x) => <li key={x}><Check /><span>{x}</span></li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="handover-title">
        <div className="wrap pad-sm block-side">
          <div className="stack" style={{ gap: 32 }}>
            <Title id="handover-title" a={p.handoverTitle} />
            <ul className="ticks">{p.handover.map((x) => <li key={x}><Check /><span>{x}</span></li>)}</ul>
          </div>
          <div className="card stack" style={{ gap: 22, padding: '32px 36px', alignSelf: 'start' }}>
            <h3>{p.notTitle}</h3>
            <ul className="gaps">
              {p.not.map((x) => (
                <li key={x}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" style={{ flex: 'none', marginTop: 4 }}><path d="M6 6l12 12M18 6 6 18" /></svg>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title={{ a: p.finalTitleA, b: p.finalTitleB }} primary={{ label: p.primary, href: contactUrl(locale, 'tokenization') }} micro={p.micro} />
    </Site>
  );
}

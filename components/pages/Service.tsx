import { Icon } from '../ui';
import { ServiceScene } from '../ServiceScene';
import { Block, CtaBand, FaqList, PageHero, Site, Table, Title, meta, split } from './shared';
import { t } from '@/lib/content';
import { byLine, bySlug, catalog, type ServiceKey } from '@/lib/catalog';
import { services } from '@/lib/services';
import { contactUrl, pageUrl, serviceAlt, serviceUrl, type Line, type Locale } from '@/lib/i18n';

/** Slugs for generateStaticParams of one line in one language. */
export const serviceParams = (l: Locale, line: Line) => byLine(line).map((k) => ({ slug: catalog[k].slug[l] }));

function find(l: Locale, line: Line, slug: string): ServiceKey {
  const key = bySlug(l, line, slug);
  if (!key) throw new Error(`No ${line} service with slug "${slug}" in ${l}`);
  return key;
}

export const serviceMeta = (l: Locale, line: Line, slug: string) => {
  const key = find(l, line, slug);
  return meta(l, services[l][key].seo, serviceAlt(key));
};

/** One service: the V0 page structure in the Trinto design. */
export default function ServicePage({ locale, line, slug }: { locale: Locale; line: Line; slug: string }) {
  const key = find(locale, line, slug);
  const d = services[locale][key];
  const c = t(locale);
  const s = c.service;
  const lineName = line === 'tokenization' ? c.ui.groupA : c.ui.groupB;
  const primary = { label: d.cta.label, href: contactUrl(locale, line) };
  const secondary = { label: s.secondary, href: contactUrl(locale, line) };
  const siblings = byLine(line).filter((k) => k !== key);

  return (
    <Site locale={locale} alt={serviceAlt(key)}>
      <PageHero
        crumb={{ label: lineName, href: pageUrl(locale, line) }}
        title={split(d.hero.title)}
        lead={d.hero.lead}
        primary={primary}
        secondary={secondary}
        micro={d.cta.micro}
        art={<ServiceScene name={catalog[key].icon} />}
      />

      {/* Who it is for, and the problem it solves */}
      <section className="section alt" aria-labelledby="problem-title">
        <div className="wrap pad-sm block-side">
          <div className="stack" style={{ gap: 20 }}>
            <p className="tag">{s.audience}</p>
            <ul className="chips">{d.audience.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
          <div className="stack" style={{ gap: 32 }}>
            <Title id="problem-title" {...split(d.problem.title)} />
            <ol className="points">{d.problem.points.map((p, i) => <li key={p}><span>{String(i + 1).padStart(2, '0')}</span><p>{p}</p></li>)}</ol>
          </div>
        </div>
      </section>

      <Block id="deliverables-title" title={{ a: s.deliverables }}>
        <ul className="commit-grid">
          {d.deliverables.map((x, i) => (
            <li key={x.title} className="commit-card">
              <span className="commit-n">{String(i + 1).padStart(2, '0')}</span>
              <div><h3>{x.title}</h3><p>{x.text}</p></div>
            </li>
          ))}
        </ul>
      </Block>

      {/* How it works: a left-to-right flow */}
      <section className="section alt" aria-labelledby="flow-title">
        <div className="wrap pad-sm stack" style={{ gap: 56 }}>
          <Title id="flow-title" {...split(d.diagram.caption)} />
          <ol className="flow" style={{ ['--n' as string]: d.diagram.steps.length }}>
            {d.diagram.steps.map((st, i) => (
              <li key={st.label}>
                <span className="flow-node">{i + 1}</span>
                <strong>{st.label}</strong>
                <span>{st.note}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Block id="phases-title" title={{ a: s.phases }}>
        <ol className="phase-row">
          {d.phases.map((p, i) => (
            <li key={p.name}>
              <span className="tag">{String(i + 1).padStart(2, '0')} · {p.duration}</span>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </Block>

      <Block id="route-title" title={split(d.route.title)} lead={d.route.intro} side alt>
        <dl className="terms">
          {d.route.items.map((r) => <div key={r.term}><dt>{r.term}</dt><dd>{r.text}</dd></div>)}
        </dl>
      </Block>

      <Block id="own-title" title={{ a: s.ownership }}>
        <div className="stack" style={{ gap: 40 }}>
          <Table cols={s.ownershipCols} rows={d.ownership.map((o) => [o.item, o.owner, o.note])} />
          <div className="not-strip">
            <h3>{s.notFit}</h3>
            <ul>
              {d.notFit.map((x) => (
                <li key={x}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Block>

      <Block id="svc-faq-title" title={{ a: s.faq }} side alt>
        <FaqList items={d.faq} />
      </Block>

      <div style={{ paddingTop: 'var(--blk)' }}>
        <CtaBand title={split(d.cta.title)} primary={primary} secondary={secondary} micro={d.cta.micro} />
      </div>

      <section className="section" aria-labelledby="related-title">
        <div className="wrap pad-sm stack" style={{ gap: 40 }}>
          <Title id="related-title" a={s.related} b={lineName.toLowerCase()} />
          <ul className="svc-grid">
            {siblings.map((k) => (
              <li key={k}>
                <a className="deck-card svc-card" href={serviceUrl(locale, k)}>
                  <span className="deck-top"><Icon name={catalog[k].icon} /></span>
                  <span>
                    <span className="deck-t">{catalog[k].title[locale]}</span>
                    <span className="deck-d">{catalog[k].summary[locale]}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Site>
  );
}

import { Icon } from '../ui';
import { Block, CtaBand, Cube, FaqList, PageHero, Site, Table, Title, meta } from './shared';
import { t } from '@/lib/content';
import { byLine, catalog } from '@/lib/catalog';
import { contactUrl, pageAlt, pageUrl, serviceUrl, type Line, type Locale } from '@/lib/i18n';

export const pillarMeta = (l: Locale, line: Line) => meta(l, t(l).pages[line].seo, pageAlt(line));

/** A line of work (tokenization or infrastructure): its six services, the key table, questions and a call to action. */
export default function PillarPage({ locale, line }: { locale: Locale; line: Line }) {
  const c = t(locale).pages[line];
  const keys = byLine(line);
  // Tokenization offers the quiz as a second step; infrastructure goes straight to an engineer.
  const secondary = { label: c.secondary, href: line === 'tokenization' ? pageUrl(locale, 'assess') : contactUrl(locale, line) };
  return (
    <Site locale={locale} alt={pageAlt(line)}>
      <PageHero
        kicker={c.kicker}
        title={{ a: c.titleA, b: c.titleB }}
        lead={c.lead}
        primary={{ label: c.primary, href: contactUrl(locale, line) }}
        secondary={secondary}
        micro={c.micro}
        art={<Cube />}
      />

      <section className="section alt" aria-labelledby="list-title">
        <div className="wrap pad-sm stack" style={{ gap: 48 }}>
          <Title id="list-title" a={c.listTitle} />
          <ul className="svc-grid">
            {keys.map((k, i) => (
              <li key={k}>
                <a className="deck-card svc-card" href={serviceUrl(locale, k)}>
                  <span className="deck-top">
                    <Icon name={catalog[k].icon} />
                    <span className="deck-n">{String(i + 1).padStart(2, '0')}</span>
                  </span>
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

      <Block id="table-title" title={{ a: c.tableTitle }} lead={c.tableLead}>
        <Table cols={c.tableCols} rows={c.table} />
      </Block>

      <Block id="faq-title" title={{ a: c.faqTitle }} side alt>
        <FaqList items={c.faq} />
      </Block>

      <div style={{ paddingTop: 'var(--blk)' }}>
        <CtaBand title={{ a: c.finalTitleA, b: c.finalTitleB }} primary={{ label: c.primary, href: contactUrl(locale, line) }} secondary={secondary} micro={c.micro} />
      </div>
    </Site>
  );
}

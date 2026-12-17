import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Page from '../Page';
import Header from '../Header';
import Footer from '../Footer';
import { Arrow, Kicker } from '../ui';
import { SmallMosaic } from '../FinalCta';
import { t } from '@/lib/content';
import type { Alt, Locale } from '@/lib/i18n';

/** Page shell shared by every page: skip link, header, content and footer. */
export function Site({ locale, alt, children }: { locale: Locale; alt: Alt; children: ReactNode }) {
  return (
    <Page>
      <a className="skip" href="#main">{t(locale).ui.skip}</a>
      <Header locale={locale} alt={alt} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
    </Page>
  );
}

/** Title, description, canonical and the hreflang pair for one page. */
export function meta(locale: Locale, seo: { title: string; description: string }, alt: Alt): Metadata {
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: alt[locale], languages: { en: alt.en, es: alt.es, 'x-default': alt.en } },
    openGraph: { title: seo.title, description: seo.description, locale: t(locale).ogLocale, type: 'website', images: ['/brand/trinto-lockup.jpg'] },
  };
}

/** A heading in the site's style: the second half in gold. */
export function Title({ a, b, as: Tag = 'h2', className = 'h2', id }: { a: string; b?: string; as?: 'h1' | 'h2' | 'h3'; className?: string; id?: string }) {
  return <Tag id={id} className={className}>{a}{b ? <> <em>{b}</em></> : null}</Tag>;
}

/** Splits a one-piece heading at its first comma or colon, so its second half can be gold. */
export function split(s: string): { a: string; b?: string } {
  const m = s.match(/^(.+?[,:])\s+(.+)$/);
  return m ? { a: m[1], b: m[2] } : { a: s };
}

export type Action = { href: string; label: string };

/** The top of an inner page: breadcrumb or kicker, h1, lead, actions; optional art on the right. */
export function PageHero({ kicker, crumb, title, lead, primary, secondary, micro, art }: {
  kicker?: string; crumb?: Action; title: { a: string; b?: string }; lead: string;
  primary?: Action; secondary?: Action; micro?: string; art?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="page-hero-glow" aria-hidden="true" />
      <div className="wrap page-hero-grid">
        <div className="stack" style={{ gap: 28 }}>
          {crumb ? <p className="crumb"><a href={crumb.href}>{crumb.label}</a></p> : kicker ? <Kicker>{kicker}</Kicker> : null}
          <Title as="h1" className="h1" a={title.a} b={title.b} />
          <p className="lead" style={{ maxWidth: 600 }}>{lead}</p>
          {primary || secondary ? (
            <div className="stack" style={{ gap: 14 }}>
              <div className="actions">
                {primary ? <a href={primary.href} className="btn btn-fill">{primary.label} <Arrow /></a> : null}
                {secondary ? <a href={secondary.href} className="link-u">{secondary.label}</a> : null}
              </div>
              {micro ? <p className="micro">{micro}</p> : null}
            </div>
          ) : null}
        </div>
        {art ? <div className="page-hero-art">{art}</div> : null}
      </div>
    </section>
  );
}

/** The floating marble cube, used as page art. */
export function Cube() {
  return (
    <div className="faq-mark hero-mark" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/trinto-mark.webp" width={400} height={461} alt="" />
    </div>
  );
}

/** Closing call to action, in the same card as the home page's. */
export function CtaBand({ title, primary, secondary, micro, id = 'page-cta-title' }: {
  title: { a: string; b?: string }; primary: Action; secondary?: Action; micro?: string; id?: string;
}) {
  return (
    <section style={{ padding: '24px 0 var(--sec-b)' }} aria-labelledby={id}>
      <div className="wrap">
        <div className="cta">
          <div className="cells" aria-hidden="true">
            {Array.from({ length: 220 }, (_, i) => <span key={i} />)}
          </div>
          <div className="cta-copy stack" style={{ gap: 26 }}>
            <Title id={id} a={title.a} b={title.b} className="h2" />
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px 24px' }}>
              <a href={primary.href} className="btn btn-fill">{primary.label} <Arrow /></a>
              {secondary ? <a href={secondary.href} className="btn btn-line">{secondary.label} <Arrow /></a> : null}
            </div>
            {micro ? <p className="micro">{micro}</p> : null}
          </div>
          <div className="floaty"><SmallMosaic /></div>
        </div>
      </div>
    </section>
  );
}

/** Questions and answers that open one at a time, like the home page FAQ. */
export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq-list">
      {items.map((it, i) => (
        <details key={it.q} open={i === 0}>
          <summary>
            <span>{it.q}</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
          </summary>
          <p>{it.a}</p>
        </details>
      ))}
    </div>
  );
}

/** A section with a kicker-less heading on the left and content on the right, or stacked. */
export function Block({ title, lead, children, alt = false, side = false, id }: {
  title: { a: string; b?: string }; lead?: string; children: ReactNode; alt?: boolean; side?: boolean; id?: string;
}) {
  return (
    <section className={`section${alt ? ' alt' : ''}`} aria-labelledby={id}>
      <div className={`wrap pad-sm ${side ? 'block-side' : 'stack'}`} style={side ? undefined : { gap: 48 }}>
        <div className="stack" style={{ gap: 20 }}>
          <Title id={id} a={title.a} b={title.b} />
          {lead ? <p className="lead">{lead}</p> : null}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

/** A simple table that scrolls sideways on narrow screens. */
export function Table({ cols, rows }: { cols: string[]; rows: string[][] }) {
  return (
    <div className="table-scroll">
      <table className="own">
        <thead><tr>{cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((x, i) => (i === 0 ? <th key={i} scope="row">{x}</th> : <td key={i}>{x}</td>))}</tr>)}</tbody>
      </table>
    </div>
  );
}

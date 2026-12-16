import Logo from './Logo';
import BigWord from './BigWord';
import { t } from '@/lib/content';
import { byLine, catalog } from '@/lib/catalog';
import { pageUrl, serviceUrl, type Locale } from '@/lib/i18n';

/** Footer: every service and page is one click away, in the current language. */
export default function Footer({ locale }: { locale: Locale }) {
  const c = t(locale);
  const f = c.footer;
  const lines = (['tokenization', 'infrastructure'] as const).map((line, i) => ({
    title: i === 0 ? c.ui.groupA : c.ui.groupB,
    href: pageUrl(locale, line),
    items: byLine(line).map((k) => ({ label: catalog[k].title[locale], href: serviceUrl(locale, k) })),
  }));
  const company = (['method', 'assess', 'contact', 'legal', 'privacy'] as const).map((k) => ({ label: f.links[k], href: pageUrl(locale, k) }));
  return (
    <footer className="footer">
      <div className="wrap stack" style={{ paddingTop: 80, paddingBottom: 40, gap: 56 }}>
        <div className="foot-grid">
          <div className="stack" style={{ gap: 20 }}>
            <Logo locale={locale} tagline />
            <p style={{ fontSize: 18, fontWeight: 300, lineHeight: 1.45, maxWidth: '16em' }}>{f.line}</p>
            <a href={`mailto:${c.brand.email}`} style={{ fontSize: 14 }}>{c.brand.email}</a>
          </div>
          {lines.map((col) => (
            <div key={col.title}>
              <h2><a href={col.href}>{col.title}</a></h2>
              <ul>{col.items.map((it) => <li key={it.href}><a href={it.href}>{it.label}</a></li>)}</ul>
            </div>
          ))}
          <div>
            <h2>{f.company}</h2>
            <ul>{company.map((it) => <li key={it.href}><a href={it.href}>{it.label}</a></li>)}</ul>
          </div>
        </div>
        <BigWord text={c.brand.name.toUpperCase()} />
        <div className="legal"><p>© {new Date().getFullYear()} {c.brand.name}. {f.legal}</p></div>
      </div>
    </footer>
  );
}

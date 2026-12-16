import Logo from './Logo';
import BigWord from './BigWord';
import { brand, footer, lines } from '@/lib/content';

export default function Footer() {
  const cols = [
    { title: 'Tokenization', items: lines.items[0].services.map((s) => s.title) },
    { title: 'Infrastructure', items: lines.items[1].services.map((s) => s.title) },
    { title: 'Company', items: footer.agency },
  ];
  return (
    <footer className="footer">
      <div className="wrap stack" style={{ paddingTop: 80, paddingBottom: 40, gap: 56 }}>
        <div className="foot-grid">
          <div className="stack" style={{ gap: 20 }}>
            <Logo tagline />
            <p style={{ fontSize: 18, fontWeight: 300, lineHeight: 1.45, maxWidth: '16em' }}>{footer.line}</p>
            <a href={`mailto:${brand.email}`} style={{ fontSize: 14 }}>{brand.email}</a>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h2>{c.title}</h2>
              <ul>{c.items.map((t) => <li key={t}><a href="#top">{t}</a></li>)}</ul>
            </div>
          ))}
        </div>
        <BigWord text={brand.name.toUpperCase()} />
        <div className="legal"><p>{footer.legal}</p></div>
      </div>
    </footer>
  );
}

import { Arrow, Kicker } from './ui';
import { t } from '@/lib/content';
import { contactUrl, type Locale } from '@/lib/i18n';
import { prismGrid, seeded } from '@/lib/iso';

const rnd = seeded(5);
const LIT = new Set(['1-1', '2-1', '3-1', '2-2', '2-3']);
const PRISMS = prismGrid(5, 34, 180, 70, (i, j) => (LIT.has(`${i}-${j}`) ? [44, true] : [4 + rnd() * 18, false]));

export function SmallMosaic() {
  return (
    <svg viewBox="0 0 360 300" style={{ width: '100%', maxWidth: 360, height: 'auto' }} aria-hidden="true">
      <defs>
        <radialGradient id="fglow" cx="50%" cy="55%" r="50%"><stop offset="0" stopColor="#c9ab6f" stopOpacity="0.3" /><stop offset="1" stopColor="#c9ab6f" stopOpacity="0" /></radialGradient>
        <linearGradient id="ftop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="1" stopColor="#fff" stopOpacity="0.03" /></linearGradient>
        <linearGradient id="ftopLit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e2b8" stopOpacity="0.95" /><stop offset="1" stopColor="#a8873f" stopOpacity="0.6" /></linearGradient>
        <linearGradient id="fsideL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.1" /><stop offset="1" stopColor="#fff" stopOpacity="0.01" /></linearGradient>
        <linearGradient id="fsideR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9ab6f" stopOpacity="0.24" /><stop offset="1" stopColor="#c9ab6f" stopOpacity="0" /></linearGradient>
      </defs>
      <ellipse cx="180" cy="170" rx="173" ry="126" fill="url(#fglow)" />
      {PRISMS.map((p) => (
        <g key={p.key}>
          <polygon points={p.left} fill="url(#fsideL)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
          <polygon points={p.right} fill="url(#fsideR)" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
          <polygon points={p.top} fill={`url(#${p.lit ? 'ftopLit' : 'ftop'})`} stroke={p.lit ? 'rgba(246,231,196,0.6)' : 'rgba(255,255,255,0.2)'} strokeWidth={p.lit ? 1.2 : 0.8} />
          {p.lit ? <polyline points={p.front} fill="none" stroke="#fff6e4" strokeOpacity="0.9" strokeWidth="1.4" /> : null}
        </g>
      ))}
    </svg>
  );
}

export default function FinalCta({ locale }: { locale: Locale }) {
  const finalCta = t(locale).finalCta;
  return (
    <section id="contact" style={{ padding: '24px 0 96px' }} aria-labelledby="cta-title">
      <div className="wrap">
        <div className="cta">
          {/* a grid of cells that light up under the cursor and fade, leaving a trail */}
          <div className="cells" aria-hidden="true">
            {Array.from({ length: 220 }, (_, i) => <span key={i} />)}
          </div>
          <div className="cta-copy stack" style={{ gap: 26 }}>
            <Kicker>{finalCta.kicker}</Kicker>
            <h2 id="cta-title" className="h2" style={{ fontSize: 'clamp(34px, 3.8vw, 52px)' }}>{finalCta.titleA} <em>{finalCta.titleB}</em></h2>
            <p className="lead" style={{ fontSize: 16, maxWidth: 540 }}>{finalCta.lead}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px 24px' }}>
              <a href={contactUrl(locale, 'tokenization')} className="btn btn-fill">{finalCta.primary} <Arrow /></a>
              <a href={contactUrl(locale, 'infrastructure')} className="btn btn-line">{finalCta.secondary} <Arrow /></a>
            </div>
            <p className="micro">{finalCta.micro}</p>
          </div>
          <div className="floaty"><SmallMosaic /></div>
        </div>
      </div>
    </section>
  );
}

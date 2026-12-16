'use client';

import { useEffect, useState } from 'react';
import Logo from './Logo';
import { Arrow } from './ui';
import { t } from '@/lib/content';
import { contactUrl, other, sectionUrl, type Alt, type Locale } from '@/lib/i18n';

/**
 * Sticky header: every home-page section on wide screens, a Menu panel on narrower ones.
 * On the home page the section in view is highlighted; from other pages the links lead back to it.
 * The language switch goes to the same page in the other language (`alt`).
 */
export default function Header({ locale, alt }: { locale: Locale; alt: Alt }) {
  const c = t(locale);
  const nav = c.nav.map((n) => ({ ...n, href: sectionUrl(locale, n.id) }));
  const to = other(locale);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  // Highlight the section that crosses the band just under the header.
  useEffect(() => {
    const els = c.nav.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    // Above the first section nothing is highlighted.
    const onScroll = () => { if (els[0] && els[0].getBoundingClientRect().top > window.innerHeight * 0.3) setActive(''); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close the menu with Escape, or when the window grows wide enough for the full nav.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const mq = window.matchMedia('(min-width: 1280px)');
    const onMq = () => { if (mq.matches) setOpen(false); };
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => { window.removeEventListener('keydown', onKey); mq.removeEventListener('change', onMq); };
  }, [open]);

  return (
    <header className={`header${open ? ' menu-open' : ''}`}>
      <div className="wrap">
        <Logo locale={locale} />
        <nav className="nav" aria-label={c.ui.sections}>
          {nav.map((item) => (
            <a key={item.id} href={item.href} aria-current={active === item.id ? 'location' : undefined}>{item.label}</a>
          ))}
        </nav>
        <div className="header-end">
          <a href={alt[to]} className="lang" hrefLang={to} lang={to}>{c.switchTo}</a>
          <a href={contactUrl(locale)} className="btn btn-line btn-sm header-cta">{c.ui.navCta} <Arrow /></a>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu-panel" onClick={() => setOpen((o) => !o)}>
            <span className="menu-icon" aria-hidden="true"><i /><i /></span>
            {open ? c.ui.close : c.ui.menu}
          </button>
        </div>
      </div>

      <nav id="menu-panel" className="menu-panel" aria-label={c.ui.sections} hidden={!open}>
        <div className="wrap">
          {nav.map((item, i) => (
            <a key={item.id} href={item.href} onClick={() => setOpen(false)} aria-current={active === item.id ? 'location' : undefined}>
              <span className="menu-n">{String(i + 1).padStart(2, '0')}</span>{item.label}
            </a>
          ))}
          <a href={contactUrl(locale)} className="btn btn-fill menu-cta" onClick={() => setOpen(false)}>{c.ui.navCta} <Arrow /></a>
          <a href={alt[to]} className="menu-lang" hrefLang={to} lang={to}>{c.switchTo}</a>
        </div>
      </nav>
    </header>
  );
}

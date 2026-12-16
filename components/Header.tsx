'use client';

import { useEffect, useState } from 'react';
import Logo from './Logo';
import { Arrow } from './ui';
import { lang, nav } from '@/lib/content';

/** Sticky header: every section on wide screens, a Menu panel on narrower ones; the section in view is highlighted. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  // Highlight the section that crosses the band just under the header.
  useEffect(() => {
    const els = nav.map((n) => document.querySelector<HTMLElement>(n.href)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(`#${e.target.id}`); }),
      { rootMargin: '-30% 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    // Above the first section nothing is highlighted.
    const onScroll = () => { if (els[0] && els[0].getBoundingClientRect().top > window.innerHeight * 0.3) setActive(''); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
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
        <Logo />
        <nav className="nav" aria-label="Sections">
          {nav.map((item) => (
            <a key={item.href} href={item.href} aria-current={active === item.href ? 'location' : undefined}>{item.label}</a>
          ))}
        </nav>
        <div className="header-end">
          <a href={lang.href} className="lang">{lang.label}</a>
          <a href="#contact" className="btn btn-line btn-sm header-cta">Feasibility call <Arrow /></a>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu-panel" onClick={() => setOpen((o) => !o)}>
            <span className="menu-icon" aria-hidden="true"><i /><i /></span>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      <nav id="menu-panel" className="menu-panel" aria-label="Sections" hidden={!open}>
        <div className="wrap">
          {nav.map((item, i) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={active === item.href ? 'location' : undefined}>
              <span className="menu-n">{String(i + 1).padStart(2, '0')}</span>{item.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-fill menu-cta" onClick={() => setOpen(false)}>Feasibility call <Arrow /></a>
        </div>
      </nav>
    </header>
  );
}

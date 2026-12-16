'use client';

import { useEffect, useRef } from 'react';
import styles from './TilesHero.module.css';
import { Arrow } from './ui';
import { mountTilesHero, type TilesHandle, type TilesFinish } from '@/lib/tiles-engine';
import { t } from '@/lib/content';
import { contactUrl, pageUrl, type Locale } from '@/lib/i18n';

type Props = {
  /** Height of the sticky site header, so the stage pins just below it. */
  headerOffset?: number;
  /** 'graphite' (brand: dark metal with gold edges) or 'champagne' (brushed light metal). */
  finish?: TilesFinish;
  /** Shown while loading and when WebGL2 is unavailable. */
  posterSrc?: string;
};

/**
 * Scroll-scrubbed metallic tile hero.
 * The section is ~2.6 screens tall; the stage stays pinned while the
 * scene goes from a flat grid to the final pose. Scrolling back reverses it.
 * Progress is written to a CSS variable (--p), so React never re-renders on scroll.
 */
export default function TilesHero({ locale, headerOffset = 88, posterSrc, finish = 'graphite' }: Props & { locale: Locale }) {
  const hero = t(locale).hero;
  const c = t(locale);
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const track = trackRef.current, stage = stageRef.current, canvas = canvasRef.current;
    if (!track || !stage || !canvas) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wide = () => stage.clientWidth > 900;
    const shift = () => (wide() ? 0.4 : 0);
    const shiftY = () => (wide() ? 0 : 0.42);
    let tiles: TilesHandle | null = null;
    try {
      tiles = mountTilesHero(canvas, { grid: 12, shift: shift(), shiftY: shiftY(), finish, reducedMotion: reduced, pointerTarget: stage });
    } catch {
      tiles = null;
    }
    if (!tiles?.ok) {
      track.dataset.webgl = 'off';
    }
    if (reduced) {
      track.style.setProperty('--p', '1');
      tiles?.jump(1);
      return () => tiles?.destroy();
    }

    let raf = 0;
    let cur = 0;
    let target = 0;
    const read = () => {
      const r = track.getBoundingClientRect();
      const run = track.offsetHeight - stage.offsetHeight;
      target = Math.min(1, Math.max(0, (headerOffset - r.top) / Math.max(1, run)));
      tiles?.setProgress(target);            // the engine eases the 3D on its own
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      raf = 0;
      cur += (target - cur) * 0.12;
      if (Math.abs(target - cur) < 0.0008) cur = target;
      track.style.setProperty('--p', cur.toFixed(4));
      if (cur !== target) raf = requestAnimationFrame(tick);
    };
    const onResize = () => { tiles?.setShift(shift(), shiftY()); read(); };

    read();
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', read);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
      tiles?.destroy();
    };
  }, [headerOffset, finish]);

  return (
    <section
      ref={trackRef}
      className={styles.track}
      style={{ ['--header' as string]: `${headerOffset}px` }}
      aria-labelledby="hero-title"
    >
      <div ref={stageRef} className={styles.stage}>
        {posterSrc ? <img className={styles.poster} src={posterSrc} alt="" /> : null}
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
        <div className={styles.shadeLeft} aria-hidden="true" />
        <div className={styles.shadeBottom} aria-hidden="true" />

        <div className={styles.content}>
          <div className={styles.kicker}>
            <p>{hero.kicker}</p>
            <span />
          </div>
          <h1 id="hero-title" className={styles.title}>
            {hero.titleA} <span>{hero.titleB}</span>
          </h1>
          <div className={styles.reveal}>
            <p className={styles.lead}>{hero.lead}</p>
            <div className={styles.actions}>
              <a href={contactUrl(locale, 'tokenization')} className="btn btn-fill">{hero.primary} <Arrow /></a>
              <a href={pageUrl(locale, 'assess')} className="link-u">{hero.secondary}</a>
            </div>
            <p className="micro">{hero.micro}</p>
          </div>
        </div>

        <div className={styles.hint} aria-hidden="true">
          <span>{c.ui.scrollHint}</span>
          <span className={styles.rail}><span /></span>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { Kicker } from './ui';
import { t } from '@/lib/content';
import type { Locale } from '@/lib/i18n';
import { mountStage, type StageHandle } from '@/lib/stage-engine';

const CYCLE = 4600;

/** "From asset to token": a WebGL stage that shows the asset, the tokens and the network, with plain-language labels on top. */
export default function Mosaic({ locale }: { locale: Locale }) {
  const mosaic = t(locale).mosaic;
  const c = t(locale);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stage = useRef<StageHandle | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [reduced, setReduced] = useState(false);
  const [gl, setGl] = useState<boolean | null>(null); // null until we know
  const [step, setStep] = useState(0);
  const [ex, setEx] = useState(0);
  const [cycle, setCycle] = useState(0); // bumps restart the step's progress bar and the timer
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const r = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReduced(r);
    const c = canvasRef.current;
    let s: StageHandle | null = null;
    try { s = c ? mountStage(c, { reducedMotion: r }) : null; } catch { s = null; }
    stage.current = s;
    setGl(!!s);
    return () => { s?.destroy(); stage.current = null; };
  }, []);

  useEffect(() => { stage.current?.set(step, ex); }, [step, ex, gl]);

  // Start the tour when the section comes into view, so visitors begin at step 1.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => {
      setInView(e.isIntersecting);
      if (!e.isIntersecting) return;
      if (!seen) { seen = true; setStep(0); }
      setCycle((c) => c + 1); // restart this step's bar and timer together
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay: each step holds for CYCLE ms; after the network it starts over with the next kind of asset.
  useEffect(() => {
    if (reduced || !inView) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (step === 2) setEx((e) => (e + 1) % mosaic.examples.length);
      setStep((step + 1) % 3);
      setCycle((c) => c + 1);
    }, CYCLE);
    return () => clearTimeout(timer.current);
  }, [step, ex, cycle, reduced, inView]);

  const go = (i: number) => { setStep(i); setCycle((c) => c + 1); };
  const pick = (i: number) => { setEx(i); setCycle((c) => c + 1); };

  const example = mosaic.examples[ex];
  const L = mosaic.labels;
  const layer = (k: number) => `stage-layer${step === k ? ' on' : ''}`;

  return (
    <section ref={sectionRef} id="how" className="section" aria-labelledby="mosaic-title">
      <div className="wrap mosaic-grid">
        <div className="stack" style={{ gap: 28 }}>
          <Kicker>{mosaic.kicker}</Kicker>
          <h2 id="mosaic-title" className="h2">{mosaic.titleA} <em>{mosaic.titleB}</em></h2>
          <p className="lead">{mosaic.lead}</p>
          <div className="works">
            <p className="works-label">{mosaic.worksFor}</p>
            <div className="pills" role="group" aria-label={mosaic.worksFor}>
              {mosaic.examples.map((e, i) => (
                <button key={e.label} type="button" className={`pill${i === ex ? ' on' : ''}`} aria-pressed={i === ex} onClick={() => pick(i)}>
                  {e.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mosaic-art">
          <div className="stage" role="img" aria-label={`${mosaic.steps[step].name}: ${mosaic.captions[step].replace('{example}', example.long)}`}>
            <div className="stage-glow" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {gl === false && <img className="stage-poster" src={`/brand/mosaic-${step + 1}-${step === 2 ? 1 : ex + 1}.jpg`} alt="" />}
            <canvas ref={canvasRef} className="stage-canvas" aria-hidden="true" />

            <div className={layer(0)} aria-hidden="true">
              <span className="chip strong" style={{ left: '50%', top: '2.5%' }}>{L.asset} {example.long}</span>
              <span className="chip" style={{ left: '50%', top: '97%' }}>{L.vehicle}</span>
            </div>

            <div className={layer(1)} aria-hidden="true">
              <span className="chip strong" style={{ left: '50%', top: '9%' }}>{L.share} {example.short}</span>
              {mosaic.holders.map((h, i) => (
                <span key={h.name} className="holder" style={{ left: ['16%', '50%', '84%'][i], top: ['82%', '90%', '82%'][i] }}>
                  <span className={`avatar a${i}`}>{h.initials}</span>
                  <span className="holder-txt"><b>{h.name}</b><span>{h.amount}</span></span>
                </span>
              ))}
            </div>

            <div className={layer(2)} aria-hidden="true">
              <svg className="wires" viewBox="0 0 600 500" preserveAspectRatio="none">
                {[[220, 129], [270, 243], [330, 357], [380, 471]].map(([a, b]) => (
                  <g key={a}>
                    <path d={`M${a} 318 C${a} 340 ${b} 340 ${b} 365`} className="wire" />
                    <path d={`M${a} 318 C${a} 340 ${b} 340 ${b} 365`} className="wire flow" />
                  </g>
                ))}
              </svg>
              {mosaic.wallets.map((w, i) => (
                <span key={w.label} className={`wallet w${i}`}>
                  <span className="wallet-ring"><span className={`avatar a${i ? 2 : 0}`}>{w.initials}</span></span>
                  <span className="wallet-label">{w.label}</span>
                </span>
              ))}
              <div className="ledger">
                <div className="ledger-head"><span>{L.record}</span><span>{L.copies}</span></div>
                {mosaic.ledger.map((r, i) => (
                  <div key={r.text} className={`ledger-row${i === 0 ? ' hot' : ''}`}>
                    <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7.2" fill="#c9ab6f" /><path d="M4.8 8.2l2.1 2.1 4.3-4.5" fill="none" stroke="#17130b" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span className="ledger-txt">{r.text}</span>
                    <span className="ledger-when">{r.when}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="captions" aria-live="polite">
            {mosaic.captions.map((c, i) => (
              <div key={i} className={`caption${step === i ? ' on' : ''}`} aria-hidden={step !== i}>
                <p className="tag">0{i + 1} · {mosaic.steps[i].name}</p>
                <p className="caption-txt">{c.replace('{example}', example.long)}</p>
                {/* Narrow screens: the compact step selector drops this line, so the caption carries it. */}
                <p className="caption-we"><b>{mosaic.weDo}</b> {mosaic.steps[i].we}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Below the stage on wide screens; on narrow ones, a selector above it (globals.css, Mosaic chapter). */}
        <div className="steps" role="group" aria-label={c.ui.stepsLabel} style={{ ['--cycle' as string]: `${CYCLE}ms` }}>
          {mosaic.steps.map((s, i) => (
            <button
              key={`${s.name}-${i === step ? cycle : 0}`}
              type="button"
              className={`step${i === step ? ' on' : ''}${i < step ? ' done' : ''}${inView ? '' : ' paused'}`}
              aria-pressed={i === step}
              onClick={() => go(i)}
            >
              <span className="step-bar"><span /></span>
              <span className="step-txt">
                <span className="step-n">0{i + 1}</span>
                <span className="step-name">{s.name}</span>
                <span className="step-body">
                  <span className="step-t">{s.text}</span>
                  <span className="step-we"><b>{mosaic.weDo}</b> {s.we}</span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

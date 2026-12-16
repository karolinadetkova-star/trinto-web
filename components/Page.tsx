'use client';

import { useRef, type ReactNode } from 'react';

/** Page shell: a soft gold light follows the cursor across every section. */
export default function Page({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      id="top"
      ref={ref}
      className="page"
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || e.pointerType !== 'mouse') return;
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      <div className="spotlight" aria-hidden="true" />
      {children}
    </div>
  );
}

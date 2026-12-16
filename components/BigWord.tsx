'use client';

/** The giant outlined wordmark in the footer; the letters light up under the cursor. */
export default function BigWord({ text }: { text: string }) {
  return (
    <p
      aria-hidden="true"
      className="bigword"
      onPointerMove={(e) => {
        const el = e.currentTarget, r = el.getBoundingClientRect();
        el.style.setProperty('--fx', `${e.clientX - r.left}px`);
        el.style.setProperty('--fy', `${e.clientY - r.top}px`);
        el.style.setProperty('--fa', '1');
      }}
      onPointerLeave={(e) => e.currentTarget.style.setProperty('--fa', '0')}
    >
      {text}
    </p>
  );
}

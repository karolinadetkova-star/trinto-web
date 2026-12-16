import type { ReactNode } from 'react';
import type { IconName } from '@/lib/content';

export function Kicker({ children }: { children: ReactNode }) {
  return (
    <div className="kicker">
      <p>{children}</p>
      <span />
    </div>
  );
}

/** Heading whose second half is set in brand gold. */
export function Title({ a, b, as: Tag = 'h2', className = 'h2' }: { a: string; b: string; as?: 'h1' | 'h2' | 'h3'; className?: string }) {
  return (
    <Tag className={className}>
      {a} <em>{b}</em>
    </Tag>
  );
}

export function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Check() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

const ICONS: Record<IconName, ReactNode> = {
  'real-estate': <><path d="M3 21h18" /><path d="M5 21V8l7-5 7 5v13" /><path d="M9 21v-6h6v6" /><path d="M9 10h.01M15 10h.01" /></>,
  funds: <><circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="18" r="2.5" /><path d="M10.8 7.2 6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9" /></>,
  debt: <><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5V12h8.5" /></>,
  equity: <><path d="M4 20h16" /><path d="M6 20v-6h3v6M11 20V9h3v11M16 20V5h3v15" /></>,
  stablecoins: <><ellipse cx="12" cy="6" rx="7" ry="2.8" /><path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" /><path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" /></>,
  structuring: <><path d="M14 3H6v18h12V7z" /><path d="M14 3v4h4" /><path d="m10 12-2 2 2 2M14 12l2 2-2 2" /></>,
  nodes: <><rect x="3.5" y="4" width="17" height="6" rx="1.5" /><rect x="3.5" y="14" width="17" height="6" rx="1.5" /><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6" /></>,
  validators: <><path d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
  private: <><circle cx="12" cy="12" r="2.2" /><circle cx="12" cy="3.8" r="1.6" /><circle cx="19.2" cy="16" r="1.6" /><circle cx="4.8" cy="16" r="1.6" /><path d="M12 5.4v4.4M17.8 15.2l-3.9-2.1M6.2 15.2l3.9-2.1" /></>,
  rollups: <><path d="m12 3 9 4.5-9 4.5-9-4.5z" /><path d="m3 12 9 4.5 9-4.5" /><path d="m3 16.5 9 4.5 9-4.5" /></>,
  custody: <><circle cx="8" cy="14" r="4.5" /><path d="m11.2 10.8 8.3-8.3M16 6l2.5 2.5M14 8l2 2" /></>,
  sre: <path d="M3 12h4l2.5-6 5 12 2.5-6h4" />,
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

import { brand } from '@/lib/content';

/**
 * Header logo: a simplified isometric cube with gold inlay, plus the wordmark.
 * Placeholder drawn to match the Trinto lockup: swap in the official SVG
 * export of the mark when the designer delivers it.
 */
export default function Logo() {
  return (
    <a href="#top" className="logo" aria-label={brand.name}>
      <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
        <defs>
          <linearGradient id="lg-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7b7f83" /><stop offset="1" stopColor="#55595c" /></linearGradient>
          <linearGradient id="lg-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4d50" /><stop offset="1" stopColor="#2f3133" /></linearGradient>
          <linearGradient id="lg-r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b3e40" /><stop offset="1" stopColor="#242628" /></linearGradient>
        </defs>
        <polygon points="20,3 35,11.5 20,20 5,11.5" fill="url(#lg-top)" />
        <polygon points="5,11.5 20,20 20,37 5,28.5" fill="url(#lg-l)" />
        <polygon points="35,11.5 20,20 20,37 35,28.5" fill="url(#lg-r)" />
        <polygon points="20,9 27.5,13.2 20,17.4 12.5,13.2" fill="#0a0a0b" opacity="0.55" />
        <path d="M12.5 13.2 20 17.4 27.5 13.2M20 17.4V31" fill="none" stroke="#c9ab6f" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M8.5 19v7.5l4.5 2.6M31.5 19v7.5L27 29.1" fill="none" stroke="#c9ab6f" strokeWidth="1.1" strokeLinejoin="round" />
      </svg>
      <span className="logo-word">{brand.name}</span>
    </a>
  );
}

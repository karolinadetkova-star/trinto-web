import { brand } from '@/lib/content';

/**
 * The marble Trinto logo (cube and wordmark), made from Trinto-logo/marble without its tagline:
 * at logo size the drawn tagline is too small to read, so `tagline` sets it as real text instead.
 */
export default function Logo({ tagline = false }: { tagline?: boolean }) {
  return (
    <a href="#top" className={`logo${tagline ? ' with-tagline' : ''}`} aria-label={brand.name}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-img" src="/brand/trinto-logo-mark-word.webp" width={311} height={120} alt="" />
      {tagline && <span className="logo-tagline">{brand.tagline}</span>}
    </a>
  );
}

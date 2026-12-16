import { t } from '@/lib/content';
import { pageUrl, type Locale } from '@/lib/i18n';

/**
 * The marble Trinto logo (cube and wordmark), made from Trinto-logo/marble without its tagline:
 * at logo size the drawn tagline is too small to read, so `tagline` sets it as real text instead.
 * Links to the home page in the current language.
 */
export default function Logo({ locale, tagline = false }: { locale: Locale; tagline?: boolean }) {
  const brand = t(locale).brand;
  return (
    <a href={pageUrl(locale, 'home')} className={`logo${tagline ? ' with-tagline' : ''}`} aria-label={brand.name}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="logo-img" src="/brand/trinto-logo-mark-word.webp" width={311} height={120} alt="" />
      {tagline && <span className="logo-tagline">{brand.tagline}</span>}
    </a>
  );
}

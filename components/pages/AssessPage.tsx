import Assess from '../Assess';
import { Site, meta } from './shared';
import { t } from '@/lib/content';
import { pageAlt, type Locale } from '@/lib/i18n';

export const assessMeta = (l: Locale) => meta(l, t(l).pages.assess.seo, pageAlt('assess'));

/** The readiness check on its own page; the same quiz as on the home page. */
export default function AssessPage({ locale }: { locale: Locale }) {
  return (
    <Site locale={locale} alt={pageAlt('assess')}>
      <Assess locale={locale} page />
    </Site>
  );
}

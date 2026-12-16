import TilesHero from '../TilesHero';
import Ticker from '../Ticker';
import Mosaic from '../Mosaic';
import Lines from '../Lines';
import Layers from '../Layers';
import Facts from '../Facts';
import Method from '../Method';
import Assess from '../Assess';
import Principles from '../Principles';
import Faq from '../Faq';
import FinalCta from '../FinalCta';
import { Site, meta } from './shared';
import { t } from '@/lib/content';
import { pageAlt, type Locale } from '@/lib/i18n';

export const homeMeta = (l: Locale) => meta(l, t(l).seo, pageAlt('home'));

export default function HomePage({ locale }: { locale: Locale }) {
  return (
    <Site locale={locale} alt={pageAlt('home')}>
      <TilesHero locale={locale} headerOffset={88} finish="graphite" posterSrc="/brand/hero-poster.jpg" />
      <Ticker locale={locale} />
      <Mosaic locale={locale} />
      <Lines locale={locale} />
      <Layers locale={locale} />
      <Facts locale={locale} />
      <Method locale={locale} />
      <Assess locale={locale} />
      <Principles locale={locale} />
      <Faq locale={locale} />
      <FinalCta locale={locale} />
    </Site>
  );
}

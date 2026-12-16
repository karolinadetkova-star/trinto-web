import Page from '@/components/Page';
import Header from '@/components/Header';
import TilesHero from '@/components/TilesHero';
import Ticker from '@/components/Ticker';
import Mosaic from '@/components/Mosaic';
import Lines from '@/components/Lines';
import Layers from '@/components/Layers';
import Facts from '@/components/Facts';
import Method from '@/components/Method';
import Assess from '@/components/Assess';
import Principles from '@/components/Principles';
import Faq from '@/components/Faq';
import FinalCta from '@/components/FinalCta';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <Page>
      <Header />
      <main>
        <TilesHero headerOffset={88} finish="graphite" posterSrc="/brand/hero-poster.jpg" />
        <Ticker />
        <Mosaic />
        <Lines />
        <Layers />
        <Facts />
        <Method />
        <Assess />
        <Principles />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </Page>
  );
}

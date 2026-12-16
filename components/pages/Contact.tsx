import ContactForm from '../ContactForm';
import { Check, Kicker } from '../ui';
import { Site, Title, meta } from './shared';
import { t } from '@/lib/content';
import { pageAlt, type Locale } from '@/lib/i18n';

export const contactMeta = (l: Locale) => meta(l, t(l).pages.contact.seo, pageAlt('contact'));

/** Call request: what you get from the first conversation, and the form. */
export default function ContactPage({ locale }: { locale: Locale }) {
  const c = t(locale);
  const p = c.pages.contact;
  return (
    <Site locale={locale} alt={pageAlt('contact')}>
      <section className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="wrap contact-grid">
          <div className="stack" style={{ gap: 28 }}>
            <Kicker>{p.kicker}</Kicker>
            <Title as="h1" className="h1" a={p.titleA} b={p.titleB} />
            <p className="lead">{p.lead}</p>
            <ul className="ticks">{p.aside.map((x) => <li key={x}><Check /><span>{x}</span></li>)}</ul>
            <p className="micro">{p.mail} <a href={`mailto:${c.brand.email}`}>{c.brand.email}</a></p>
          </div>
          <ContactForm locale={locale} />
        </div>
      </section>
    </Site>
  );
}

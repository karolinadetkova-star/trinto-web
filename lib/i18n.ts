// Languages and addresses. English lives at the root, Spanish under /es/, each with its own slugs.
import { catalog, type ServiceKey } from './catalog';

export type Locale = 'en' | 'es';
export const locales: Locale[] = ['en', 'es'];
export const other = (l: Locale): Locale => (l === 'en' ? 'es' : 'en');

export const pages = {
  home: { en: '', es: '' },
  tokenization: { en: 'tokenization', es: 'tokenizacion' },
  infrastructure: { en: 'infrastructure', es: 'infraestructura' },
  method: { en: 'how-we-work', es: 'como-trabajamos' },
  assess: { en: 'check-your-asset', es: 'evalua-tu-activo' },
  contact: { en: 'contact', es: 'contacto' },
  legal: { en: 'legal-notice', es: 'aviso-legal' },
  privacy: { en: 'privacy', es: 'privacidad' },
} as const;
export type PageKey = keyof typeof pages;
export type Line = 'tokenization' | 'infrastructure';

const prefix = (l: Locale) => (l === 'en' ? '/' : '/es/');

/** `/how-we-work/`, `/es/como-trabajamos/`; the home page is `/` or `/es/`. */
export const pageUrl = (l: Locale, key: PageKey) => (pages[key][l] ? `${prefix(l)}${pages[key][l]}/` : prefix(l));
export const serviceUrl = (l: Locale, key: ServiceKey) => `${prefix(l)}${pages[catalog[key].line][l]}/${catalog[key].slug[l]}/`;
/** A section of the home page, e.g. `/#faq` or `/es/#faq`. */
export const sectionUrl = (l: Locale, id: string) => `${prefix(l)}#${id}`;
/** The contact page with the "what you need" field preset. */
export const contactUrl = (l: Locale, need?: 'tokenization' | 'infrastructure') => pageUrl(l, 'contact') + (need ? `?need=${need}` : '');

/** The same page in both languages, for the language switch and hreflang links. */
export type Alt = Record<Locale, string>;
export const pageAlt = (key: PageKey): Alt => ({ en: pageUrl('en', key), es: pageUrl('es', key) });
export const serviceAlt = (key: ServiceKey): Alt => ({ en: serviceUrl('en', key), es: serviceUrl('es', key) });

import { en, type Content } from './en';
import { es } from './es';
import type { Locale } from '../i18n';

export type { Content };
export const content: Record<Locale, Content> = { en, es };
/** All copy for one language. */
export const t = (l: Locale): Content => content[l];

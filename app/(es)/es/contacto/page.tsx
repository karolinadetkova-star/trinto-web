import ContactPage, { contactMeta } from '@/components/pages/Contact';

export const metadata = contactMeta('es');

export default function Page() {
  return <ContactPage locale="es" />;
}

import ContactPage, { contactMeta } from '@/components/pages/Contact';

export const metadata = contactMeta('en');

export default function Page() {
  return <ContactPage locale="en" />;
}

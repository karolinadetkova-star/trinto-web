import LegalPage, { legalMeta } from '@/components/pages/Legal';

export const metadata = legalMeta('en', 'legal');

export default function Page() {
  return <LegalPage locale="en" kind="legal" />;
}

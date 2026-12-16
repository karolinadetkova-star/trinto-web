import LegalPage, { legalMeta } from '@/components/pages/Legal';

export const metadata = legalMeta('es', 'legal');

export default function Page() {
  return <LegalPage locale="es" kind="legal" />;
}

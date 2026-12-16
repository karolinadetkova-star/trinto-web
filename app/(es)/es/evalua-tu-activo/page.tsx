import AssessPage, { assessMeta } from '@/components/pages/AssessPage';

export const metadata = assessMeta('es');

export default function Page() {
  return <AssessPage locale="es" />;
}

import PillarPage, { pillarMeta } from '@/components/pages/Pillar';

export const metadata = pillarMeta('es', 'infrastructure');

export default function Page() {
  return <PillarPage locale="es" line="infrastructure" />;
}

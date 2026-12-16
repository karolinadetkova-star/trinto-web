import PillarPage, { pillarMeta } from '@/components/pages/Pillar';

export const metadata = pillarMeta('en', 'infrastructure');

export default function Page() {
  return <PillarPage locale="en" line="infrastructure" />;
}

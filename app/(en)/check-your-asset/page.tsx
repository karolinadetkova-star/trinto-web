import AssessPage, { assessMeta } from '@/components/pages/AssessPage';

export const metadata = assessMeta('en');

export default function Page() {
  return <AssessPage locale="en" />;
}

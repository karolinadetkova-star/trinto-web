import HomePage, { homeMeta } from '@/components/pages/Home';

export const metadata = homeMeta('en');

export default function Page() {
  return <HomePage locale="en" />;
}

import HomePage, { homeMeta } from '@/components/pages/Home';

export const metadata = homeMeta('es');

export default function Page() {
  return <HomePage locale="es" />;
}

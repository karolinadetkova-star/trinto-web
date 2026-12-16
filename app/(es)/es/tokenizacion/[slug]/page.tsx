import ServicePage, { serviceMeta, serviceParams } from '@/components/pages/Service';

type Props = { params: Promise<{ slug: string }> };

// Static export: every service page is built ahead of time, and no other slug exists.
export const dynamicParams = false;
export const generateStaticParams = () => serviceParams('es', 'tokenization');

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return serviceMeta('es', 'tokenization', slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ServicePage locale="es" line="tokenization" slug={slug} />;
}

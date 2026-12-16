import ServicePage, { serviceMeta, serviceParams } from '@/components/pages/Service';

type Props = { params: Promise<{ slug: string }> };

// Static export: every service page is built ahead of time, and no other slug exists.
export const dynamicParams = false;
export const generateStaticParams = () => serviceParams('en', 'infrastructure');

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return serviceMeta('en', 'infrastructure', slug);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ServicePage locale="en" line="infrastructure" slug={slug} />;
}

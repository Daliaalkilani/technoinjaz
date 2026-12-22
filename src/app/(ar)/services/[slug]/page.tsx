import type { Metadata } from 'next';
import { serviceParams, serviceMetadata, ServiceRoute } from '@/routes/services';

export const dynamic = 'force-static';
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = serviceParams;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return serviceMetadata('ar', (await params).slug);
}

export default async function ServicePage({ params }: Props) {
  return <ServiceRoute lang="ar" slug={(await params).slug} />;
}

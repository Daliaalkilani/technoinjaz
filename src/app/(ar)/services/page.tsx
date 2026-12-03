import type { Metadata } from 'next';
import { servicesMetadata, ServicesRoute } from '@/routes/services';

export const dynamic = 'force-static';

export const metadata: Metadata = servicesMetadata('ar');

export default function ServicesPage() {
  return <ServicesRoute lang="ar" />;
}

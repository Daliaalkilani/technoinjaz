import type { Metadata } from 'next';
import { servicesMetadata, ServicesRoute } from '@/routes/services';

export const dynamic = 'force-static';

export const metadata: Metadata = servicesMetadata('en');

export default function ServicesPage() {
  return <ServicesRoute lang="en" />;
}

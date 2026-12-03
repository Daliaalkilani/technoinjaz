import type { Metadata } from 'next';
import ContactPage from '@/features/contact/ContactPage';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { webPage } from '@/seo/schemas';
import type { Lang } from '@/i18n/locale';

export const contactMetadata = (lang: Lang): Metadata =>
  pageMetadata({
    lang,
    title: lang === 'en' ? 'Request a Quote: Website, App or Accounting Software' : 'اطلب عرض سعر لموقعك أو تطبيقك أو برنامج المحاسبة',
    description:
      lang === 'en'
        ? 'Talk to Techno Enjaz engineers about your website, mobile app, accounting/ERP system or custom software. Companies in Saudi Arabia and the Gulf: free discovery call, reply within one business day.'
        : 'تواصل مع مهندسي تكنو إنجاز بخصوص موقعك أو تطبيق الجوال أو برنامج المحاسبة أو نظامك الخاص. للشركات في السعودية والخليج: جلسة تحليل مجانية ورد خلال يوم عمل واحد.',
    path: '/contact'
  });

export function ContactRoute({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd data={[webPage({ lang, path: '/contact', name: lang === 'en' ? 'Contact Us' : 'اتصل بنا', type: 'ContactPage' })]} />
      <ContactPage />
    </>
  );
}

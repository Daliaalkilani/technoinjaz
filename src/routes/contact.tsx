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
        ? 'Request a website, app or accounting software quote in Saudi Arabia and the Gulf. Get a free discovery call and a reply within one business day.'
        : 'تواصل مع مهندسي تكنو إنجاز بخصوص موقعك أو تطبيقك أو برنامج المحاسبة أو نظامك الخاص. للشركات في السعودية والخليج: جلسة تحليل مجانية ورد خلال يوم عمل.',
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

import type { Metadata } from 'next';
import ContactPage from '@/features/contact/ContactPage';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { webPage } from '@/seo/schemas';
import type { Lang } from '@/i18n/locale';

export const contactMetadata = (lang: Lang): Metadata =>
  pageMetadata({
    lang,
    title: lang === 'en' ? 'Start Your Project: Website, App or Accounting Software' : 'ابدأ مشروعك: موقع أو تطبيق أو برنامج محاسبة',
    description:
      lang === 'en'
        ? 'Tell us about your website, app or accounting software project in Saudi Arabia and the Gulf. Get a free discovery call and a reply within one business day.'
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

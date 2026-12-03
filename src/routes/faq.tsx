import type { Metadata } from 'next';
import FaqSection from '@/features/faq/FaqSection';
import { faqData } from '@/data/faqData';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { webPage, faqPageSchema } from '@/seo/schemas';
import type { Lang } from '@/i18n/locale';

export const faqMetadata = (lang: Lang): Metadata =>
  pageMetadata({
    lang,
    title: lang === 'en' ? 'FAQ: Pricing, Timelines & How We Work' : 'الأسئلة الشائعة: التكلفة والمدة وطريقة العمل',
    description:
      lang === 'en'
        ? 'Answers about Techno Enjaz services for companies in Saudi Arabia and the Gulf: website, app and accounting software pricing, timelines, staff training and support after delivery.'
        : 'إجابات عن خدمات تكنو إنجاز للشركات في السعودية والخليج: تكلفة ومدة تصميم المواقع والتطبيقات وبرامج المحاسبة، تدريب الموظفين، والدعم بعد التسليم.',
    path: '/faq'
  });

export function FaqRoute({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd
        data={[
          // One FAQPage node: the page entity carries the questions. Two FAQPage nodes
          // (an empty page-level one + the list) is a "Duplicate field FAQPage" error.
          {
            ...webPage({ lang, path: '/faq', name: lang === 'en' ? 'Frequently Asked Questions' : 'الأسئلة الشائعة', type: 'FAQPage' }),
            mainEntity: faqPageSchema(faqData, lang).mainEntity
          }
        ]}
      />
      <FaqSection />
    </>
  );
}

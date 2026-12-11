import type { Metadata } from 'next';
import PrivacyPolicyPage from '@/features/legal/PrivacyPolicyPage';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { webPage } from '@/seo/schemas';
import type { Lang } from '@/i18n/locale';

const TEXT = {
  ar: {
    title: 'سياسة الخصوصية',
    description:
      'سياسة الخصوصية في تكنو إنجاز: البيانات التي نجمعها عبر نموذج التواصل والنشرة البريدية، وكيف نحفظها بأمان، واستخدام التخزين المحلي — دون تتبع أو بيع للبيانات.'
  },
  en: {
    title: 'Privacy Policy',
    description:
      'Techno Enjaz privacy policy: data collected via the contact form and newsletter, how we store it securely and local storage use — no data selling.'
  }
} as const;

export const privacyMetadata = (lang: Lang): Metadata => pageMetadata({ lang, ...TEXT[lang], path: '/privacy-policy' });

export function PrivacyRoute({ lang }: { lang: Lang }) {
  return (
    <>
      <JsonLd data={[webPage({ lang, path: '/privacy-policy', name: TEXT[lang].title, description: TEXT[lang].description })]} />
      <PrivacyPolicyPage />
    </>
  );
}

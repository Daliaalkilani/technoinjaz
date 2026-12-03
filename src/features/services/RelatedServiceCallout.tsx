// "Need something like this for your company?" box on article and project pages.
// Server-rendered: one contextual link per page to the matching service page.

import NextLink from 'next/link';
import { localePath, type Lang } from '@/i18n/locale';
import type { ServiceItem } from '@/data/servicesData';
import './RelatedServiceCallout.css';

const COPY = {
  ar: { kicker: 'تحتاج حلاً مشابهاً لشركتك؟', more: 'تفاصيل خدمة', quote: 'اطلب عرض سعر' },
  en: { kicker: 'Need something like this for your company?', more: 'About our', quote: 'Request a quote' }
} as const;

export function RelatedServiceCallout({ lang, service }: { lang: Lang; service: ServiceItem }) {
  const t = COPY[lang];
  return (
    <aside className="rsc" dir={lang === 'ar' ? 'rtl' : 'ltr'} aria-label={t.kicker}>
      <p className="rsc-kicker">{t.kicker}</p>
      <p className="rsc-text">{service.summary[lang]}</p>
      <div className="rsc-actions">
        <NextLink href={localePath(lang, `/services/${service.slug}`)} className="rsc-btn rsc-btn-primary">
          {t.more} {service.name[lang]}
        </NextLink>
        <NextLink href={localePath(lang, '/contact')} className="rsc-btn">
          {t.quote}
        </NextLink>
      </div>
    </aside>
  );
}

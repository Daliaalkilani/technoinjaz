// Home page "Our services" block. Server-rendered so the six service links and the
// keyword copy ("شركة برمجة", "تصميم مواقع", "برنامج محاسبة"…) are in the prerendered
// HTML of the most-linked page of the site, which passes authority to /services/*.

import NextLink from 'next/link';
import { Globe, Calculator, Smartphone, Code, BrainCircuit, Cpu } from 'lucide-react';
import { localePath, type Lang } from '@/i18n/locale';
import { SERVICES, SERVED_COUNTRIES, type ServiceIcon } from '@/data/servicesData';
import '@/features/services/Services.css';

const ICONS: Record<ServiceIcon, typeof Globe> = {
  web: Globe,
  accounting: Calculator,
  mobile: Smartphone,
  custom: Code,
  ai: BrainCircuit,
  iot: Cpu
};

const COPY = {
  ar: {
    title: 'خدماتنا للشركات في السعودية والخليج',
    lead:
      'تكنو إنجاز شركة برمجة ومكتب هندسي: نصمم المواقع الإلكترونية والمتاجر، ونبرمج برامج المحاسبة وأنظمة ERP وتطبيقات الجوال، ونطوّر برنامجاً خاصاً بشركتك وندرّب موظفيك عليه، ونبني حلول الذكاء الاصطناعي وإنترنت الأشياء. نعمل عن بُعد مع الشركات في',
    all: 'كل الخدمات',
    more: 'تفاصيل الخدمة'
  },
  en: {
    title: 'Our services for companies in Saudi Arabia and the Gulf',
    lead:
      'Techno Enjaz is a software company and engineering office: we design websites and online stores, build accounting/ERP software and mobile apps, develop custom software for your company and train your staff on it, and deliver AI and IoT solutions. We work remotely with companies in',
    all: 'All services',
    more: 'Service details'
  }
} as const;

export function HomeServicesSection({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  const gulf = SERVED_COUNTRIES.filter((c) => !['JO', 'SY'].includes(c.code))
    .map((c) => c[lang])
    .join(lang === 'en' ? ', ' : '، ');
  return (
    <section className="svc-page svc-home" dir={lang === 'ar' ? 'rtl' : 'ltr'} aria-labelledby="home-services-title">
      <h2 id="home-services-title" className="svc-h2">{t.title}</h2>
      <p className="svc-lead">
        {t.lead} {gulf}.
      </p>
      <ul className="svc-grid svc-grid-3">
        {SERVICES.map((svc) => {
          const Icon = ICONS[svc.icon];
          return (
            <li key={svc.slug} className="svc-card svc-card-link">
              <Icon className="svc-card-icon" size={28} aria-hidden="true" />
              <h3 className="svc-card-title">
                <NextLink href={localePath(lang, `/services/${svc.slug}`)}>{svc.name[lang]}</NextLink>
              </h3>
              <p>{svc.summary[lang]}</p>
              <span className="svc-card-more" aria-hidden="true">{t.more}</span>
            </li>
          );
        })}
      </ul>
      <p className="svc-home-all">
        <NextLink href={localePath(lang, '/services')} className="svc-btn svc-btn-ghost">
          {t.all}
        </NextLink>
      </p>
    </section>
  );
}

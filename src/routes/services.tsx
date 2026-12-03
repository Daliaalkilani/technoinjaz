import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ServicesHubView, ServiceDetailView } from '@/features/services/ServicesViews';
import { SERVICES, SERVICES_HUB_FAQS, getServiceBySlug } from '@/data/servicesData';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { webPage, breadcrumb, itemList, serviceSchema, serviceId } from '@/seo/schemas';
import type { Lang } from '@/i18n/locale';

const HUB = {
  ar: {
    title: 'خدمات البرمجة وتصميم المواقع وأنظمة المحاسبة في السعودية والخليج',
    name: 'الخدمات',
    description:
      'تكنو إنجاز شركة برمجة تخدم السعودية والخليج عن بُعد: تصميم مواقع إلكترونية، برامج محاسبة وأنظمة ERP، برمجة تطبيقات الجوال، برمجيات مخصصة مع تدريب الموظفين، ذكاء اصطناعي وإنترنت أشياء.'
  },
  en: {
    title: 'Software, Website & Accounting System Development in Saudi Arabia and the Gulf',
    name: 'Services',
    description:
      'Techno Enjaz is a software company serving Saudi Arabia and the Gulf remotely: website design, accounting software and ERP, mobile apps, custom software with staff training, AI and IoT.'
  }
} as const;

const faqEntities = (items: typeof SERVICES_HUB_FAQS, lang: Lang) =>
  items.map((f) => ({ '@type': 'Question', name: f.q[lang], acceptedAnswer: { '@type': 'Answer', text: f.a[lang] } }));

export const serviceParams = () => SERVICES.map((s) => ({ slug: s.slug }));

export const servicesMetadata = (lang: Lang): Metadata =>
  pageMetadata({ lang, title: HUB[lang].title, description: HUB[lang].description, path: '/services' });

export function ServicesRoute({ lang }: { lang: Lang }) {
  const home = lang === 'en' ? 'Home' : 'الرئيسية';
  return (
    <>
      <JsonLd
        data={[
          webPage({ lang, path: '/services', name: HUB[lang].name, description: HUB[lang].description, type: 'CollectionPage' }),
          breadcrumb([{ name: home, path: '/' }, { name: HUB[lang].name, path: '/services' }], lang),
          itemList(SERVICES.map((s) => ({ name: s.name[lang], path: `/services/${s.slug}` })), lang),
          ...SERVICES.map((s) => serviceSchema(s, lang)),
          { '@type': 'FAQPage', inLanguage: lang, mainEntity: faqEntities(SERVICES_HUB_FAQS, lang) }
        ]}
      />
      <ServicesHubView lang={lang} />
    </>
  );
}

export function serviceMetadata(lang: Lang, slug: string): Metadata {
  const svc = getServiceBySlug(slug);
  if (!svc) return { title: lang === 'en' ? 'Service not found' : 'الخدمة غير موجودة' };
  return {
    ...pageMetadata({ lang, title: svc.metaTitle[lang], description: svc.metaDescription[lang], path: `/services/${svc.slug}` }),
    keywords: svc.keywords[lang]
  };
}

export function ServiceRoute({ lang, slug }: { lang: Lang; slug: string }) {
  const svc = getServiceBySlug(slug);
  if (!svc) notFound();
  const path = `/services/${svc.slug}`;
  const home = lang === 'en' ? 'Home' : 'الرئيسية';
  return (
    <>
      <JsonLd
        data={[
          {
            ...webPage({ lang, path, name: svc.metaTitle[lang], description: svc.metaDescription[lang], mainEntityId: serviceId(svc) })
          },
          serviceSchema(svc, lang),
          breadcrumb(
            [
              { name: home, path: '/' },
              { name: HUB[lang].name, path: '/services' },
              { name: svc.name[lang], path }
            ],
            lang
          ),
          { '@type': 'FAQPage', inLanguage: lang, mainEntity: faqEntities(svc.faqs, lang) }
        ]}
      />
      <ServiceDetailView lang={lang} service={svc} />
    </>
  );
}

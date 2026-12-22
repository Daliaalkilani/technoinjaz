// Service pages: server-rendered (no client JS needed), so the full copy, FAQ
// answers and internal links are in the prerendered HTML for crawlers.

import NextLink from 'next/link';
import { Globe, Calculator, Smartphone, Code, BrainCircuit, Cpu, MessageCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import { ORG } from '@/config/site';
import { localePath, type Lang } from '@/i18n/locale';
import { getProjectMeta } from '@/lib/content/projects';
import { getAllArticles } from '@/lib/content/articles';
import { articlesForService } from './relatedService';
import { projectReelsData } from '@/data/projectReelsData';
import {
  SERVICES,
  SERVICE_PROCESS,
  WHY_US,
  SERVICES_HUB_FAQS,
  SERVED_COUNTRIES,
  type ServiceItem,
  type ServiceIcon,
  type ServiceFaq
} from '@/data/servicesData';
import './Services.css';

const ICONS: Record<ServiceIcon, typeof Globe> = {
  web: Globe,
  accounting: Calculator,
  mobile: Smartphone,
  custom: Code,
  ai: BrainCircuit,
  iot: Cpu
};

const L = (lang: Lang, href: string) => localePath(lang, href);

const COPY = {
  ar: {
    badge: 'خدماتنا',
    hubTitle: 'شركة برمجة وتطوير أنظمة للشركات في السعودية والخليج',
    hubLead:
      'تكنو إنجاز فريق من المهندسين والمطورين يصمم المواقع ويبرمج أنظمة المحاسبة وتطبيقات الجوال والبرمجيات المخصصة وحلول الذكاء الاصطناعي، ويعمل عن بُعد مع الشركات في السعودية والإمارات والكويت وقطر والبحرين وعُمان.',
    servedIn: 'نخدم عن بُعد:',
    more: 'تفاصيل الخدمة',
    why: 'لماذا تكنو إنجاز؟',
    process: 'كيف نعمل معك',
    faq: 'أسئلة شائعة',
    offers: 'ماذا نقدم لك',
    audiences: 'لمن هذه الخدمة؟',
    work: 'من أعمالنا',
    live: 'منصة حية',
    guides: 'أدلة تساعدك على القرار',
    allArticles: 'كل المقالات',
    other: 'خدمات أخرى',
    ctaTitle: 'جاهز لبدء مشروعك؟',
    ctaText: 'احجز جلسة تحليل مجانية، وسنرسل لك عرضاً فنياً ومالياً واضحاً خلال أيام.',
    ctaContact: 'اطلب عرض سعر',
    ctaWhatsapp: 'تواصل عبر واتساب',
    home: 'الرئيسية',
    services: 'الخدمات',
    allProjects: 'كل المشاريع'
  },
  en: {
    badge: 'Our services',
    hubTitle: 'Software Development Company for Businesses in Saudi Arabia and the Gulf',
    hubLead:
      'Techno Enjaz is a team of engineers and developers building websites, accounting systems, mobile apps, custom software and AI solutions, working remotely with companies in Saudi Arabia, the UAE, Kuwait, Qatar, Bahrain and Oman.',
    servedIn: 'Serving remotely:',
    more: 'Service details',
    why: 'Why Techno Enjaz?',
    process: 'How we work with you',
    faq: 'Frequently asked questions',
    offers: 'What we deliver',
    audiences: 'Who is this for?',
    work: 'Our work',
    live: 'Live platform',
    guides: 'Guides to help you decide',
    allArticles: 'All articles',
    other: 'Other services',
    ctaTitle: 'Ready to start your project?',
    ctaText: 'Book a free discovery call and we will send you a clear technical and price proposal within days.',
    ctaContact: 'Request a quote',
    ctaWhatsapp: 'Chat on WhatsApp',
    home: 'Home',
    services: 'Services',
    allProjects: 'All projects'
  }
} as const;

function Breadcrumbs({ lang, items }: { lang: Lang; items: { name: string; href?: string }[] }) {
  return (
    <nav className="svc-breadcrumbs" aria-label={lang === 'en' ? 'Breadcrumb' : 'مسار التنقل'}>
      <ol>
        {items.map((it, i) => (
          <li key={i}>
            {it.href ? <NextLink href={L(lang, it.href)}>{it.name}</NextLink> : <span aria-current="page">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Faq({ lang, items, title }: { lang: Lang; items: ServiceFaq[]; title: string }) {
  return (
    <section className="svc-section" aria-labelledby="svc-faq">
      <h2 id="svc-faq" className="svc-h2">{title}</h2>
      <div className="svc-faq">
        {items.map((f, i) => (
          <details key={i} className="svc-faq-item" open={i === 0}>
            <summary>
              <h3>{f.q[lang]}</h3>
            </summary>
            <p>{f.a[lang]}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Cta({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <section className="svc-cta" aria-labelledby="svc-cta-title">
      <h2 id="svc-cta-title">{t.ctaTitle}</h2>
      <p>{t.ctaText}</p>
      <div className="svc-cta-actions">
        <NextLink href={L(lang, '/contact')} className="svc-btn svc-btn-primary">{t.ctaContact}</NextLink>
        <a href={ORG.whatsapp} className="svc-btn svc-btn-ghost" target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} aria-hidden="true" /> {t.ctaWhatsapp}
        </a>
      </div>
    </section>
  );
}

function Process({ lang }: { lang: Lang }) {
  return (
    <section className="svc-section" aria-labelledby="svc-process">
      <h2 id="svc-process" className="svc-h2">{COPY[lang].process}</h2>
      <ol className="svc-steps">
        {SERVICE_PROCESS.map((s, i) => (
          <li key={i} className="svc-step">
            <span className="svc-step-num" aria-hidden="true">{i + 1}</span>
            <h3>{s.title[lang]}</h3>
            <p>{s.text[lang]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function WhyUs({ lang }: { lang: Lang }) {
  return (
    <section className="svc-section" aria-labelledby="svc-why">
      <h2 id="svc-why" className="svc-h2">{COPY[lang].why}</h2>
      <ul className="svc-grid svc-grid-4">
        {WHY_US.map((w, i) => (
          <li key={i} className="svc-card">
            <h3>{w.title[lang]}</h3>
            <p>{w.text[lang]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ServicesHubView({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <div className="svc-page" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Breadcrumbs lang={lang} items={[{ name: t.home, href: '/' }, { name: t.services }]} />
      <header className="svc-hero">
        <span className="svc-badge">{t.badge}</span>
        <h1 className="svc-title">{t.hubTitle}</h1>
        <p className="svc-lead">{t.hubLead}</p>
        <p className="svc-served">
          {t.servedIn} {SERVED_COUNTRIES.map((c) => c[lang]).join(lang === 'en' ? ', ' : '، ')}
        </p>
      </header>

      <section className="svc-section" aria-label={t.services}>
        <ul className="svc-grid svc-grid-3">
          {SERVICES.map((svc) => {
            const Icon = ICONS[svc.icon];
            return (
              <li key={svc.slug} className="svc-card svc-card-link">
                <Icon className="svc-card-icon" size={28} aria-hidden="true" />
                <h2 className="svc-card-title">
                  <NextLink href={L(lang, `/services/${svc.slug}`)}>{svc.name[lang]}</NextLink>
                </h2>
                <p>{svc.summary[lang]}</p>
                <span className="svc-card-more" aria-hidden="true">{t.more}</span>
              </li>
            );
          })}
        </ul>
      </section>

      <WhyUs lang={lang} />
      <Process lang={lang} />
      <Faq lang={lang} items={SERVICES_HUB_FAQS} title={t.faq} />
      <Cta lang={lang} />
    </div>
  );
}

export function ServiceDetailView({ lang, service }: { lang: Lang; service: ServiceItem }) {
  const t = COPY[lang];
  const Icon = ICONS[service.icon];
  const projects = service.relatedProjects.map((slug) => getProjectMeta(slug)).filter((p): p is NonNullable<typeof p> => !!p);
  const platforms = service.livePlatforms
    .map((u) => projectReelsData.find((r) => r.liveUrl === u))
    .filter((r): r is NonNullable<typeof r> => !!r);
  const guides = articlesForService(service.slug, getAllArticles());
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="svc-page" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <Breadcrumbs
        lang={lang}
        items={[{ name: t.home, href: '/' }, { name: t.services, href: '/services' }, { name: service.name[lang] }]}
      />
      <header className="svc-hero">
        <span className="svc-badge">
          <Icon size={16} aria-hidden="true" /> {service.name[lang]}
        </span>
        <h1 className="svc-title">{service.h1[lang]}</h1>
        <p className="svc-lead">{service.lead[lang]}</p>
        <div className="svc-cta-actions">
          <NextLink href={L(lang, '/contact')} className="svc-btn svc-btn-primary">{t.ctaContact}</NextLink>
          <a href={ORG.whatsapp} className="svc-btn svc-btn-ghost" target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" /> {t.ctaWhatsapp}
          </a>
        </div>
      </header>

      <section className="svc-section" aria-labelledby="svc-offers">
        <h2 id="svc-offers" className="svc-h2">{t.offers}</h2>
        <ul className="svc-grid svc-grid-3">
          {service.offers.map((o, i) => (
            <li key={i} className="svc-card">
              <h3>{o.title[lang]}</h3>
              <p>{o.text[lang]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="svc-section" aria-labelledby="svc-aud">
        <h2 id="svc-aud" className="svc-h2">{t.audiences}</h2>
        <ul className="svc-checklist">
          {service.audiences.map((a, i) => (
            <li key={i}>
              <CheckCircle2 size={20} aria-hidden="true" /> {a[lang]}
            </li>
          ))}
        </ul>
      </section>

      {(projects.length > 0 || platforms.length > 0) && (
        <section className="svc-section" aria-labelledby="svc-work">
          <h2 id="svc-work" className="svc-h2">{t.work}</h2>
          <ul className="svc-grid svc-grid-3">
            {platforms.map((p) => (
              <li key={p.liveUrl} className="svc-card svc-card-link">
                <span className="svc-tag">{t.live}</span>
                <h3 className="svc-card-title">
                  <a href={p.liveUrl} target="_blank" rel="noopener">
                    {lang === 'en' ? p.titleEn : p.title} <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </h3>
                <p>{lang === 'en' ? p.descriptionEn : p.description}</p>
              </li>
            ))}
            {projects.map((p) => (
              <li key={p.slug} className="svc-card svc-card-link">
                <span className="svc-tag">{lang === 'en' ? p.categoryNameEn : p.categoryNameAr}</span>
                <h3 className="svc-card-title">
                  <NextLink href={L(lang, `/projects/${p.slug}`)}>{lang === 'en' ? p.titleEn || p.title : p.title}</NextLink>
                </h3>
                <p>{lang === 'en' ? p.excerptEn || p.excerpt : p.excerpt}</p>
              </li>
            ))}
          </ul>
          <p className="svc-more-link">
            <NextLink href={L(lang, '/projects')}>{t.allProjects}</NextLink>
          </p>
        </section>
      )}

      <Process lang={lang} />
      <WhyUs lang={lang} />
      <Faq lang={lang} items={service.faqs} title={t.faq} />

      {guides.length > 0 && (
        <section className="svc-section" aria-labelledby="svc-guides">
          <h2 id="svc-guides" className="svc-h2">{t.guides}</h2>
          <ul className="svc-grid svc-grid-3">
            {guides.map((a) => (
              <li key={a.slug} className="svc-card svc-card-link">
                <span className="svc-tag">{lang === 'en' ? a.categoryEn : a.category}</span>
                <h3 className="svc-card-title">
                  <NextLink href={L(lang, `/articles/${a.slug}`)}>{lang === 'en' ? a.titleEn : a.title}</NextLink>
                </h3>
                <p>{lang === 'en' ? a.excerptEn : a.excerpt}</p>
              </li>
            ))}
          </ul>
          <p className="svc-more-link">
            <NextLink href={L(lang, '/articles')}>{t.allArticles}</NextLink>
          </p>
        </section>
      )}

      <section className="svc-section" aria-labelledby="svc-other">
        <h2 id="svc-other" className="svc-h2">{t.other}</h2>
        <ul className="svc-pills">
          {others.map((s) => (
            <li key={s.slug}>
              <NextLink href={L(lang, `/services/${s.slug}`)}>{s.name[lang]}</NextLink>
            </li>
          ))}
        </ul>
      </section>

      <Cta lang={lang} />
    </div>
  );
}

// Service pages: server-rendered (no client JS needed), so the full copy, FAQ
// answers and internal links are in the prerendered HTML for crawlers.

import type { ReactNode } from 'react';
import NextLink from 'next/link';
import { MessageCircle } from 'lucide-react';
import { ORG } from '@/config/site';
import { localePath, type Lang } from '@/i18n/locale';
import { getProjectMeta } from '@/lib/content/projects';
import { getAllArticles } from '@/lib/content/articles';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { articlesForService } from './relatedService';
import { projectReelsData } from '@/data/projectReelsData';
import { SERVICES, SERVICE_PROCESS, SERVICES_HUB_FAQS, type ServiceItem, type ServiceFaq } from '@/data/servicesData';
import { SERVICE_SHOWCASE, PLATFORM_LABELS, type ServiceShowcase } from '@/data/serviceShowcase';
import './Services.css';

const L = (lang: Lang, href: string) => localePath(lang, href);

const COPY = {
  ar: {
    hubTitle: 'شركة برمجة وتطوير أنظمة للشركات في السعودية والخليج',
    hubLead:
      'نبني المواقع وأنظمة المحاسبة وتطبيقات الجوال وحلول الذكاء الاصطناعي وإنترنت الأشياء، وندرّب موظفيك على ما نبنيه. فريقنا في حماة، ونعمل عن بُعد مع شركات في السعودية والإمارات والكويت وقطر والبحرين وعُمان والأردن وسوريا.',
    more: 'تفاصيل الخدمة',
    alsoSee: 'شاهد أيضاً:',
    process: 'من أول رسالة إلى التسليم',
    faq: 'أسئلة تصلنا كثيراً',
    offers: 'ماذا نبني',
    audiences: 'لمن هذه الخدمة؟',
    work: 'من أعمالنا',
    live: 'يعمل الآن، افتحه وجرّبه',
    guides: 'اقرأ قبل أن تقرر',
    allArticles: 'كل المقالات',
    other: 'خدمات أخرى',
    ctaTitle: 'اكتب لنا سطرين عن مشروعك',
    ctaText: 'نرتّب جلسة مجانية نفهم فيها ما تحتاجه، ثم نرسل عرضاً مكتوباً بالمراحل والمدة والتكلفة.',
    ctaContact: 'اطلب عرض سعر',
    ctaWhatsapp: 'راسلنا على واتساب',
    home: 'الرئيسية',
    services: 'الخدمات',
    allProjects: 'كل المشاريع'
  },
  en: {
    hubTitle: 'Software Development Company for Businesses in Saudi Arabia and the Gulf',
    hubLead:
      'We build websites, accounting systems, mobile apps, AI and IoT solutions, and train your staff on what we build. Our team is in Hama, Syria, and works remotely with companies in Saudi Arabia, the UAE, Kuwait, Qatar, Bahrain, Oman, Jordan and Syria.',
    more: 'Service details',
    alsoSee: 'See also:',
    process: 'From first message to handover',
    faq: 'Questions we often get',
    offers: 'What we build',
    audiences: 'Who is this for?',
    work: 'Our work',
    live: 'Live now, open it and try it',
    guides: 'Read before you decide',
    allArticles: 'All articles',
    other: 'Other services',
    ctaTitle: 'Tell us about your project in two lines',
    ctaText: 'We set up a free call to understand what you need, then send a written proposal with stages, time and cost.',
    ctaContact: 'Request a quote',
    ctaWhatsapp: 'Message us on WhatsApp',
    home: 'Home',
    services: 'Services',
    allProjects: 'All projects'
  }
} as const;

/** Site paths go through the locale router; live platforms open in a new tab. */
function WorkLink({ lang, href, className, children }: { lang: Lang; href: string; className?: string; children: ReactNode }) {
  return href.startsWith('/') ? (
    <NextLink href={L(lang, href)} className={className}>{children}</NextLink>
  ) : (
    <a href={href} className={className} target="_blank" rel="noopener">{children}</a>
  );
}

function Actions({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <div className="sv-actions">
      <NextLink href={L(lang, '/contact')} className="sv-btn sv-btn-solid">{t.ctaContact}</NextLink>
      <a href={ORG.whatsapp} className="sv-btn sv-btn-line" target="_blank" rel="noopener noreferrer">
        <MessageCircle size={18} aria-hidden="true" /> {t.ctaWhatsapp}
      </a>
    </div>
  );
}

/** Night scene with a real capture on top; the caption links to the work it shows. */
function Scene({ lang, show, priority = false, sizes }: { lang: Lang; show: ServiceShowcase; priority?: boolean; sizes: string }) {
  const { scene, capture } = show;
  const kind = !scene ? 'sv-scene-full' : capture.portrait ? 'sv-scene-portrait' : '';
  return (
    <figure className={`sv-scene ${kind}`}>
      <div className="sv-stage">
        {scene && <ResponsiveImage src={scene} alt="" className="sv-scene-bg" sizes={sizes} priority={priority} />}
        <ResponsiveImage
          src={capture.src}
          alt={capture.alt[lang]}
          className="sv-capture"
          sizes={scene ? '(max-width: 760px) 55vw, 400px' : sizes}
          priority={priority}
        />
      </div>
      <figcaption>
        <WorkLink lang={lang} href={capture.href}>{capture.caption[lang]}</WorkLink>
      </figcaption>
    </figure>
  );
}

function Breadcrumbs({ lang, items }: { lang: Lang; items: { name: string; href?: string }[] }) {
  return (
    <nav className="sv-breadcrumbs" aria-label={lang === 'en' ? 'Breadcrumb' : 'مسار التنقل'}>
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

function Faq({ lang, items }: { lang: Lang; items: ServiceFaq[] }) {
  return (
    <section className="sv-section sv-split" aria-labelledby="svc-faq">
      <h2 id="svc-faq" className="sv-h2">{COPY[lang].faq}</h2>
      <div className="sv-faq">
        {items.map((f, i) => (
          <details key={i} open={i === 0}>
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

function Process({ lang }: { lang: Lang }) {
  return (
    <section className="sv-section sv-split" aria-labelledby="svc-process">
      <h2 id="svc-process" className="sv-h2">{COPY[lang].process}</h2>
      <ol className="sv-steps">
        {SERVICE_PROCESS.map((s, i) => (
          <li key={i}>
            <h3>{s.title[lang]}</h3>
            <p>{s.text[lang]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Closing({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <section className="sv-section sv-closing" aria-labelledby="svc-cta-title">
      <div>
        <h2 id="svc-cta-title" className="sv-h2">{t.ctaTitle}</h2>
        <p>{t.ctaText}</p>
      </div>
      <Actions lang={lang} />
    </section>
  );
}

/** Wide rows and pairs alternate, so the page does not read as a uniform card grid. */
const WIDE = new Set(['website-design', 'custom-software']);

export function ServicesHubView({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  return (
    <div className="sv" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="sv-night">
        <div className="sv-wrap">
          <Breadcrumbs lang={lang} items={[{ name: t.home, href: '/' }, { name: t.services }]} />
          <header className="sv-hero">
            <h1>{t.hubTitle}</h1>
            <div>
              <p className="sv-lead">{t.hubLead}</p>
              <Actions lang={lang} />
            </div>
          </header>

          <ul className="sv-services" aria-label={t.services}>
            {SERVICES.map((svc, i) => {
              const show = SERVICE_SHOWCASE[svc.slug];
              const wide = WIDE.has(svc.slug);
              const href = L(lang, `/services/${svc.slug}`);
              return (
                <li key={svc.slug} className={wide ? 'sv-service sv-wide' : 'sv-service'}>
                  <Scene
                    lang={lang}
                    show={show}
                    priority={i === 0}
                    sizes={wide ? '(max-width: 900px) 100vw, 760px' : '(max-width: 900px) 100vw, 600px'}
                  />
                  <div className="sv-service-text">
                    <h2>
                      <NextLink href={href}>{svc.name[lang]}</NextLink>
                    </h2>
                    <p>{show.pitch[lang]}</p>
                    <p className="sv-also">
                      {t.alsoSee}{' '}
                      {show.work.map((w, k) => (
                        <span key={w.href}>
                          {k > 0 && (lang === 'en' ? ', ' : '، ')}
                          <WorkLink lang={lang} href={w.href}>{w.label[lang]}</WorkLink>
                        </span>
                      ))}
                    </p>
                    <NextLink href={href} className="sv-more" aria-label={`${t.more}: ${svc.name[lang]}`}>
                      {t.more}
                    </NextLink>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="sv-wrap">
        <Process lang={lang} />
        <Faq lang={lang} items={SERVICES_HUB_FAQS} />
        <Closing lang={lang} />
      </div>
    </div>
  );
}

export function ServiceDetailView({ lang, service }: { lang: Lang; service: ServiceItem }) {
  const t = COPY[lang];
  const projects = service.relatedProjects.map((slug) => getProjectMeta(slug)).filter((p): p is NonNullable<typeof p> => !!p);
  const platforms = service.livePlatforms
    .map((u) => projectReelsData.find((r) => r.liveUrl === u))
    .filter((r): r is NonNullable<typeof r> => !!r);
  const guides = articlesForService(service.slug, getAllArticles());
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  const work = [
    ...platforms.map((p) => ({
      href: p.liveUrl,
      // The manifest is keyed by the full-size .jpg, not the reel's fixed 768px AVIF.
      image: p.coverImage.replace('.768.avif', '.jpg'),
      note: t.live as string,
      title: PLATFORM_LABELS[p.liveUrl]?.title[lang] ?? (lang === 'en' ? p.titleEn : p.title),
      text: PLATFORM_LABELS[p.liveUrl]?.text[lang] ?? (lang === 'en' ? p.descriptionEn : p.description)
    })),
    ...projects.map((p) => ({
      href: `/projects/${p.slug}`,
      image: p.image,
      note: lang === 'en' ? p.categoryNameEn : p.categoryNameAr,
      title: lang === 'en' ? p.titleEn || p.title : p.title,
      text: lang === 'en' ? p.excerptEn || p.excerpt : p.excerpt
    }))
  ];

  return (
    <div className="sv" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="sv-night">
        <div className="sv-wrap">
          <Breadcrumbs
            lang={lang}
            items={[{ name: t.home, href: '/' }, { name: t.services, href: '/services' }, { name: service.name[lang] }]}
          />
          <header className="sv-detail-hero">
            <div>
              <h1>{service.h1[lang]}</h1>
              <p className="sv-lead">{service.lead[lang]}</p>
              <Actions lang={lang} />
            </div>
            <Scene lang={lang} show={SERVICE_SHOWCASE[service.slug]} priority sizes="(max-width: 900px) 100vw, 640px" />
          </header>
        </div>
      </div>

      <div className="sv-wrap">
        <section className="sv-section sv-split" aria-labelledby="svc-offers">
          <h2 id="svc-offers" className="sv-h2">{t.offers}</h2>
          <ul className="sv-offers">
            {service.offers.map((o, i) => (
              <li key={i}>
                <h3>{o.title[lang]}</h3>
                <p>{o.text[lang]}</p>
              </li>
            ))}
          </ul>
        </section>

        {work.length > 0 && (
          <section className="sv-section" aria-labelledby="svc-work">
            <div className="sv-head">
              <h2 id="svc-work" className="sv-h2">{t.work}</h2>
              <NextLink href={L(lang, '/projects')} className="sv-textlink">{t.allProjects}</NextLink>
            </div>
            <ul className={work.length % 4 === 0 || work.length % 4 === 3 ? 'sv-work sv-work-4' : 'sv-work'}>
              {work.map((w) => (
                <li key={w.href}>
                  <WorkLink lang={lang} href={w.href}>
                    <ResponsiveImage src={w.image} alt="" sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 400px" />
                    <h3>{w.title}</h3>
                  </WorkLink>
                  <p>{w.text}</p>
                  <span className="sv-note">{w.note}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="sv-section sv-split" aria-labelledby="svc-aud">
          <h2 id="svc-aud" className="sv-h2">{t.audiences}</h2>
          <ul className="sv-audiences">
            {service.audiences.map((a, i) => (
              <li key={i}>{a[lang]}</li>
            ))}
          </ul>
        </section>

        <Process lang={lang} />
        <Faq lang={lang} items={service.faqs} />

        {guides.length > 0 && (
          <section className="sv-section sv-split" aria-labelledby="svc-guides">
            <h2 id="svc-guides" className="sv-h2">{t.guides}</h2>
            <div>
              <ul className="sv-guides">
                {guides.map((a) => (
                  <li key={a.slug}>
                    <h3>
                      <NextLink href={L(lang, `/articles/${a.slug}`)}>{lang === 'en' ? a.titleEn : a.title}</NextLink>
                    </h3>
                    <p>{lang === 'en' ? a.excerptEn : a.excerpt}</p>
                  </li>
                ))}
              </ul>
              <NextLink href={L(lang, '/articles')} className="sv-textlink">{t.allArticles}</NextLink>
            </div>
          </section>
        )}

        <section className="sv-section sv-split" aria-labelledby="svc-other">
          <h2 id="svc-other" className="sv-h2">{t.other}</h2>
          <ul className="sv-others">
            {others.map((s) => (
              <li key={s.slug}>
                <NextLink href={L(lang, `/services/${s.slug}`)}>{s.name[lang]}</NextLink>
              </li>
            ))}
          </ul>
        </section>

        <Closing lang={lang} />
      </div>
    </div>
  );
}

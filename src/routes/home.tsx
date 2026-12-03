import type { Metadata } from 'next';
import HomeHero from '@/features/home/HomeHero';
import AboutTeamSection from '@/features/about/AboutTeamSection';
import { HomeServicesSection } from '@/features/home/HomeServicesSection';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { webPage } from '@/seo/schemas';
import type { Lang } from '@/i18n/locale';

// Route modules: one per page, shared by app/(ar)/… and app/(en)/en/… page files.

export const homeMetadata = (lang: Lang): Metadata =>
  pageMetadata({
    lang,
    title:
      lang === 'en'
        ? 'Techno Enjaz | Software, Website & App Development Company in Saudi Arabia'
        : 'تكنو إنجاز | شركة برمجة وتصميم مواقع وتطبيقات في السعودية والخليج',
    description:
      lang === 'en'
        ? 'Website design, accounting/ERP software, mobile apps, custom software with staff training, and AI solutions for companies in Saudi Arabia and the Gulf. Free discovery call.'
        : 'تكنو إنجاز شركة برمجة تصمم المواقع وتبرمج برامج المحاسبة وERP وتطبيقات الجوال وأنظمة خاصة مع تدريب موظفيك، وحلول ذكاء اصطناعي للشركات في السعودية والخليج. جلسة تحليل مجانية.',
    path: '/',
    absoluteTitle: true
  });

export function HomeRoute({ lang }: { lang: Lang }) {
  return (
    <>
      {/* Hero LCP image: home only (React hoists these <link>s into <head>). In the root
          layout they made every article / project / team page download it as well. */}
      <link rel="preload" as="image" href="/_img/images/home/hero-dark.640.avif" fetchPriority="high" media="(max-width: 768px)" />
      <link rel="preload" as="image" href="/_img/images/home/hero-dark.1280.avif" fetchPriority="high" media="(min-width: 769px)" />
      {/* Rocket loader artwork: the loader only plays on the first visit to the home page,
          so other pages no longer preload it at high priority (it competed with their LCP). */}
      <link rel="preload" as="image" href="/loader/assets/rocket-body.webp" fetchPriority="high" />
      <link rel="preload" as="image" href="/loader/assets/launch-button.webp" />
      <JsonLd data={[webPage({ lang, path: '/', name: lang === 'en' ? 'Techno Enjaz | Home' : 'تكنو إنجاز | الرئيسية' })]} />
      <HomeHero />
      <HomeServicesSection lang={lang} />
      <AboutTeamSection headingLevel="h2" />
    </>
  );
}

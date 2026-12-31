'use client';

import Link from '@/i18n/navigation';
import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import ScrollExpand from '@/components/effects/ScrollExpand';
import ProjectsSection from './ProjectsSection';

const VideosSection = dynamic(() => import('./VideosSection'), {
  ssr: true,
  loading: () => <div style={{ minHeight: '600px' }} />
});

const ArticlesSection = dynamic(() => import('./ArticlesSection'), {
  ssr: true,
  loading: () => <div style={{ minHeight: '600px' }} />
});
const im3Img = '/images/home/hero-dark.png';
const im2Img = '/images/home/hero-light.png';
const technoEnjazLogo = '/images/brand/logo-full.png';
import { useThemeLanguage } from '@/context/ThemeLanguageContext';
import ThemedImage from '@/components/ui/ThemedImage';
import './HomeHero.css';
import ResponsiveImage from '@/components/ui/ResponsiveImage';

interface ResponsiveConfig {
  startWidth: number;
  startHeight: number;
  scrollDistance: number;
  holdDistance: number;
  mediaZoom: number;
}

const getResponsiveConfig = (width: number): ResponsiveConfig => {
  if (width < 640) {
    return {
      startWidth: 84,
      startHeight: 54,
      scrollDistance: 0.55,
      holdDistance: 0.03,
      mediaZoom: 1.25,
    };
  } else if (width < 1024) {
    return {
      startWidth: 80,
      startHeight: 58,
      scrollDistance: 0.75,
      holdDistance: 0.05,
      mediaZoom: 1.30,
    };
  } else {
    return {
      startWidth: 76,
      startHeight: 64,
      scrollDistance: 0.90,
      holdDistance: 0.06,
      mediaZoom: 1.35,
    };
  }
};

export interface HomeHeroProps {
  onOpenContact?: () => void;
  onNavigateToProjects?: () => void;
  onNavigateToVideos?: () => void;
  onNavigateToArticles?: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  onOpenContact,
  onNavigateToProjects,
  onNavigateToVideos,
  onNavigateToArticles
}) => {
  const { lang, t } = useThemeLanguage();
  const [config, setConfig] = useState<ResponsiveConfig>(() => getResponsiveConfig(1200));

  useEffect(() => {
    setConfig(getResponsiveConfig(window.innerWidth));
    const handleResize = () => {
      setConfig(getResponsiveConfig(window.innerWidth));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div id="top" className="prototype-root">
      <ScrollExpand
        media={
          <ThemedImage
            dark={im3Img}
            light={im2Img}
            alt={lang === 'ar' ? "محطة العمل الهندسية" : "Engineering Workstation"}
            className="scroll-expand__media"
            priority={true}
          />
        }
        mediaType="image"
        startWidth={config.startWidth}
        startHeight={config.startHeight}
        startRadius={24}
        endRadius={0}
        mediaZoom={config.mediaZoom}
        scrollDistance={config.scrollDistance}
        holdDistance={config.holdDistance}
        smoothing={0.08}
        overlayScrim={0.55}
        useWindowScroll={true}
        title={
          <div className="initial-content-wrapper" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <h1 className="initial-title">
              {t.hero.kicker}
            </h1>
            <p className="initial-kicker">{t.hero.subtitle}</p>
          </div>
        }
      >
        <div className="expanded-overlay-wrapper" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="expanded-logo-wrapper">
            <ResponsiveImage
              src={technoEnjazLogo}
              alt={t.nav.brand}
              className="expanded-logo"
              sizes="140px"
            />
          </div>
          <h2 className="expanded-hero-title">{t.hero.title}</h2>
          <div className="cta-group">
            <Link
              href="/projects"
              prefetch={true}
              scroll={true}
              onClick={() => {
                if (typeof window !== 'undefined') window.scrollTo(0, 0);
              }}
              className="cta-button cta-primary"
            >
              {t.hero.exploreProjects}
            </Link>
            <Link
              href="/contact"
              prefetch={true}
              className="cta-button cta-secondary"
            >
              {lang === 'ar' ? 'تقديم طلب مشروع' : 'Request a Project'}
            </Link>
          </div>
        </div>
      </ScrollExpand>

      <nav className="home-featured-links" aria-label={lang === 'ar' ? 'دليل ومشروع من أعمالنا' : 'Guide and featured project'}>
        <Link href="/articles/website-cost-saudi" prefetch={false}>
          {lang === 'ar' ? 'كم يكلف تصميم موقع في السعودية؟' : 'How much does a website cost in Saudi Arabia?'}
        </Link>
        <Link href="/projects/smart-attendance-antispoofing" prefetch={false}>
          {lang === 'ar' ? 'مشروع الحضور بالوجه وكشف الانتحال' : 'Face recognition attendance with anti-spoofing'}
        </Link>
      </nav>

      {/* Dedicated Projects section placed immediately after Hero */}
      <ProjectsSection onNavigateToProjects={onNavigateToProjects} />

      {/* Dedicated Videos section using CardSwap */}
      <div className="scroll-deferred-section">
        <VideosSection onNavigateToVideos={onNavigateToVideos} />
      </div>

      {/* Dedicated Articles section using MagicBento */}
      <div className="scroll-deferred-section">
        <ArticlesSection onNavigateToArticles={onNavigateToArticles} />
      </div>
    </div>
  );
};

export default HomeHero;

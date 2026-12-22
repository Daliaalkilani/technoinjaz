// Maps articles and projects to the service page they support, so every article and
// project page links to one money page (/services/<slug>) with descriptive anchor text.
// New articles fall back to keyword matching on their category, tags and title.

import { SERVICES, type ServiceItem } from '@/data/servicesData';
import type { BlogArticle } from '@/data/blogArticlesData';

const ARTICLE_SERVICE: Record<string, string> = {
  'text-to-image-and-video-ai': 'ai-solutions',
  'breast-cancer-prediction-machine-learning': 'ai-solutions',
  'windows-ai-npu-copilot-guide': 'custom-software',
  'website-cost-saudi': 'website-design',
  'choose-web-design-company': 'website-design',
  'zatca-wave-25-guide': 'accounting-software',
  'custom-vs-ready-accounting': 'accounting-software',
  'train-employees-new-system': 'custom-software',
  'mobile-app-cost-saudi': 'mobile-app-development',
  'digital-twin': 'iot-embedded-systems',
  'affective-computing': 'ai-solutions',
  'emotion-aware-recommendation': 'ai-solutions',
  'model-context-protocol-mcp': 'ai-solutions',
  'next-token-prediction': 'ai-solutions',
  '5g-iot': 'iot-embedded-systems',
  'facial-expression-recognition-ai': 'ai-solutions',
  'internet-of-things-iot': 'iot-embedded-systems',
  'embedded-serial-protocols': 'iot-embedded-systems',
  'ai-image-classification': 'ai-solutions',
  '5g-nr-radio-architecture': 'iot-embedded-systems',
  'smart-ai-ride-pooling': 'ai-solutions',
  'ai-agent-benchmark-zeros-vs-opens': 'ai-solutions',
  'ai-robotics-project-ideas': 'ai-solutions',
  'yolo-object-detection-guide': 'ai-solutions',
  'face-recognition-attendance-system': 'ai-solutions',
  'arduino-vs-esp32': 'iot-embedded-systems',
  'arduino-projects-for-beginners': 'iot-embedded-systems'
};

const PROJECT_CATEGORY_SERVICE: Record<string, string> = {
  web: 'website-design',
  mobile: 'mobile-app-development',
  ai: 'ai-solutions',
  vision: 'ai-solutions',
  systems: 'iot-embedded-systems'
};

// Order matters: the most specific intent first.
const KEYWORD_SERVICE: [RegExp, string][] = [
  [/محاسب|فاتور|فوترة|ERP|زاتكا|ZATCA|نقاط البيع|accounting|invoice/i, 'accounting-software'],
  [/تطبيق(?:ات)? (?:ال)?جوال|موبايل|أندرويد|آيفون|Flutter|mobile app|android|ios/i, 'mobile-app-development'],
  [/موقع|مواقع|متجر|ويب|SEO|سيو|website|e-?commerce|web/i, 'website-design'],
  [/تدريب|برنامج خاص|برمجيات مخصصة|أتمتة|custom software|training/i, 'custom-software'],
  [/إنترنت الأشياء|مدمج|أردوينو|PLC|حساس|5G|IoT|embedded|arduino/i, 'iot-embedded-systems'],
  [/ذكاء|رؤية حاسوبية|شات ?بوت|تعلم آلي|AI|chatbot|vision|LLM/i, 'ai-solutions']
];

const bySlug = (slug?: string) => (slug ? SERVICES.find((s) => s.slug === slug) : undefined);

function byKeywords(text: string): ServiceItem | undefined {
  for (const [re, slug] of KEYWORD_SERVICE) if (re.test(text)) return bySlug(slug);
  return undefined;
}

export function serviceForArticle(a: { slug: string; title?: string; category?: string; tags?: string[] }): ServiceItem {
  return (
    bySlug(ARTICLE_SERVICE[a.slug]) ??
    byKeywords([a.category, a.title, ...(a.tags ?? [])].filter(Boolean).join(' ')) ??
    bySlug('custom-software')!
  );
}

/** Reverse of serviceForArticle: the newest articles that support a service page. */
export function articlesForService(slug: string, articles: BlogArticle[], limit = 3): BlogArticle[] {
  return articles
    .filter((a) => serviceForArticle(a).slug === slug)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, limit);
}

export function serviceForProject(p: { slug: string; category?: string }): ServiceItem {
  return (
    SERVICES.find((s) => s.relatedProjects.includes(p.slug)) ??
    bySlug(PROJECT_CATEGORY_SERVICE[p.category ?? '']) ??
    bySlug('custom-software')!
  );
}

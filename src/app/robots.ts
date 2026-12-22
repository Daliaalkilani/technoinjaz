import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/site';

export const dynamic = 'force-static';

// Personal / transactional / error routes carry no searchable content.
const PRIVATE_PATHS = [
  '/account',
  '/login',
  '/register',
  '/reset-password',
  '/admin',
  '/newsletter',
  '/api/',
  '/403',
  '/offline',
  '/access-denied',
  '/connection-error',
  '/server-error',
  '/en/account',
  '/en/login',
  '/en/register',
  '/en/reset-password',
  '/en/admin',
  '/en/newsletter',
  '/en/403',
  '/en/offline',
  '/en/access-denied',
  '/en/connection-error',
  '/en/server-error'
];

// Search and AI answer-engine crawlers named explicitly (GEO): being in ChatGPT search,
// Perplexity, Copilot, Gemini and Claude answers requires their crawlers to read the
// site. They are already allowed by '*'; listing them guards against a broad block
// added later (e.g. a CDN "block AI bots" rule) silently removing the site from answers.
const ANSWER_ENGINE_BOTS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'PerplexityBot',
  'Perplexity-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'DuckAssistBot'
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: ANSWER_ENGINE_BOTS, allow: '/', disallow: PRIVATE_PATHS },
      {
        userAgent: '*',
        allow: '/',
        disallow: PRIVATE_PATHS
      }
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL
  };
}

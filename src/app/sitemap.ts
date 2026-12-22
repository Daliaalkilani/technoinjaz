import type { MetadataRoute } from 'next';
import { getAllProjects } from '@/lib/content/projects';
import { getAllArticles } from '@/lib/content/articles';
import { teamMembers } from '@/data/teamData';
import { absoluteUrl } from '@/config/site';
import { localePath, type Lang } from '@/i18n/locale';
import { languageAlternates } from '@/seo/metadata';
import { memberShareImage } from '@/seo/team';
import { gitLastModified, projectLastModified, latest } from '@/lib/content/lastModified';
import { SERVICES } from '@/data/servicesData';
import { videosList, durationSeconds, searchThumbnail, localVideoPath } from '@/data/videosData';

export const dynamic = 'force-static';

// Next escapes <loc>/<lastmod> itself, but NOT the video:* fields — one raw "&" in a
// video title makes the whole file invalid XML and Google drops every URL in it
// (technoenjaz.com was down to 4 indexed pages out of 166 that way). Escape defensively.
const xmlText = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export default function sitemap(): MetadataRoute.Sitemap {
  // Every page is listed twice — the Arabic URL and its /en twin — each carrying the
  // same ar ↔ en (+ x-default → ar) hreflang alternates. Entries are built for the
  // language-neutral path and duplicated per language at the end.
  const s = (p: string, lastModified?: Date) => ({ url: p, ...(lastModified ? { lastModified } : {}) });
  // Image sitemap entries help image search and AI answer engines attach the cover.
  const img = (src?: string) => (src ? { images: [absoluteUrl(src)] } : {});

  // <lastmod> = last commit touching the page's content (falls back to the article's
  // own dates); listing pages take the newest of their items.
  const projects = getAllProjects().map((p) => ({ p, lastModified: projectLastModified(p.slug) }));
  const articles = getAllArticles().map((a) => {
    const fromData = new Date(a.modifiedAt || a.publishedAt);
    const fromGit = gitLastModified([`src/content/articles/${a.slug}.md`, `src/content/articles-en/${a.slug}.md`]);
    return { a, lastModified: latest([Number.isNaN(fromData.getTime()) ? undefined : fromData, fromGit]) };
  });
  const projectsUpdated = latest(projects.map((x) => x.lastModified));
  const articlesUpdated = latest(articles.map((x) => x.lastModified));
  const teamUpdated = gitLastModified(['src/data/teamData.js']);
  const servicesUpdated = gitLastModified(['src/data/servicesData.ts']);

  const entries = [
    s('/', latest([projectsUpdated, articlesUpdated])),
    s('/services', servicesUpdated),
    ...SERVICES.map((svc) => s(`/services/${svc.slug}`, servicesUpdated)),
    s('/projects', projectsUpdated),
    ...projects.map(({ p, lastModified }) => ({ ...s(`/projects/${p.slug}`, lastModified), ...img(p.image) })),
    s('/articles', articlesUpdated),
    ...articles.map(({ a, lastModified }) => ({ ...s(`/articles/${a.slug}`, lastModified), ...img(a.image) })),
    {
      ...s('/videos', gitLastModified(['src/data/videosData.ts', 'src/data/projectReelsData.ts'])),
      // Video sitemap entries: lets Google index the engineering demo videos themselves.
      videos: videosList.map((v) => ({
        title: xmlText(v.title),
        titleEn: xmlText(v.titleEn),
        thumbnail_loc: absoluteUrl(searchThumbnail(v)),
        description: xmlText(v.description),
        descriptionEn: xmlText(v.descriptionEn || v.description),
        content_loc: absoluteUrl(localVideoPath(v)),
        player_loc: v.youtubeUrl.replace('watch?v=', 'embed/'),
        duration: durationSeconds(v.duration),
        publication_date: `${v.uploadDate}T12:00:00+03:00`,
        family_friendly: 'yes' as const
      }))
    },
    s('/library'),
    s('/faq', gitLastModified(['src/data/faqData.ts'])),
    s('/about', teamUpdated),
    s('/contact'),
    s('/privacy-policy'),
    // Real team member profiles (placeholders like "team-slot-5" are excluded —
    // they're unfilled seats, not searchable content).
    ...(teamMembers.filter((m) => m && !m.isPlaceholder) as NonNullable<(typeof teamMembers)[number]>[])
      .map((m) => ({ ...s(`/team/${m.id}`, teamUpdated), ...img(memberShareImage(m) ?? undefined) }))
  ];

  const forLang = (lang: Lang) =>
    entries.map(({ url: path, ...entry }) => ({
      ...entry,
      url: absoluteUrl(localePath(lang, path)),
      alternates: { languages: languageAlternates(path) },
      ...('videos' in entry && entry.videos
        ? {
            videos: entry.videos.map(({ titleEn, descriptionEn, ...v }) =>
              lang === 'en' ? { ...v, title: titleEn, description: descriptionEn } : v
            )
          }
        : {})
    }));

  return [...forLang('ar'), ...forLang('en')];
}

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllArticles, getArticleMeta, getArticleMarkdown, getArticleMarkdownEn, getRelatedArticles } from '@/lib/content/articles';
import { renderMarkdown } from '@/lib/markdown';
import ArticlesListing from '@/features/articles/ArticlesListing';
import ArticleDetailView from '@/features/articles/ArticleDetailView';
import ArticleBody from '@/features/articles/ArticleBody';
import ContentQA from '@/components/content/ContentQA';
import { ARTICLE_QA } from '@/data/qa/articles';
import { pageMetadata } from '@/seo/metadata';
import { JsonLd } from '@/seo/JsonLd';
import { webPage, itemList, blogPosting, breadcrumb, qaSchema } from '@/seo/schemas';
import { localizeHtmlLinks, type Lang } from '@/i18n/locale';
import { RelatedServiceCallout } from '@/features/services/RelatedServiceCallout';
import { serviceForArticle } from '@/features/services/relatedService';

export const articleParams = () => getAllArticles().map((a) => ({ slug: a.slug }));

export const articlesMetadata = (lang: Lang): Metadata =>
  pageMetadata({
    lang,
    title: lang === 'en' ? 'Business Software & Engineering Articles' : 'مقالات البرمجة والمواقع والمحاسبة للشركات',
    description:
      lang === 'en'
        ? 'Practical guides on website and app costs, accounting software and Saudi e-invoicing, plus in-depth engineering articles on AI and the Internet of Things.'
        : 'أدلة عملية لأصحاب الشركات عن تكلفة المواقع والتطبيقات وبرامج المحاسبة والفوترة الإلكترونية في السعودية، ومقالات هندسية في الذكاء الاصطناعي وإنترنت الأشياء.',
    path: '/articles'
  });

export function ArticlesRoute({ lang }: { lang: Lang }) {
  const en = lang === 'en';
  const articles = getAllArticles();
  const listItems = articles.map((a) => ({
    name: en ? a.titleEn || a.title : a.title,
    path: `/articles/${a.slug}`
  }));

  return (
    <>
      <JsonLd
        data={[
          webPage({ lang, path: '/articles', name: en ? 'Engineering Blog' : 'المدونة الهندسية', type: 'CollectionPage' }),
          itemList(listItems, lang)
        ]}
      />
      <div className="tab-page-container tab-page-articles" style={{ padding: 0, maxWidth: '100%' }}>
        <ArticlesListing articles={articles} />
      </div>
    </>
  );
}

export function articleMetadata(lang: Lang, slug: string): Metadata {
  const article = getArticleMeta(slug);
  if (!article) return { title: lang === 'en' ? 'Article not found' : 'المقال غير موجود' };
  const en = lang === 'en';
  // Articles use their own search title without the brand suffix: these titles run 50–60+ chars and the
  // suffix (" | تكنو إنجاز | Techno Enjaz") only pushed them past the width Google shows before truncating.
  return pageMetadata({
    lang,
    title: en ? article.seoTitleEn || article.titleEn || article.title : article.seoTitle || article.title,
    description: en ? article.metaDescriptionEn || article.excerptEn || article.excerpt : article.metaDescription || article.excerpt,
    path: `/articles/${article.slug}`,
    image: article.image,
    type: 'article',
    absoluteTitle: true,
    publishedTime: `${article.publishedAt}T00:00:00+03:00`,
    modifiedTime: article.modifiedAt ? `${article.modifiedAt}T00:00:00+03:00` : undefined
  });
}

export async function ArticleRoute({ lang, slug }: { lang: Lang; slug: string }) {
  const article = getArticleMeta(slug);
  if (!article) notFound();
  const en = lang === 'en';

  // Only the body of the page language is rendered and shipped (falls back to the
  // Arabic body while an English translation is missing).
  const mdEn = en ? await getArticleMarkdownEn(slug) : null;
  const md = mdEn ?? (await getArticleMarkdown(slug));
  const { html, toc } = renderMarkdown(md, { stripLeadingH1: true, variant: 'article' });
  const bodyHtml = localizeHtmlLinks(lang, html);
  const related = getRelatedArticles(slug, 3);
  const qaItems = ARTICLE_QA[slug] ?? [];

  const breadcrumbItems = [
    { name: en ? 'Home' : 'الرئيسية', path: '/' },
    { name: en ? 'Articles' : 'المقالات', path: '/articles' },
    { name: en ? article.titleEn || article.title : article.title, path: `/articles/${article.slug}` }
  ];

  return (
    <>
      <JsonLd data={[blogPosting(article, lang), breadcrumb(breadcrumbItems, lang), ...(qaItems.length ? [qaSchema(qaItems, lang)] : [])]} />
      <div className="tab-page-container tab-page-article-detail" style={{ padding: 0, maxWidth: '100%' }}>
        <ArticleDetailView
          article={article}
          toc={toc}
          tocEn={mdEn ? toc : null}
          related={related}
          qa={
            <>
              <RelatedServiceCallout lang={lang} service={serviceForArticle(article)} />
              <ContentQA items={qaItems} title="الأسئلة الشائعة حول المقال"  titleEn="Frequently Asked Questions" />
            </>
          }
        >
          <ArticleBody html={bodyHtml} htmlEn={mdEn ? bodyHtml : null} />
        </ArticleDetailView>
      </div>
    </>
  );
}

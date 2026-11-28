import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { blogArticleUrl } from '../config/routes';
import { SITE_CONFIG } from '../config/site';
import { getTranslations } from '../i18n/utils';
import { getLocaleArticles } from '../lib/articles';

export async function GET(context: APIContext) {
  const t = getTranslations('en');
  const articles = await getLocaleArticles('en', false);

  return rss({
    title: t.blog.pageTitle,
    description: t.blog.pageDescription,
    site: context.site ?? SITE_CONFIG.configuredSiteUrl,
    items: articles.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: blogArticleUrl('en', post.data.slug),
    })),
    customData: `<language>en</language>`,
  });
}

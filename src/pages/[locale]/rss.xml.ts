import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { LOCALES, LOCALE_META, type LocaleCode } from '../../config/locales';
import { blogArticleUrl } from '../../config/routes';
import { SITE_CONFIG } from '../../config/site';
import { getTranslations } from '../../i18n/utils';
import { getLocaleArticles } from '../../lib/articles';

export function getStaticPaths() {
  return LOCALES.filter((l) => l !== 'en').map((locale) => ({
    params: { locale },
  }));
}

export async function GET(context: APIContext) {
  const locale = (context.params.locale || 'en') as LocaleCode;
  const t = getTranslations(locale);
  const articles = await getLocaleArticles(locale, false);

  return rss({
    title: t.blog.pageTitle,
    description: t.blog.pageDescription,
    site: context.site ?? SITE_CONFIG.configuredSiteUrl,
    items: articles.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: blogArticleUrl(locale, post.data.slug),
    })),
    customData: `<language>${LOCALE_META[locale].htmlLang}</language>`,
  });
}

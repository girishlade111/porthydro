import { getCollection, type CollectionEntry } from 'astro:content';
import { LOCALES, type LocaleCode } from '../config/locales';
import { SITE_CONFIG } from '../config/site';
import { blogArticleUrl } from '../config/routes';

export type BlogEntry = CollectionEntry<'blog'>;

export function isEntryVisible(entry: BlogEntry, includeDrafts = SITE_CONFIG.previewDrafts): boolean {
  if (includeDrafts) return true;
  return !entry.data.draft && entry.data.reviewStatus === 'approved';
}

export async function getAllBlogEntries(includeDrafts = SITE_CONFIG.previewDrafts): Promise<BlogEntry[]> {
  const all = await getCollection('blog');
  return all
    .filter((entry) => isEntryVisible(entry, includeDrafts))
    .sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export async function getLocaleArticles(
  locale: LocaleCode,
  includeDrafts = SITE_CONFIG.previewDrafts,
): Promise<BlogEntry[]> {
  const all = await getAllBlogEntries(includeDrafts);
  return all.filter((entry) => entry.data.locale === locale);
}

export async function getTranslationGroupMap(
  translationKey: string,
  includeDrafts = SITE_CONFIG.previewDrafts,
): Promise<Partial<Record<LocaleCode, string>>> {
  const all = await getAllBlogEntries(includeDrafts);
  const matching = all.filter((entry) => entry.data.translationKey === translationKey);
  const map: Partial<Record<LocaleCode, string>> = {};
  for (const locale of LOCALES) {
    const found = matching.find((entry) => entry.data.locale === locale);
    if (found) {
      map[locale] = blogArticleUrl(locale, found.data.slug);
    }
  }
  return map;
}

export function getRelatedArticles(current: BlogEntry, localeEntries: BlogEntry[], limit = 3): BlogEntry[] {
  const others = localeEntries.filter((entry) => entry.data.slug !== current.data.slug);
  const scored = others.map((entry) => {
    let score = 0;
    if (entry.data.category === current.data.category) score += 3;
    for (const tag of entry.data.tags) {
      if (current.data.tags.includes(tag)) score += 1;
    }
    return { entry, score };
  });
  scored.sort((a, b) => b.score - a.score || b.entry.data.publishedAt.getTime() - a.entry.data.publishedAt.getTime());
  return scored.slice(0, limit).map((item) => item.entry);
}

export function getAdjacentArticles(
  current: BlogEntry,
  localeEntries: BlogEntry[],
): { prev: BlogEntry | undefined; next: BlogEntry | undefined } {
  const index = localeEntries.findIndex((entry) => entry.data.slug === current.data.slug);
  if (index === -1) return { prev: undefined, next: undefined };
  return {
    prev: localeEntries[index + 1],
    next: localeEntries[index - 1],
  };
}

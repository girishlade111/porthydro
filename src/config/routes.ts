import { getRelativeLocaleUrl } from 'astro:i18n';
import { DEFAULT_LOCALE, LOCALES, type LocaleCode } from './locales';

export type StaticRouteKey =
  | 'home'
  | 'about'
  | 'aboutEducation'
  | 'aboutPhilosophy'
  | 'aboutJourney'
  | 'ladestack'
  | 'ladestackVision'
  | 'ladestackEcosystem'
  | 'ladestackRoadmap'
  | 'projects'
  | 'labs'
  | 'skills'
  | 'services'
  | 'process'
  | 'blog'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'terms'
  | 'license'
  | 'cookies'
  | 'accessibility'
  | 'disclaimer';

export const STATIC_ROUTE_PATHS: Record<StaticRouteKey, string> = {
  home: '',
  about: 'about',
  aboutEducation: 'about/education',
  aboutPhilosophy: 'about/philosophy',
  aboutJourney: 'about/journey',
  ladestack: 'ladestack',
  ladestackVision: 'ladestack/vision',
  ladestackEcosystem: 'ladestack/ecosystem',
  ladestackRoadmap: 'ladestack/roadmap',
  projects: 'projects',
  labs: 'labs',
  skills: 'skills',
  services: 'services',
  process: 'process',
  blog: 'blog',
  contact: 'contact',
  faq: 'faq',
  privacy: 'privacy',
  terms: 'terms',
  license: 'license',
  cookies: 'cookies',
  accessibility: 'accessibility',
  disclaimer: 'disclaimer',
};

export function getLocalePrefixParam(locale: LocaleCode): string | undefined {
  return locale === DEFAULT_LOCALE ? undefined : locale;
}

export function getStaticLocalePaths() {
  return LOCALES.map((locale) => ({
    params: { lang: getLocalePrefixParam(locale) },
    props: { locale },
  }));
}

export function localeUrl(locale: LocaleCode, subPath = ''): string {
  const cleaned = subPath.replace(/^\/+|\/+$/g, '');
  return getRelativeLocaleUrl(locale, cleaned);
}

export function routeUrl(locale: LocaleCode, key: StaticRouteKey): string {
  return localeUrl(locale, STATIC_ROUTE_PATHS[key]);
}

export function projectUrl(locale: LocaleCode, slug: string): string {
  return localeUrl(locale, `projects/${slug}`);
}

export function labUrl(locale: LocaleCode, slug: string): string {
  return localeUrl(locale, `labs/${slug}`);
}

export function blogArticleUrl(locale: LocaleCode, slug: string): string {
  return localeUrl(locale, `blog/${slug}`);
}

export function blogCategoryUrl(locale: LocaleCode, category: string): string {
  return localeUrl(locale, `blog/category/${category}`);
}

export function blogTagUrl(locale: LocaleCode, tag: string): string {
  return localeUrl(locale, `blog/tag/${tag}`);
}

export function rssUrl(locale: LocaleCode): string {
  return locale === DEFAULT_LOCALE ? '/rss.xml' : `/${locale}/rss.xml`;
}

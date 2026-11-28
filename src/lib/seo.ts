import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type LocaleCode } from '../config/locales';
import { SITE_CONFIG } from '../config/site';
import { SOCIAL_LINKS } from '../config/social';

export interface AlternateUrl {
  hreflang: string;
  locale: LocaleCode;
  href: string;
}

export function toAbsoluteUrl(pathOrUrl: string, siteUrl = SITE_CONFIG.configuredSiteUrl): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const base = siteUrl.replace(/\/+$/, '');
  const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${cleanPath}`;
}

export function buildAlternateLinks(
  pathMap: Partial<Record<LocaleCode, string>>,
  siteUrl = SITE_CONFIG.configuredSiteUrl,
): AlternateUrl[] {
  const links: AlternateUrl[] = [];
  for (const locale of LOCALES) {
    const path = pathMap[locale];
    if (path) {
      links.push({
        locale,
        hreflang: LOCALE_META[locale].hreflang,
        href: toAbsoluteUrl(path, siteUrl),
      });
    }
  }
  return links;
}

export function safeJsonLd(data: Record<string, unknown> | Array<Record<string, unknown>>): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

export function buildPersonSchema(siteUrl = SITE_CONFIG.configuredSiteUrl) {
  return {
    '@type': 'Person',
    '@id': `${toAbsoluteUrl('/', siteUrl)}#person`,
    name: SITE_CONFIG.founderFullName,
    alternateName: SITE_CONFIG.founderDisplayName,
    url: toAbsoluteUrl('/', siteUrl),
    email: `mailto:${SITE_CONFIG.email}`,
    jobTitle: 'UI/UX Designer, Full-Stack Developer, Founder of LadeStack',
    homeLocation: {
      '@type': 'Place',
      name: SITE_CONFIG.locationPublic,
    },
    sameAs: [
      SOCIAL_LINKS.website.url,
      SOCIAL_LINKS.github.url,
      SOCIAL_LINKS.linkedin.url,
      SOCIAL_LINKS.instagram.url,
      SOCIAL_LINKS.codepen.url,
    ],
  };
}

export function buildBrandSchema(siteUrl = SITE_CONFIG.configuredSiteUrl) {
  return {
    '@type': 'Brand',
    '@id': `${toAbsoluteUrl('/ladestack/', siteUrl)}#brand`,
    name: SITE_CONFIG.brandName,
    url: SITE_CONFIG.brandUrl,
    description:
      'Independent software product brand building browser-first utilities, developer tools, and privacy-conscious web applications.',
    founder: {
      '@id': `${toAbsoluteUrl('/', siteUrl)}#person`,
    },
  };
}

export function buildWebsiteSchema(locale: LocaleCode, siteUrl = SITE_CONFIG.configuredSiteUrl) {
  return {
    '@type': 'WebSite',
    '@id': `${toAbsoluteUrl('/', siteUrl)}#website`,
    name: `${SITE_CONFIG.founderDisplayName} | ${SITE_CONFIG.brandName}`,
    url: toAbsoluteUrl('/', siteUrl),
    inLanguage: LOCALE_META[locale].htmlLang,
    publisher: {
      '@id': `${toAbsoluteUrl('/', siteUrl)}#person`,
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; url: string }>,
  siteUrl = SITE_CONFIG.configuredSiteUrl,
) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.url, siteUrl),
    })),
  };
}

export function getDefaultAlternatePathMap(
  buildPathForLocale: (locale: LocaleCode) => string,
): Record<LocaleCode, string> {
  const result = {} as Record<LocaleCode, string>;
  for (const locale of LOCALES) {
    result[locale] = buildPathForLocale(locale);
  }
  return result;
}

export function getXDefaultHref(
  alternates: AlternateUrl[],
  siteUrl = SITE_CONFIG.configuredSiteUrl,
): string | undefined {
  const en = alternates.find((a) => a.locale === DEFAULT_LOCALE);
  return en ? en.href : alternates[0] ? toAbsoluteUrl(alternates[0].href, siteUrl) : undefined;
}

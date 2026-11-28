import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.PUBLIC_SITE_URL || 'http://localhost:4321';
const allowIndexing = process.env.PUBLIC_ALLOW_INDEXING === 'true';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ja', 'zh', 'ko', 'ru', 'pt', 'fr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          ja: 'ja',
          zh: 'zh-CN',
          ko: 'ko',
          ru: 'ru',
          pt: 'pt-BR',
          fr: 'fr',
        },
      },
      filter: (page) => {
        if (!allowIndexing && process.env.NODE_ENV === 'production') {
          // Still generate valid sitemap structure for build verification;
          // indexing is controlled via robots.txt and meta robots when PUBLIC_ALLOW_INDEXING !== 'true'.
        }
        return !page.includes('/404');
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: true,
    },
  },
  vite: {
    build: {
      sourcemap: false,
    },
  },
});

# Girish Lade x LadeStack Portfolio

Production-ready, multilingual, static-first founder portfolio and product showcase for **Girish Balaso Lade** (`Girish Lade`) and **LadeStack**, built with pure **Astro**, **TypeScript**, **GSAP**, native Astro i18n, and Markdown Content Collections.

## Architecture Highlights

- **Pure Astro Stack**: `.astro` components, TypeScript (`astro/tsconfigs/strict`), bespoke CSS custom properties design system, GSAP + ScrollTrigger, native Astro internationalization (`prefixDefaultLocale: false`), `@astrojs/sitemap`, `@astrojs/rss`, and Playwright E2E checks. No React, Vue, Svelte, Tailwind CSS, MDX, or external translation widgets.
- **7 Supported Locales**: English (`en`, root `/`), Japanese (`ja`, `/ja/`), Simplified Chinese (`zh`, `/zh/`), Korean (`ko`, `/ko/`), Russian (`ru`, `/ru/`), Brazilian Portuguese (`pt`, `/pt/`), and French (`fr`, `/fr/`), with per-script `@fontsource/*` WOFF2 font stylesheets.
- **Fact-Checked Sanitized Content**:
  - 9 featured product case studies x 7 locales (`src/content/projects/`)
  - 9 R&D lab tracks x 7 locales (`src/content/labs/`)
  - 10 technical journal articles x 7 locales (`src/content/blog/`, marked `draft: true` and `reviewStatus: "pending-owner-review"` until owner sign-off)
  - 6 policy and governance templates x 7 locales (`src/content/legal/`)

## Quick Start

```bash
npm install
npm run dev
```

## Available Commands

- `npm run dev` - Start Astro development server (previews draft blog articles in dev mode).
- `npm run build` - Build clean static production output into `dist/` (excludes `draft: true` blog articles).
- `npm run build:preview` - Build `dist/` with `PUBLIC_PREVIEW_DRAFTS=true` for editorial review of drafts.
- `npm run preview` - Serve the built `dist/` site locally.
- `npm run check` - Run `astro check` and `tsc --noEmit`.
- `npm run lint` - Run ESLint across Astro and TypeScript sources.
- `npm run format:check` - Verify formatting with Prettier.
- `npm run validate:content` - Verify content schemas, locale file counts, cross-locale parity, and forbidden pattern checks.
- `npm run validate:translations` - Verify 100% key parity across all 7 translation dictionaries.
- `npm run validate:routes` - Verify expected static HTML pages, case studies, RSS feeds, 404, and sitemap in `dist/`.
- `npm run validate:links` - Verify internal links, `<html lang>`, canonical URLs, and `hreflang` attributes in `dist/`.
- `npm run validate:public` - Scan `dist/` and `public/` for private data leaks, source maps, or prohibited indexing headers.
- `npm run test:e2e` - Run Playwright browser tests across locales, viewports, theme persistence, filters, and JS-disabled fallback.
- `npm run test` - Run `validate:all` followed by `test:e2e`.

## Documentation

- [Architecture Overview](./docs/architecture.md)
- [Design System](./docs/design-system.md)
- [Localization Guide](./docs/localization-guide.md)
- [Blog Authoring Guide](./docs/blog-authoring-guide.md)
- [Article Template](./docs/article-template.md)
- [Publication Checklist](./docs/publication-checklist.md)
- [Deployment Guide](./docs/deployment-guide.md)

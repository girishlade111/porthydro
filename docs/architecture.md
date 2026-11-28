# Architecture Overview

## Stack and Constraints

- **Framework**: Astro (`7.4.13`) configured for static HTML output (`astro.config.mjs`).
- **Type Checking**: Strict TypeScript via `astro/tsconfigs/strict`, validated with `astro check` and `tsc --noEmit`.
- **Content Layer**: `src/content.config.ts` uses Astro Content Layer `glob` loaders with explicit `generateId` path keys and `astro/zod` schemas across `projects`, `labs`, `blog`, and `legal`.
- **Motion**: GSAP (`3.15.1`) + ScrollTrigger registered lazily in `src/scripts/motion/index.ts`, guarded by `prefers-reduced-motion` and progressive visibility defaults so content stays visible if JavaScript is disabled.

## Directory Layout

- `src/config/`: `locales.ts`, `site.ts`, `social.ts`, and typed URL helpers in `routes.ts`.
- `src/i18n/`: Shared interface `types.ts`, helper `utils.ts`, and per-locale UI dictionaries (`en`, `ja`, `zh`, `ko`, `ru`, `pt`, `fr`).
- `src/styles/`: Token definitions (`tokens.css`, `themes.css`), layout primitives (`layout.css`, `base.css`, `components.css`), and isolated per-script font loaders (`src/styles/fonts/`).
- `src/components/`: Pure `.astro` UI components (`common`, `seo`, `navigation`, `editorial`, `projects`, `blog`, `contact`).
- `src/views/`: Page-level view compositions shared across the localized routes under `src/pages/[...lang]/`.
- `src/pages/`: Native Astro i18n route entrypoints (`[...lang]/...`), locale RSS routes (`rss.xml.ts`, `[locale]/rss.xml.ts`), and custom `404.astro`.
- `scripts/` and `tests/e2e/`: Automated content, translation, route, link, artifact safety, and Playwright browser checks.

## Privacy and Publication Guardrails

- Source profile files and personal private fields remain outside the repository.
- Unverified product claims and experimental initiatives (such as `LadeStack Drive` and `LadeStack Labs` concepts) carry explicit status badges and verification disclaimers.
- New blog posts ship with `draft: true` and `reviewStatus: "pending-owner-review"` so production builds omit them from pages, sitemaps, and RSS feeds until approved.
- Production search indexing stays disabled (`robots.txt` `Disallow: /` and `<meta name="robots" content="noindex, nofollow" />`) until `PUBLIC_SITE_URL` and `PUBLIC_ALLOW_INDEXING=true` are deliberately enabled.

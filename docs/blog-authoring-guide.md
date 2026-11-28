# Blog Authoring Guide

## Adding or Updating an Article

1. Create Markdown files for every supported locale under `src/content/blog/<locale>/<slug>.md`.
2. Reuse the exact same `slug` and `translationKey` across all 7 language variants so the language switcher and `hreflang` links pair them accurately.
3. Choose one of the allowed categories from `src/content.config.ts`:
   `development`, `design`, `engineering`, `ai-tools`, `privacy`, `product-thinking`, `documentation`, `internationalization`.
4. Reference an image asset via relative path under `src/assets/blog/` so Astro validates and optimizes it at build time.

## Draft vs. Published State

- New articles must start with:
  ```yaml
  draft: true
  reviewStatus: "pending-owner-review"
  ```
- Only entries with `draft: false` and `reviewStatus: "approved"` appear on production `/blog/` indexes, RSS feeds, and sitemaps.
- To preview drafts locally, run `npm run dev` or build with `npm run build:preview`.

## Editorial Standards

- State only verified project behavior and real technical trade-offs.
- Avoid placeholder strings, em/en dashes, and emojis.
- Run `npm run validate:content` and `npm run check` before publishing.

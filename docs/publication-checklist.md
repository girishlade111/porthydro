# Publication Checklist

Complete every item below before flipping `PUBLIC_ALLOW_INDEXING=true` or publishing draft content publicly:

1. **Owner Factual & Product Review**
   - Verify live availability of `ladestack.in`, `md2pdf.ladestack.in`, `pdf.ladestack.in`, `img.ladestack.in`, `code.ladestack.in`, `docs.ladestack.in`, and related repositories.
   - Confirm or remove `Experimental / Verification Pending` status labels (`LadeStack Drive` and R&D Labs entries).
2. **Blog Article Editorial Approval**
   - Review all 70 localized Markdown articles under `src/content/blog/`.
   - For approved posts only, change `draft: false` and `reviewStatus: "approved"`.
3. **Legal Templates Review**
   - Have owner and legal counsel review all 6 policies (`privacy`, `terms`, `license`, `cookies`, `accessibility`, `disclaimer`) across the 7 locales (`src/content/legal/`) and replace `"Draft pending owner review"` with real effective dates.
4. **Native Localization Review**
   - Arrange native-speaker editorial review for `ja`, `zh`, `ko`, `ru`, `pt`, and `fr`.
5. **Production SEO Activation**
   - Set `PUBLIC_SITE_URL` to the confirmed production HTTPS domain (e.g., `https://ladestack.in`).
   - Update `public/robots.txt` from `Disallow: /` to allow crawling and point `Sitemap:` to `<PUBLIC_SITE_URL>/sitemap-index.xml`.
   - Set `PUBLIC_ALLOW_INDEXING=true` and run `npm run validate:all` and `npm run test:e2e`.

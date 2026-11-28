# Deployment Guide

## Static Build Output

This site compiles to static HTML, CSS, JavaScript modules, localized RSS feeds, and sitemaps under `dist/` with no runtime server, database, or external translation API required.

## Environment Variables

Copy `.env.example` to `.env` for deployment configuration:

```env
PUBLIC_SITE_URL=http://localhost:4321
PUBLIC_ALLOW_INDEXING=false
PUBLIC_PREVIEW_DRAFTS=false
```

- Set `PUBLIC_SITE_URL` to your canonical HTTPS domain before production deployment.
- Keep `PUBLIC_ALLOW_INDEXING=false` on staging or preview deployments so `<meta name="robots" content="noindex, nofollow" />` protects pre-launch builds.
- Keep `PUBLIC_PREVIEW_DRAFTS=false` on public production builds so unreviewed `draft: true` blog posts remain excluded from output HTML, RSS feeds, and sitemaps.

## Pre-Deploy Verification

Run the complete build and verification suite before uploading `dist/`:

```bash
npm run validate:all
npm run test:e2e
```

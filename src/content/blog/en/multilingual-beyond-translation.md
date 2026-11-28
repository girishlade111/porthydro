---
title: "Designing a Multilingual Website Beyond Simple Translation"
description: "Why international web architecture requires route parity, reciprocal hreflang, script-aware typography, and per-locale asset discipline."
locale: "en"
translationKey: "multilingual-beyond-translation"
slug: "multilingual-beyond-translation"
author: "girish-lade"
category: "internationalization"
tags:
  - "i18n"
  - "typography"
  - "seo"
publishedAt: "2026-11-27"
cover:
  image: "../../../assets/blog/multilingual-architecture.svg"
  alt: "Diagram showing seven synchronized language tracks linked to a shared route key"
featured: false
draft: true
reviewStatus: "pending-owner-review"
---

Adding a drop-in translation widget or running automated string replacement across English templates does not produce a trustworthy international website. Visitors immediately notice untranslated breadcrumbs, broken navigation switches that send them back to the homepage, cramped Japanese or Korean headlines forced into Latin tracking rules, or Russian sentences clipped inside fixed-height cards.

Building a multilingual site across seven languages (`en`, `ja`, `zh`, `ko`, `ru`, `pt`, `fr`) forces internationalization to become part of the core product architecture from day one.

## Context-Preserving Language Switching

When a reader switches from English to Japanese while reading a specific project case study or journal essay, they expect to land on the Japanese counterpart of that exact page, not get bounced back to `/ja/`.

Achieving that behavior reliably depends on stable `translationKey` identifiers across Content Collections and typed route helpers that map every static route, project slug, and article group cleanly across locales. Just as importantly, language links should remain standard `<a href="...">` elements so visitors can switch languages even when client-side JavaScript is unavailable.

## Script-Specific Typography and Font Loading

Latin, Cyrillic, Japanese, Simplified Chinese, and Korean scripts behave differently on screen:

- **Per-Locale Font Loading:** Loading full CJK font families on an English or French page wastes bandwidth; instead, only the active locale's WOFF2 font subset stylesheet should load in `<head>`.
- **Line Height and Letter Spacing:** Latin display eyebrows often look balanced with `letter-spacing: 0.12em` and uppercase styling, whereas CJK scripts lose legibility when stretched or forced into Latin conventions. Using `:lang(ja)`, `:lang(zh-CN)`, and `:lang(ko)` CSS overrides keeps vertical rhythm generous and disables naive letter-spacing.
- **No Text Truncation:** Portuguese, French, and Russian phrases regularly expand 20 to 35 percent longer than English. Layouts must use flexible heights and `min-width: 0` inside Grid/Flex tracks rather than cutting headlines short.

## International SEO and Self-Referencing Canonicals

Search engines rely on clear, reciprocal signals to index localized versions accurately:

1. **Self-referencing canonical URLs:** `/ja/about/` must point its canonical URL to `/ja/about/`, never back to `/about/`.
2. **Reciprocal `hreflang` links:** Every page in a translation group lists all valid siblings (`en`, `ja`, `zh-CN`, `ko`, `ru`, `pt-BR`, `fr`, plus `x-default` pointing to the default English version).
3. **Locale-isolated search and RSS:** Searching inside `/ja/` should surface Japanese articles only, and `/ja/rss.xml` should list approved Japanese articles exclusively.

## Parity Validation Before Release

Human editorial review by native speakers remains irreplaceable for tone and nuance, yet automated build checks play a critical role: verifying that every UI key, legal policy, project entry, and published article exists across all seven locales before anything reaches production.

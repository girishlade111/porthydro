---
title: "Architecture statique orientee contenu avec Astro et Content Collections"
description: "Retour d'architecture sur l'utilisation d'Astro, TypeScript et des schemas Zod pour alimenter un portfolio multilingue performant."
locale: "fr"
translationKey: "astro-content-architecture"
slug: "astro-content-architecture"
author: "girish-lade"
category: "engineering"
tags:
  - "astro"
  - "typescript"
  - "content-collections"
  - "static-site"
publishedAt: "2026-11-27"
cover:
  image: "../../../assets/blog/astro-foundation.svg"
  alt: "Architecture statique en couches avec Astro, Content Collections et scripts cibles"
featured: false
draft: true
reviewStatus: "pending-owner-review"
---

## Pourquoi Astro pour un portfolio editorial et technique

Un portfolio de fondateur et une vitrine produit n'ont pas besoin d'hydrater une application monopage geante pour afficher des etudes de cas, des fiches techniques, des mentions legales et des articles Markdown. Avec **Astro**, le HTML semantique est genere au moment du build, tandis que JavaScript n'intervient que la ou l'interaction l'exige : animations GSAP sous `prefers-reduced-motion`, filtrage client, recherche blog et menus accessibles.

## Des schemas stricts avec Content Collections

Dans ce depot, les projets, prototypes Labs, articles de blog et pages legales sont definis dans `src/content.config.ts` via l'API Content Layer d'Astro (`glob` + validation `astro/zod`) :

```ts
const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(4),
      locale: z.enum(LOCALE_CODES),
      translationKey: z.string().min(2),
      draft: z.boolean().default(true),
      cover: z.object({
        image: image(),
        alt: z.string().min(4),
      }),
    }),
});
```

## Securiser les brouillons et la coherence des build

Grace a ce typage strict :

1. Un champ obligatoire manquant ou une categorie invalide bloque immediatement la compilation.
2. Les articles marques `draft: true` sont exclus du HTML final, du sitemap, de l'index de recherche et des flux RSS en production.
3. Les traductions partageant la meme `translationKey` permettent de generer des liens `hreflang` precis uniquement lorsque les variantes sont effectivement publiees.

Associer la generation statique d'Astro a des scripts TypeScript legers offre une base rapide, maintenable et fidele a la philosophie d'ingenierie pragmatique de LadeStack.

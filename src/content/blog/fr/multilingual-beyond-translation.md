---
title: "Architecture multilingue au-dela de la simple traduction d'interface"
description: "Pourquoi localiser un portfolio d'ingenierie exige une typographie adaptee a chaque ecriture, des URL stables et une revue culturelle soignee."
locale: "fr"
translationKey: "multilingual-beyond-translation"
slug: "multilingual-beyond-translation"
author: "girish-lade"
category: "internationalization"
tags:
  - "i18n"
  - "localization"
  - "astro"
  - "typography"
publishedAt: "2026-11-27"
cover:
  image: "../../../assets/blog/multilingual-architecture.svg"
  alt: "Diagramme geometrique reliant sept langues par cles structurees et polices dediees"
featured: false
draft: true
reviewStatus: "pending-owner-review"
---

## Les limites d'une localisation reduite aux libelles

Beaucoup de sites traitent le multilingue en remplacant uniquement quelques chaines d'interface dans un fichier JSON tout en conservant les memes polices, longueurs de titre et liens de retour. A l'usage en japonais, chinois, coreen, russe, portugais ou francais, ces compromis creent vite des coupures de mots maladroites, des remplacements de caracteres ou des bascules de langue qui renvoient systematiquement a l'accueil.

Pour construire ce portfolio en sept langues (`en`, `ja`, `zh`, `ko`, `ru`, `pt`, `fr`), l'internationalisation a ete pensee des la structure de routage et de typographie.

## Routage natif et changement de langue contextuel

Chaque page porte un identifiant logique de route qui correspond directement aux autres langues. Lorsque le visiteur change de langue dans la barre de navigation, il arrive sur l'equivalent exact de la page consultee, jamais sur une redirection generique.

```ts
export function getLocalizedPath(locale: LocaleCode, routePath: string): string {
  const clean = routePath.replace(/^\/+|\/+$/g, "");
  if (locale === "en") {
    return clean ? `/${clean}/` : "/";
  }
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}
```

Couple au routage natif d'Astro avec `prefixDefaultLocale: false`, l'anglais reste a la racine et les six autres langues gardent des prefixes nets et coherents.

## Polices chargees par systeme d'ecriture

Chaque systeme d'ecriture impose ses propres regles de chasse, de hauteur de ligne et de fonte :

1. Les langues latines (`en`, `pt`, `fr`) chargent **Manrope**, **Bodoni Moda** et **IBM Plex Mono** localement.
2. Le russe (`ru`) charge **Noto Sans** avec jeu cyrillique dedie pour garder une graisse reguliere.
3. Les langues CJK (`ja`, `zh`, `ko`) chargent **Noto Sans JP**, **Noto Sans SC** et **Noto Sans KR** via des feuilles CSS separees afin d'eviter de faire peser les fontes asiatiques sur les autres visiteurs.

## Coherence entre UI, collections et flux

Les contenus (`projects`, `labs`, `blog`, `legal`) suivent la meme cle `translationKey` dans les sept langues. Des scripts de controle verifient avant chaque build la parite complete des cles UI et des articles, garantissant que les balises `hreflang`, le sitemap et les flux RSS restent strictement synchronises.

---
title: "Déclaration d'Accessibilité"
description: "Objectifs WCAG 2.2 AA, prise en charge clavier, préférence de mouvement réduit, contrastes et canal de signalement."
locale: "fr"
legalKey: "accessibility"
effectiveDate: "Brouillon soumis à validation du propriétaire"
updatedDate: "2026-11-27"
reviewRequired: true
reviewNotice: "Décrit nos objectifs techniques et contrôles automatisés sans revendiquer de certification WCAG formelle par un tiers."
---

## 1. Objectif d'Accessibilité

Ce portfolio vise le niveau **WCAG 2.2 AA** comme cible d'implémentation et de test sur desktop comme sur mobile, dans l'ensemble des sept langues proposées. Il s'agit d'un engagement technique continu et non d'une certification officielle tierce.

## 2. Mesures Mises en Œuvre

- **Structure sémantique :** Zones HTML5 natives (`header`, `nav`, `main`, `footer`), un seul `h1` principal par page et hiérarchie logique des titres.
- **Lien d'évitement :** Accès direct au contenu principal au clavier en haut de chaque page.
- **Navigation clavier :** Les menus de langue et de thème prennent en charge `Tab`, `Enter`, `Space`, `Escape`, `Home`, `End` et les flèches sans piège de focus.
- **Focus visible :** Contours contrastés sur fonds clair, sombre et vert forêt.
- **Mouvement réduit :** `prefers-reduced-motion: reduce` désactive parallaxe GSAP, décalages magnétiques et grandes transitions d'apparition.
- **Amélioration progressive :** Lecture, navigation, changement de langue par liens et coordonnées restent utilisables sans JavaScript.

## 3. Limites Connues

- Les tests automatisés ne remplacent pas des essais exhaustifs avec chaque lecteur d'écran dans les sept langues.
- Les traductions hors anglais attendent une relecture complémentaire par des locuteurs natifs avant lancement public.

## 4. Signaler un Problème

Pour signaler une difficulté d'accessibilité, précisez l'URL et le problème rencontré à `admin@ladestack.in`.

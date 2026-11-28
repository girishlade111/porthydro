---
title: "Accessibility Statement"
description: "Accessibility targets, keyboard support, reduced-motion handling, contrast considerations, and feedback channel."
locale: "en"
legalKey: "accessibility"
effectiveDate: "Draft pending owner review"
updatedDate: "2026-11-27"
reviewRequired: true
reviewNotice: "States engineering targets and verified automated checks; does not claim formal third-party WCAG certification."
---

## 1. Accessibility Target

This portfolio is engineered with **WCAG 2.2 Level AA** as an implementation and testing target across desktop and mobile viewports and across all seven supported languages. This represents an ongoing engineering commitment rather than a formal third-party certification.

## 2. Implemented Accessibility Practices

- **Semantic Structure:** Native HTML5 landmarks (`header`, `nav`, `main`, `footer`), single primary `h1` per page, and logical heading order.
- **Skip Navigation:** A keyboard-focusable skip-to-content link at the top of every page.
- **Keyboard Operability:** Custom language and theme menus support `Tab`, `Enter`, `Space`, `Escape`, `Home`, `End`, and arrow keys without focus traps.
- **Visible Focus:** Consistent high-contrast focus outlines across light, dark, and forest bands.
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables GSAP parallax, magnetic micro-shifts, and large reveal transforms so all content renders immediately.
- **Progressive Enhancement:** Core reading, navigation, language switching, and project details remain usable when JavaScript is disabled.

## 3. Known Limitations

- Automated checks cannot replace comprehensive assistive-technology testing with every screen reader across all seven languages.
- Editorial translations in non-English locales await additional native-speaker review before public launch.

## 4. Feedback Contact

If you encounter an accessibility barrier on any page, please report the URL and issue to `admin@ladestack.in`.

---
title: "Cookie Policy"
description: "Accurate explanation of browser storage used on this static website and why no optional cookie consent banner is required at this stage."
locale: "en"
legalKey: "cookies"
effectiveDate: "Draft pending owner review"
updatedDate: "2026-11-27"
reviewRequired: true
reviewNotice: "Reflects current static implementation with zero optional tracking cookies. Must be updated before introducing analytics or third-party cookies."
---

## 1. Cookies vs. Browser Storage

Websites can store state in HTTP cookies (sent automatically with network requests) or browser web storage (`localStorage` and `sessionStorage`, which remain on your device unless read by client scripts).

## 2. What This Website Actually Uses

- **HTTP Cookies Set by This Site:** None. This static website does not set advertising, analytics, or session-tracking cookies.
- **Essential Local Storage:** The site writes one preference key (`gl-theme-preference`) to `localStorage` when you select Light, Dark, or System color theme, solely to preserve your visual preference across page loads.
- **Language Selection:** Managed directly through URL routes (`/`, `/ja/`, `/zh/`, `/ko/`, `/ru/`, `/pt/`, `/fr/`) without setting cookies.

## 3. Why There Is No Cookie Consent Banner

Because no optional tracking, advertising, or analytics cookies are present, displaying a fake cookie consent banner would be misleading. Should optional analytics or third-party embeds requiring consent ever be introduced, appropriate consent controls will be implemented prior to activation.

## 4. Managing Browser Storage

You can inspect or clear `localStorage` entries at any time through your browser's site settings or developer tools. Clearing storage simply resets the color theme to your operating system preference.

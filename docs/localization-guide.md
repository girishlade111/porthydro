# Localization Guide

## Supported Languages

| Code | Language | HTML `lang` | `hreflang` | Prefix | Script CSS |
|---|---|---|---|---|---|
| `en` | English (Default) | `en` | `en` | `/` | `latin.css` |
| `ja` | Japanese | `ja` | `ja` | `/ja/` | `ja.css` |
| `zh` | Simplified Chinese | `zh-CN` | `zh-CN` | `/zh/` | `zh.css` |
| `ko` | Korean | `ko` | `ko` | `/ko/` | `ko.css` |
| `ru` | Russian | `ru` | `ru` | `/ru/` | `ru.css` |
| `pt` | Brazilian Portuguese | `pt-BR` | `pt-BR` | `/pt/` | `latin-ext.css` |
| `fr` | French | `fr` | `fr` | `/fr/` | `latin-ext.css` |

## UI Dictionary Structure

- `src/i18n/translations/types.ts` defines the TypeScript contract `SiteTranslations`.
- Each locale module (`src/i18n/translations/<locale>.ts`) exports the matching dictionary.
- Run `npm run validate:translations` after editing keys to verify 100% key and array-length parity across all 7 languages.

## Font Loading Strategy

Each locale loads only its required local `@fontsource/*` WOFF2 font weights via per-script CSS files in `src/styles/fonts/` so Latin visitors do not download CJK font subsets.

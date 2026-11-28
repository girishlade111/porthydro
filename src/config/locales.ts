export const LOCALES = ['en', 'ja', 'zh', 'ko', 'ru', 'pt', 'fr'] as const;

export type LocaleCode = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: LocaleCode = 'en';

export interface LocaleMeta {
  code: LocaleCode;
  htmlLang: string;
  hreflang: string;
  nativeLabel: string;
  englishName: string;
  dateLocale: string;
  scriptFamily: 'latin' | 'cyrillic' | 'cjk-jp' | 'cjk-sc' | 'cjk-kr';
  charsPerMinute: number;
  wordsPerMinute: number;
  usesSpaceWordCount: boolean;
  needsEditorialReview: boolean;
}

export const LOCALE_META: Record<LocaleCode, LocaleMeta> = {
  en: {
    code: 'en',
    htmlLang: 'en',
    hreflang: 'en',
    nativeLabel: 'English',
    englishName: 'English',
    dateLocale: 'en-US',
    scriptFamily: 'latin',
    charsPerMinute: 1000,
    wordsPerMinute: 210,
    usesSpaceWordCount: true,
    needsEditorialReview: false,
  },
  ja: {
    code: 'ja',
    htmlLang: 'ja',
    hreflang: 'ja',
    nativeLabel: '日本語',
    englishName: 'Japanese',
    dateLocale: 'ja-JP',
    scriptFamily: 'cjk-jp',
    charsPerMinute: 450,
    wordsPerMinute: 450,
    usesSpaceWordCount: false,
    needsEditorialReview: true,
  },
  zh: {
    code: 'zh',
    htmlLang: 'zh-CN',
    hreflang: 'zh-CN',
    nativeLabel: '简体中文',
    englishName: 'Simplified Chinese',
    dateLocale: 'zh-CN',
    scriptFamily: 'cjk-sc',
    charsPerMinute: 420,
    wordsPerMinute: 420,
    usesSpaceWordCount: false,
    needsEditorialReview: true,
  },
  ko: {
    code: 'ko',
    htmlLang: 'ko',
    hreflang: 'ko',
    nativeLabel: '한국어',
    englishName: 'Korean',
    dateLocale: 'ko-KR',
    scriptFamily: 'cjk-kr',
    charsPerMinute: 500,
    wordsPerMinute: 500,
    usesSpaceWordCount: false,
    needsEditorialReview: true,
  },
  ru: {
    code: 'ru',
    htmlLang: 'ru',
    hreflang: 'ru',
    nativeLabel: 'Русский',
    englishName: 'Russian',
    dateLocale: 'ru-RU',
    scriptFamily: 'cyrillic',
    charsPerMinute: 950,
    wordsPerMinute: 185,
    usesSpaceWordCount: true,
    needsEditorialReview: true,
  },
  pt: {
    code: 'pt',
    htmlLang: 'pt-BR',
    hreflang: 'pt-BR',
    nativeLabel: 'Português (Brasil)',
    englishName: 'Brazilian Portuguese',
    dateLocale: 'pt-BR',
    scriptFamily: 'latin',
    charsPerMinute: 1000,
    wordsPerMinute: 205,
    usesSpaceWordCount: true,
    needsEditorialReview: true,
  },
  fr: {
    code: 'fr',
    htmlLang: 'fr',
    hreflang: 'fr',
    nativeLabel: 'Français',
    englishName: 'French',
    dateLocale: 'fr-FR',
    scriptFamily: 'latin',
    charsPerMinute: 1000,
    wordsPerMinute: 205,
    usesSpaceWordCount: true,
    needsEditorialReview: true,
  },
};

export function isLocaleCode(value: string | undefined): value is LocaleCode {
  return Boolean(value && (LOCALES as readonly string[]).includes(value));
}

export function resolveLocale(value: string | undefined): LocaleCode {
  return isLocaleCode(value) ? value : DEFAULT_LOCALE;
}

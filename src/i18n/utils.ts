import type { LocaleCode } from '../config/locales';
import type { SiteTranslations } from './translations/types';
import { en } from './translations/en';
import { ja } from './translations/ja';
import { zh } from './translations/zh';
import { ko } from './translations/ko';
import { ru } from './translations/ru';
import { pt } from './translations/pt';
import { fr } from './translations/fr';

const DICTIONARIES: Record<LocaleCode, SiteTranslations> = {
  en,
  ja,
  zh,
  ko,
  ru,
  pt,
  fr,
};

export function getTranslations(locale: LocaleCode): SiteTranslations {
  return DICTIONARIES[locale] ?? en;
}

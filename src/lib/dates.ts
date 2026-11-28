import { LOCALE_META, type LocaleCode } from '../config/locales';

export function formatLocalizedDate(date: Date | string, locale: LocaleCode): string {
  const parsed = typeof date === 'string' ? new Date(date) : date;
  if (Number.isNaN(parsed.getTime())) {
    return String(date);
  }
  return new Intl.DateTimeFormat(LOCALE_META[locale].dateLocale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(parsed);
}

import { LOCALE_META, type LocaleCode } from '../config/locales';

export function estimateReadingMinutes(rawBody: string, locale: LocaleCode): number {
  const meta = LOCALE_META[locale];
  const stripped = rawBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_\-|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!stripped) return 1;

  if (meta.usesSpaceWordCount) {
    const words = stripped.split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / meta.wordsPerMinute));
  }

  // Character-based estimation for Japanese, Simplified Chinese, and Korean
  const compactChars = stripped.replace(/\s+/g, '').length;
  return Math.max(1, Math.ceil(compactChars / meta.charsPerMinute));
}

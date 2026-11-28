import { getCollection, type CollectionEntry } from 'astro:content';
import type { LocaleCode } from '../config/locales';

export type LegalEntry = CollectionEntry<'legal'>;
export type LegalKey = LegalEntry['data']['legalKey'];

export async function getLegalDocument(
  locale: LocaleCode,
  legalKey: LegalKey,
): Promise<LegalEntry | undefined> {
  const all = await getCollection('legal');
  return all.find(
    (entry) => entry.data.locale === locale && entry.data.legalKey === legalKey,
  );
}

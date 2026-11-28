import { getCollection, type CollectionEntry } from 'astro:content';
import type { LocaleCode } from '../config/locales';

export type ProjectEntry = CollectionEntry<'projects'>;
export type LabEntry = CollectionEntry<'labs'>;

export async function getLocaleProjects(locale: LocaleCode): Promise<ProjectEntry[]> {
  const all = await getCollection('projects');
  return all
    .filter((entry) => entry.data.locale === locale)
    .sort((a, b) => a.data.order - b.data.order);
}

export async function getFeaturedProjects(locale: LocaleCode): Promise<ProjectEntry[]> {
  const projects = await getLocaleProjects(locale);
  return projects.filter((entry) => entry.data.featured);
}

export async function getProjectBySlug(
  locale: LocaleCode,
  slug: string,
): Promise<ProjectEntry | undefined> {
  const projects = await getLocaleProjects(locale);
  return projects.find((entry) => entry.data.slug === slug);
}

export async function getLocaleLabs(locale: LocaleCode): Promise<LabEntry[]> {
  const all = await getCollection('labs');
  return all
    .filter((entry) => entry.data.locale === locale)
    .sort((a, b) => a.data.order - b.data.order);
}

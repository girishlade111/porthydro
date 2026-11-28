export const SITE_CONFIG = {
  founderFullName: 'Girish Balaso Lade',
  founderDisplayName: 'Girish Lade',
  brandName: 'LadeStack',
  brandUrl: 'https://ladestack.in/',
  email: 'admin@ladestack.in',
  locationPublic: 'Pune, Maharashtra, India',
  configuredSiteUrl: import.meta.env.PUBLIC_SITE_URL || 'http://localhost:4321',
  isProductionDomainConfirmed:
    Boolean(import.meta.env.PUBLIC_SITE_URL) &&
    !String(import.meta.env.PUBLIC_SITE_URL).includes('localhost'),
  allowIndexing: import.meta.env.PUBLIC_ALLOW_INDEXING === 'true',
  previewDrafts:
    import.meta.env.PUBLIC_PREVIEW_DRAFTS === 'true' || import.meta.env.DEV,
} as const;

import type { StaticRouteKey } from '../../config/routes';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface SiteTranslations {
  meta: {
    siteName: string;
    defaultDescription: string;
    stagingNotice: string;
  };
  a11y: {
    skipToContent: string;
    mainNavLabel: string;
    mobileNavLabel: string;
    openMenu: string;
    closeMenu: string;
    breadcrumbLabel: string;
    languageSelectorLabel: string;
    themeSelectorLabel: string;
    themeLight: string;
    themeDark: string;
    themeSystem: string;
    externalLinkHint: string;
    copyCode: string;
    copiedCode: string;
    copyEmail: string;
    copiedEmail: string;
    tableOfContents: string;
    readingProgress: string;
  };
  nav: {
    home: string;
    about: string;
    ladestack: string;
    projects: string;
    labs: string;
    skills: string;
    services: string;
    process: string;
    blog: string;
    contact: string;
    faq: string;
  };
  footer: {
    personalHeading: string;
    personalBio: string;
    brandHeading: string;
    brandBio: string;
    navigationHeading: string;
    productsHeading: string;
    legalHeading: string;
    connectHeading: string;
    copyrightNote: string;
    editorialNote: string;
    legalLinks: Record<
      'privacy' | 'terms' | 'license' | 'cookies' | 'accessibility' | 'disclaimer',
      string
    >;
  };
  home: {
    pageTitle: string;
    pageDescription: string;
    hero: {
      eyebrow: string;
      headlineLine1: string;
      headlineSerif: string;
      headlineLine2: string;
      subheading: string;
      primaryCta: string;
      secondaryCta: string;
      metaLocation: string;
      metaRole: string;
      monogramCaption: string;
      scrollLabel: string;
    };
    intro: {
      eyebrow: string;
      heading: string;
      body1: string;
      body2: string;
      cta: string;
    };
    featured: {
      eyebrow: string;
      heading: string;
      subheading: string;
      viewProject: string;
      allProjects: string;
    };
    brandFeature: {
      eyebrow: string;
      heading: string;
      body1: string;
      body2: string;
      cta: string;
      pillars: Array<{ title: string; detail: string }>;
    };
    ecosystem: {
      eyebrow: string;
      heading: string;
      subheading: string;
      labsCta: string;
    };
    expertise: {
      eyebrow: string;
      heading: string;
      subheading: string;
      cta: string;
    };
    philosophy: {
      eyebrow: string;
      heading: string;
      cta: string;
      values: Array<{ code: string; title: string; description: string }>;
    };
    processPreview: {
      eyebrow: string;
      heading: string;
      cta: string;
      steps: Array<{ num: string; title: string; summary: string }>;
    };
    journal: {
      eyebrow: string;
      heading: string;
      subheading: string;
      readMore: string;
      allArticles: string;
      draftBanner: string;
      emptyNoticeTitle: string;
      emptyNoticeBody: string;
    };
    contactCta: {
      eyebrow: string;
      heading: string;
      body: string;
      emailLabel: string;
      contactPageCta: string;
    };
  };
  about: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    subNav: Array<{ routeKey: StaticRouteKey; label: string }>;
    sections: {
      identityTitle: string;
      identityItems: Array<{ label: string; value: string }>;
      storyTitle: string;
      storyParagraphs: string[];
      whyLadestackTitle: string;
      whyLadestackParagraphs: string[];
      visionTitle: string;
      visionStatement: string;
      visionBody: string;
      missionTitle: string;
      missionStatement: string;
      missionBody: string;
      designPhilTitle: string;
      designPhilBody: string;
      engPhilTitle: string;
      engPhilBody: string;
      futureTitle: string;
      futureBody: string;
    };
    educationPage: {
      pageTitle: string;
      pageDescription: string;
      heading: string;
      lead: string;
      formalTitle: string;
      stages: Array<{ stage: string; institution: string; field: string; status: string }>;
      selfDirectedTitle: string;
      selfDirectedBody: string;
      principlesTitle: string;
      principles: Array<{ title: string; body: string }>;
      accuracyNote: string;
    };
    journeyPage: {
      pageTitle: string;
      pageDescription: string;
      heading: string;
      lead: string;
      timeline: Array<{ stage: string; title: string; summary: string }>;
    };
    philosophyPage: {
      pageTitle: string;
      pageDescription: string;
      heading: string;
      lead: string;
      valuesTitle: string;
      values: Array<{ code: string; title: string; body: string }>;
    };
  };
  ladestack: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    subNav: Array<{ routeKey: StaticRouteKey; label: string }>;
    introTitle: string;
    introBody: string;
    problemTitle: string;
    problemBody: string;
    founderNoteTitle: string;
    founderNoteBody: string;
    audienceTitle: string;
    audiences: Array<{ group: string; detail: string }>;
    privacyNoteTitle: string;
    privacyNoteBody: string;
    visitBrand: string;
    visionPage: {
      pageTitle: string;
      pageDescription: string;
      heading: string;
      lead: string;
      visionStatement: string;
      visionDetail: string;
      missionStatement: string;
      missionDetail: string;
      valuesTitle: string;
    };
    ecosystemPage: {
      pageTitle: string;
      pageDescription: string;
      heading: string;
      lead: string;
      groups: Array<{ category: string; description: string; projectSlugs: string[] }>;
    };
    roadmapPage: {
      pageTitle: string;
      pageDescription: string;
      heading: string;
      lead: string;
      disclaimer: string;
      themes: Array<{ area: string; direction: string; boundary: string }>;
      labsCta: string;
    };
  };
  projects: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    searchPlaceholder: string;
    searchLabel: string;
    allCategories: string;
    allStatuses: string;
    clearFilters: string;
    emptyStateTitle: string;
    emptyStateBody: string;
    countLabel: string;
    viewCaseStudy: string;
    visitProduct: string;
    viewRepository: string;
    experimentalGroupTitle: string;
    experimentalGroupNote: string;
    detail: {
      roleLabel: string;
      categoryLabel: string;
      statusLabel: string;
      verificationLabel: string;
      problemTitle: string;
      audienceTitle: string;
      overviewTitle: string;
      useCasesTitle: string;
      proposedTag: string;
      documentedTag: string;
      functionalityTitle: string;
      architectureTitle: string;
      stackTitle: string;
      designTitle: string;
      privacyTitle: string;
      limitationsTitle: string;
      futureTitle: string;
      coverNote: string;
      relatedTitle: string;
      nextProject: string;
      backToProjects: string;
    };
  };
  labs: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    boundaryBanner: string;
    focusLabel: string;
    challengeLabel: string;
    boundariesLabel: string;
    techLabel: string;
    repoLabel: string;
  };
  skills: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    honestyNote: string;
    strengthsTitle: string;
    learningTitle: string;
    learningDisclaimer: string;
    groups: Array<{
      id: string;
      title: string;
      summary: string;
      strengthItems: string[];
      exploringItems: string[];
      relatedProjects: string[];
    }>;
  };
  services: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    boundaryNote: string;
    problemsLabel: string;
    capabilitiesLabel: string;
    examplesLabel: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
    areas: Array<{
      num: string;
      title: string;
      involves: string;
      problems: string;
      capabilities: string;
      examples: string;
    }>;
  };
  process: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    purposeLabel: string;
    considerationsLabel: string;
    steps: Array<{
      num: string;
      title: string;
      explanation: string;
      purpose: string;
      considerations: string;
    }>;
  };
  blog: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    searchPlaceholder: string;
    searchLabel: string;
    allCategories: string;
    sortNewest: string;
    sortOldest: string;
    featuredLabel: string;
    readingTimeSuffix: string;
    estimatedPrefix: string;
    publishedLabel: string;
    updatedLabel: string;
    authorRole: string;
    authorBio: string;
    relatedTitle: string;
    prevArticle: string;
    nextArticle: string;
    backToJournal: string;
    shareTitle: string;
    copyLink: string;
    copiedLink: string;
    draftNoticeTitle: string;
    draftNoticeBody: string;
    emptySearchTitle: string;
    emptySearchBody: string;
    categoryPagePrefix: string;
    tagPagePrefix: string;
    categories: Record<
      | 'development'
      | 'design'
      | 'engineering'
      | 'ai-tools'
      | 'privacy'
      | 'product-thinking'
      | 'documentation'
      | 'internationalization',
      string
    >;
  };
  contact: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    directHeading: string;
    emailLabel: string;
    locationLabel: string;
    profilesHeading: string;
    topicsHeading: string;
    topics: string[];
    composerHeading: string;
    composerDisclaimer: string;
    nameField: string;
    subjectField: string;
    topicField: string;
    messageField: string;
    openEmailClient: string;
    composerValidationError: string;
  };
  faq: {
    pageTitle: string;
    pageDescription: string;
    eyebrow: string;
    heading: string;
    lead: string;
    items: Array<{ question: string; answer: string }>;
  };
  legal: {
    eyebrow: string;
    effectiveLabel: string;
    updatedLabel: string;
    reviewBannerTitle: string;
    relatedHeading: string;
  };
  notFound: {
    pageTitle: string;
    eyebrow: string;
    heading: string;
    body: string;
    homeLink: string;
    projectsLink: string;
    blogLink: string;
  };
}

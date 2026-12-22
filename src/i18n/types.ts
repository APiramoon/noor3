export type Locale = "fa" | "en";

export type ProjectCategory = "utility" | "commercial" | "tracker" | "rooftop";

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    keywords: string;
  };
  common: {
    placeholderBadge: string;
    skipToContent: string;
    close: string;
    viewAll: string;
    learnMore: string;
    requestQuote: string;
    backToTop: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    switchLocaleLabel: string;
    unitMwp: string;
    unitProjects: string;
    unitYear: string;
    unitMW: string;
    unitTons: string;
    openMenu: string;
    closeMenu: string;
    coordinatesLabel: string;
    datumLabel: string;
  };
  brand: {
    wordmark: string;
    tagline: string;
    division: string;
    logoAriaLabel: string;
  };
  nav: {
    services: string;
    about: string;
    equipment: string;
    geography: string;
    projects: string;
    standards: string;
    contact: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    codeTag: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageCaption: string;
    imageAlt: string;
    telemetryLabel: string;
    telemetryValue: string;
    scrollPrompt: string;
  };
  metrics: {
    sectionLabel: string;
    items: {
      id: string;
      value: string;
      unit: string;
      label: string;
      note: string;
    }[];
  };
  services: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    specLabel: string;
    ctaLabel: string;
    items: {
      id: string;
      code: string;
      title: string;
      description: string;
      deliverable: string;
      tolerance: string;
      imageAlt: string;
    }[];
  };
  about: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    bodyParagraph1: string;
    bodyParagraph2: string;
    pullQuote: string;
    pullQuoteAttrib: string;
    imageCaption: string;
    imageAlt: string;
    phasesLabel: string;
    phases: {
      step: string;
      title: string;
      summary: string;
      duration: string;
    }[];
    kpiStrip: {
      value: string;
      label: string;
    }[];
  };
  equipment: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    schematicCaption: string;
    tableHeaders: {
      code: string;
      asset: string;
      spec: string;
      capacity: string;
      availability: string;
    };
    availableTag: string;
    mobilizingTag: string;
    items: {
      code: string;
      asset: string;
      spec: string;
      capacity: string;
      status: "available" | "mobilizing";
    }[];
    pilingNoteTitle: string;
    pilingNoteBody: string;
    personnelTitle: string;
    personnelItems: {
      role: string;
      count: string;
      cert: string;
    }[];
  };
  emergency: {
    eyebrow: string;
    title: string;
    description: string;
    hotlineLabel: string;
    responseWindow: string;
    responseValue: string;
    cta: string;
    secondaryCta: string;
  };
  geography: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    toggleProjects: string;
    toggleMwp: string;
    totalLabel: string;
    mapTitle: string;
    mapNote: string;
    tableHeaders: {
      region: string;
      corridor: string;
      projects: string;
      capacity: string;
    };
    regions: {
      id: string;
      name: string;
      corridor: string;
      status: string;
    }[];
  };
  standards: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    lcoeHighlightValue: string;
    lcoeHighlightLabel: string;
    lcoeHighlightNote: string;
    pillars: {
      id: string;
      code: string;
      title: string;
      metric: string;
      description: string;
    }[];
    certsLabel: string;
    certs: {
      code: string;
      title: string;
      scope: string;
    }[];
  };
  projects: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterRegionLabel: string;
    filterTypeLabel: string;
    categories: Record<ProjectCategory, string>;
    emptyState: string;
    viewDetails: string;
    drawer: {
      specsTitle: string;
      scopeTitle: string;
      location: string;
      capacity: string;
      year: string;
      mounting: string;
      modules: string;
      gridConnection: string;
      duration: string;
      status: string;
      coordinates: string;
      inquireSimilar: string;
    };
    items: Record<
      string,
      {
        title: string;
        regionName: string;
        mounting: string;
        scope: string[];
        summary: string;
        statusLabel: string;
        gridConnection: string;
      }
    >;
  };
  contact: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    emailLabel: string;
    phoneLabel: string;
    emergencyLabel: string;
    hqLabel: string;
    hqValue: string;
    hoursLabel: string;
    hoursValue: string;
    placeholderNotice: string;
    form: {
      fullName: string;
      fullNamePlaceholder: string;
      company: string;
      companyPlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      serviceScope: string;
      serviceScopeOptions: {
        value: string;
        label: string;
      }[];
      capacityMwp: string;
      capacityPlaceholder: string;
      location: string;
      locationPlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      validationErrorTitle: string;
      serverErrorTitle: string;
      serverErrorFallback: string;
      successTitle: string;
      successBody: string;
      referenceLabel: string;
      receivedAtLabel: string;
      sendAnother: string;
    };
    validation: {
      fullNameMin: string;
      companyMin: string;
      emailInvalid: string;
      phoneMin: string;
      serviceRequired: string;
      messageMin: string;
    };
  };
  footer: {
    description: string;
    columns: {
      company: string;
      services: string;
      compliance: string;
    };
    links: {
      services: string;
      about: string;
      equipment: string;
      geography: string;
      projects: string;
      standards: string;
      contact: string;
      emergency: string;
      piling: string;
      substructure: string;
      modules: string;
      civil: string;
    };
    complianceItems: string[];
    copyright: string;
    placeholderDisclaimer: string;
    logoDropHint: string;
  };
}

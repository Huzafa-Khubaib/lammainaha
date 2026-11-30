export type Locale = "ar" | "en";

export interface NavLink {
  href: string;
  label: string;
}

export interface Content {
  brand: string;
  tagline: string;
  nav: {
    links: NavLink[];
    login: string;
    cta: string;
    secondaryCta: string;
    openMenu: string;
    closeMenu: string;
    switchToEn: string;
    switchToAr: string;
    langEn: string;
    langAr: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    cta: string;
    secondaryCta: string;
    underInput: string;
    formTitle: string;
    form: {
      fullName: string;
      email: string;
      phone: string;
      phonePlaceholder: string;
      website: string;
      consent: string;
      submit: string;
      submitting: string;
      success: string;
      error: string;
      required: string;
    };
    mock: {
      inboxTitle: string;
      inboxStatus: string;
      messageIn: string;
      messageOut: string;
      notification: string;
      badgeCount: string;
      channelLabel: string;
    };
  };
  offers: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: { title: string; description: string; icon: string }[];
  };
  product: {
    title: string;
    subtitle: string;
    cta: string;
    steps: { title: string; description: string }[];
    pipeline: [string, string, string];
  };
  whyUs: {
    title: string;
    subtitle: string;
    cards: { title: string; description: string; icon: string }[];
  };
  sectors: {
    title: string;
    subtitle: string;
    items: { name: string; example: string; icon: string }[];
  };
  goodbye: {
    title: string;
    beforeLabel: string;
    afterLabel: string;
    before: string[];
    after: string[];
    cta: string;
    cancelNote: string;
  };
  featuresList: {
    title: string;
    subtitle: string;
    items: { title: string; description: string; icon: string }[];
  };
  integrations: {
    title: string;
    subtitle: string;
    countLabel: string;
  };
  comparison: {
    title: string;
    subtitle: string;
    headers: [string, string, string, string, string];
    rows: { feature: string; us: boolean; a: boolean; b: boolean; c: boolean }[];
  };
  calculator: {
    title: string;
    subtitle: string;
    employees: string;
    leads: string;
    dealValue: string;
    toolsCost: string;
    currency: string;
    results: {
      hoursSaved: string;
      toolsSavings: string;
      extraRevenue: string;
      monthlyReturn: string;
      yearlyRoi: string;
    };
    note: string;
  };
  security: {
    title: string;
    subtitle: string;
    badges: string[];
    disclaimer: string;
  };
  pricing: {
    title: string;
    subtitle: string;
    monthly: string;
    yearly: string;
    save: string;
    trial: string;
    perMonth: string;
    custom: string;
    cta: string;
    contact: string;
    priceNote: string;
    plans: {
      id: string;
      name: string;
      description: string;
      features: string[];
      highlighted?: boolean;
      badge?: string;
    }[];
  };
  testimonials: {
    title: string;
    subtitle: string;
    sampleNote: string;
    sampleTag: string;
    items: { quote: string; name: string; role: string; company: string }[];
    stats: { key: "companies" | "messages" | "satisfaction" | "salesGrowth"; label: string; suffix: string; prefix?: string }[];
  };
  partners: {
    title: string;
    logos: string[];
  };
  faq: {
    title: string;
    subtitle: string;
    allCategories: string;
    categories: string[];
    items: { q: string; a: string; category: string }[];
  };
  about: {
    title: string;
    body: string[];
    principles: { title: string; description: string }[];
    legalLinksTitle: string;
    legalLinks: { label: string; href: string }[];
  };
  finalCta: {
    title: string;
    subtitle: string;
    cta: string;
  };
  footer: {
    tagline: string;
    product: string;
    company: string;
    legal: string;
    productLinks: { label: string; href: string }[];
    companyLinks: { label: string; href: string }[];
    legalLinks: { label: string; href: string }[];
    copyright: string;
    social: { twitter: string; linkedin: string; instagram: string };
  };
  legal: {
    draftBanner: string;
    termsTitle: string;
    privacyTitle: string;
    backHome: string;
    contactLabel: string;
    terms: { id: string; title: string; body: string }[];
    privacy: { id: string; title: string; body: string }[];
  };
  common: {
    scrollTop: string;
    whatsapp: string;
    loading: string;
    themeLight: string;
    themeDark: string;
  };
}

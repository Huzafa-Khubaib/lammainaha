export type Locale = "ar" | "en";

export interface NavLink {
  href: string;
  label: string;
}

export interface Content {
  brand: string;
  nav: {
    links: NavLink[];
    login: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
    formTitle: string;
    form: {
      fullName: string;
      email: string;
      phone: string;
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
    bullets: string[];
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
    items: { name: string; icon: string }[];
  };
  goodbye: {
    title: string;
    subtitle: string;
    points: string[];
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
      extraCustomers: string;
      monthlyReturn: string;
      yearlyRoi: string;
    };
    note: string;
  };
  security: {
    title: string;
    subtitle: string;
    cards: { title: string; description: string }[];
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
    items: { quote: string; name: string; role: string; company: string }[];
    stats: { value: number; suffix: string; label: string; prefix?: string }[];
  };
  partners: {
    title: string;
    logos: string[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  about: {
    title: string;
    body: string[];
    termsTitle: string;
    terms: { id: string; title: string; body: string }[];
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
    links: { label: string; href: string }[];
    copyright: string;
  };
  common: {
    scrollTop: string;
    whatsapp: string;
    loading: string;
    themeLight: string;
    themeDark: string;
  };
}

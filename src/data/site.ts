/** Single source of truth for placeholders — replace before launch */
export const site = {
  name: "Lammainaha",
  /** Display name by locale — use this in UI */
  nameAr: "لمّناها",
  nameEn: "Lammainaha",
  domain: "Lammainaha.com",
  url: "https://lammainaha.com",
  tagline: {
    ar: "نظام ذكي لإدارة العملاء وأتمتة التسويق عبر واتساب",
    en: "Smart WhatsApp CRM & marketing automation",
  },
  email: "hello@lammainaha.com", // PLACEHOLDER
  phone: "+966 50 000 0000", // PLACEHOLDER
  whatsapp: "966500000000", // PLACEHOLDER — digits only for wa.me
  address: {
    ar: "الرياض، المملكة العربية السعودية", // PLACEHOLDER
    en: "Riyadh, Saudi Arabia", // PLACEHOLDER
  },
  social: {
    twitter: "https://twitter.com/lammainaha", // PLACEHOLDER
    linkedin: "https://linkedin.com/company/lammainaha", // PLACEHOLDER
    instagram: "https://instagram.com/lammainaha", // PLACEHOLDER
  },
  loginUrl: "#login", // PLACEHOLDER
  bookingUrl: "#book",
  pricing: {
    currencyDefault: "SAR" as const,
    currencies: ["PKR", "SAR", "USD"] as const,
    trialDays: 14,
    yearlyDiscount: 0.2,
    plans: {
      starter: { monthly: 99, yearly: 79 },
      growth: { monthly: 249, yearly: 199 },
      enterprise: null, // custom
    },
  },
  seo: {
    title: {
      ar: "لمّناها | واتساب CRM وأتمتة التسويق",
      en: "Lammainaha | WhatsApp CRM & Marketing Automation",
    },
    description: {
      ar: "منصة عربية لإدارة محادثات واتساب، أتمتة المتابعة، والحملات التسويقية في مكان واحد.",
      en: "Arabic-first WhatsApp CRM to manage conversations, automate follow-ups, and run marketing campaigns in one place.",
    },
  },
} as const;

export type Currency = (typeof site.pricing.currencies)[number];

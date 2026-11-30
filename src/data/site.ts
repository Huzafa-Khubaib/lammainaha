/** Single source of truth for placeholders — replace before launch */
export const site = {
  name: "Lammainaha",
  nameAr: "لمّناها",
  nameEn: "Lammainaha",
  domain: "Lammainaha.com",
  url: "https://lammainaha.com",
  tagline: {
    ar: "كل عملائك.. في مكان واحد",
    en: "Every customer. One place.",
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
    /** Approximate conversion rates from SAR — placeholders for display only */
    ratesFromSar: {
      SAR: 1,
      USD: 1 / 3.75,
      PKR: 75,
    },
    plans: {
      starter: { monthly: 99, yearly: 79 },
      growth: { monthly: 249, yearly: 199 },
      enterprise: null, // custom
    },
  },
  /** SAMPLE placeholders — replace with real figures before launch */
  stats: {
    companies: 40,
    messages: 120_000,
    satisfaction: 96,
    salesGrowth: 28,
  },
  seo: {
    title: {
      ar: "لمّناها | كل عملائك.. في مكان واحد",
      en: "Lammainaha | Every customer. One place.",
    },
    description: {
      ar: "لمّناها تجمع محادثات واتساب وعملاءك ومتابعاتك في لوحة واحدة، وتشتغل عنك وأنت نايم.",
      en: "Lammainaha brings WhatsApp chats, customers, and follow-ups into one board — working for you even while you sleep.",
    },
  },
} as const;

export type Currency = (typeof site.pricing.currencies)[number];

/** Convert a SAR list price into another display currency */
export function convertFromSar(amountSar: number, currency: Currency): number {
  const rate = site.pricing.ratesFromSar[currency];
  return amountSar * rate;
}

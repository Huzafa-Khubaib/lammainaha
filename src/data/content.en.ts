import type { Content } from "./types";

export const contentEn: Content = {
  brand: "Lammainaha",
  nav: {
    links: [
      { href: "#offers", label: "Features" },
      { href: "#sectors", label: "Sectors" },
      { href: "#pricing", label: "Pricing" },
      { href: "#faq", label: "FAQ" },
      { href: "#about", label: "About" },
    ],
    login: "Login",
    cta: "Book free consultation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    headline: "From chaos to automation",
    subheadline:
      "Lammainaha unifies WhatsApp conversations, your sales pipeline, and follow-up automation in one board — so no lead slips away.",
    cta: "Start free trial",
    formTitle: "Request a demo",
    form: {
      fullName: "Full name",
      email: "Email",
      phone: "Phone",
      website: "Website (optional)",
      consent: "I agree to receive SMS related to my demo request",
      submit: "Submit request",
      submitting: "Sending...",
      success: "Got it! We'll reach out shortly.",
      error: "Something went wrong. Please try again.",
      required: "This field is required",
    },
    mock: {
      inboxTitle: "Lammainaha Inbox",
      inboxStatus: "Online · team shared",
      messageIn: "Hi! I need a demo for our clinic.",
      messageOut: "Sure — I'll send times that work this week.",
      notification: "🔔 New lead assigned",
    },
  },
  offers: {
    eyebrow: "What Lammainaha offers",
    title: "Smart automation for chats and sales",
    subtitle:
      "Three pillars that turn WhatsApp from scattered chats into a structured growth engine.",
    cards: [
      {
        title: "Unified team inbox",
        description:
          "Assign conversations, hand off context, and track every lead without losing the thread.",
        icon: "inbox",
      },
      {
        title: "Follow-ups that never drop",
        description:
          "Scheduled sequences and smart replies that keep working after hours.",
        icon: "bot",
      },
      {
        title: "WhatsApp marketing campaigns",
        description:
          "Send targeted offers, measure engagement, and move interest into deals.",
        icon: "megaphone",
      },
    ],
  },
  product: {
    title: "Everything you need to manage customers & automate",
    subtitle:
      "From first message to closed deal — practical tools built for Arabic-speaking teams.",
    cta: "See how it works",
    bullets: [
      "Visual sales pipeline stages",
      "Arabic-ready message templates",
      "Real-time team alerts",
      "Daily performance reports",
    ],
    pipeline: ["New", "Follow-up", "Won"],
  },
  whyUs: {
    title: "Why customers choose us",
    subtitle: "Features designed to simplify daily ops and lift conversion.",
    cards: [
      {
        title: "Arabic-first UI",
        description: "Full RTL experience with bilingual support for your team.",
        icon: "languages",
      },
      {
        title: "Reply in seconds",
        description: "Welcome and qualify leads automatically so nobody waits.",
        icon: "zap",
      },
      {
        title: "Team collaboration",
        description: "Internal notes, assignments, and smooth handoffs.",
        icon: "users",
      },
      {
        title: "Clear measurement",
        description: "Know which messages and campaigns drive the best return.",
        icon: "bar-chart",
      },
      {
        title: "Ready integrations",
        description: "Connect your favorite tools without heavy custom builds.",
        icon: "puzzle",
      },
      {
        title: "Built to scale",
        description: "From solo operators to multi-department teams.",
        icon: "layers",
      },
      {
        title: "Security baked in",
        description: "Granular permissions and daily backups for your data.",
        icon: "shield",
      },
      {
        title: "Local support",
        description: "A team that understands your market and language.",
        icon: "headset",
      },
    ],
  },
  sectors: {
    title: "Sectors we serve",
    subtitle: "Flexible workflows that adapt to how each business sells.",
    items: [
      { name: "Clinics", icon: "stethoscope" },
      { name: "Schools", icon: "graduation-cap" },
      { name: "Companies", icon: "building" },
      { name: "Coaches", icon: "target" },
      { name: "Real estate", icon: "home" },
      { name: "E-commerce", icon: "shopping-bag" },
      { name: "Salons", icon: "scissors" },
      { name: "Car dealers", icon: "car" },
    ],
  },
  goodbye: {
    title: "Say goodbye to expensive, scattered software",
    subtitle:
      "Instead of juggling tools that don't talk to each other, run it all in Lammainaha.",
    points: [
      "One board instead of ten tabs",
      "Transparent pricing with no surprises",
      "Go live in days, not weeks",
      "Team onboarding included to start",
    ],
    cta: "Compare with your stack",
    cancelNote: "Cancel anytime — no long lock-in contracts.",
  },
  featuresList: {
    title: "A complete toolkit",
    subtitle: "Build the customer journey from landing page to closed deal.",
    items: [
      {
        title: "Websites & landing pages",
        description: "Fast capture pages wired straight into your chats.",
        icon: "layout",
      },
      {
        title: "CRM",
        description: "A full record for every customer — chats, deals, history.",
        icon: "contact",
      },
      {
        title: "Bookings & appointments",
        description: "Auto scheduling and reminders that cut no-shows.",
        icon: "calendar",
      },
      {
        title: "Follow-up automation",
        description: "Sequences based on behavior and pipeline stage.",
        icon: "workflow",
      },
      {
        title: "Marketing campaigns",
        description: "Organized broadcasts that respect WhatsApp limits.",
        icon: "send",
      },
      {
        title: "AI tools",
        description: "Reply suggestions and automatic conversation tagging.",
        icon: "sparkles",
      },
      {
        title: "Analytics",
        description: "Dashboards for replies, conversion, and team output.",
        icon: "pie-chart",
      },
      {
        title: "Email, forms & funnels",
        description: "Capture leads and nurture them through to close.",
        icon: "filter",
      },
    ],
  },
  integrations: {
    title: "50+ ready integrations",
    subtitle: "Connect WhatsApp to your daily stack without engineering pain.",
    countLabel: "50+ integrations",
  },
  comparison: {
    title: "Lammainaha vs generic alternatives",
    subtitle: "Transparent comparison with fictional competitors — rename later.",
    headers: ["Feature", "Lammainaha", "Competitor A", "Competitor B", "Competitor C"],
    rows: [
      { feature: "Full Arabic RTL interface", us: true, a: false, b: true, c: false },
      { feature: "Shared team inbox", us: true, a: true, b: true, c: false },
      { feature: "Multi-step follow-up automation", us: true, a: false, b: true, c: true },
      { feature: "Visual sales pipeline", us: true, a: true, b: false, c: false },
      { feature: "Structured WhatsApp campaigns", us: true, a: false, b: false, c: true },
      { feature: "Arabic analytics labels", us: true, a: false, b: false, c: false },
      { feature: "No-code ready integrations", us: true, a: true, b: false, c: true },
      { feature: "Fast local support", us: true, a: false, b: false, c: false },
    ],
  },
  calculator: {
    title: "Estimate your return",
    subtitle: "Move the sliders for a planning estimate of savings and upside.",
    employees: "Sales / support seats",
    leads: "Monthly leads",
    dealValue: "Average deal value",
    toolsCost: "Current tools cost / month",
    currency: "Currency",
    results: {
      hoursSaved: "Hours saved / month",
      toolsSavings: "Tools cost savings",
      extraRevenue: "Estimated extra revenue",
      extraCustomers: "Extra customers",
      monthlyReturn: "Total monthly return",
      yearlyRoi: "Estimated yearly ROI",
    },
    note: "Figures are planning estimates only — not a guarantee of results.",
  },
  security: {
    title: "Security & trust at the core",
    subtitle: "We protect your customer data like it were our own.",
    cards: [
      {
        title: "Data encryption",
        description: "Modern protection for data in transit and at rest.",
      },
      {
        title: "Daily backups",
        description: "Regular snapshots for fast recovery when needed.",
      },
      {
        title: "Privacy compliance",
        description: "Clear policies on how your data is used.",
      },
      {
        title: "Secure hosting",
        description: "Reliable infrastructure with continuous monitoring.",
      },
      {
        title: "Access control",
        description: "Role-based permissions for every team member.",
      },
      {
        title: "High uptime",
        description: "Availability monitoring to minimize interruptions.",
      },
    ],
  },
  pricing: {
    title: "Simple pricing that scales with you",
    subtitle: "Start lean and grow when you're ready.",
    monthly: "Monthly",
    yearly: "Yearly",
    save: "Save 20%",
    trial: "14-day free trial — no credit card required",
    perMonth: "/mo",
    custom: "Custom pricing",
    cta: "Start trial",
    contact: "Contact us",
    plans: [
      {
        id: "starter",
        name: "Starter",
        description: "For small teams getting organized.",
        features: [
          "1 shared inbox",
          "Up to 3 users",
          "Basic automation",
          "Monthly reports",
          "Email support",
        ],
      },
      {
        id: "growth",
        name: "Growth",
        description: "For teams ready to accelerate.",
        features: [
          "Multiple inboxes",
          "Up to 15 users",
          "Advanced automation + AI",
          "WhatsApp campaigns",
          "Full integrations",
          "Priority support",
        ],
        highlighted: true,
        badge: "Most popular",
      },
      {
        id: "enterprise",
        name: "Enterprise",
        description: "For organizations with custom needs.",
        features: [
          "Unlimited users",
          "Dedicated success manager",
          "SLA options",
          "Custom integrations",
          "On-site training",
          "Advanced security options",
        ],
      },
    ],
  },
  // SAMPLE – replace before launch
  testimonials: {
    title: "What customers say",
    subtitle: "Sample stories — replace with real testimonials before launch.",
    sampleNote: "Sample content only",
    items: [
      {
        quote:
          "We cut response time dramatically, and everyone knows who owns each lead.",
        name: "Sample Client A",
        role: "Sales Manager",
        company: "Sample Company",
      },
      {
        quote: "After-hours automation rescued deals we used to lose overnight.",
        name: "Sample Client B",
        role: "Clinic Owner",
        company: "Sample Clinic",
      },
      {
        quote: "One board instead of three systems — lower cost, less training.",
        name: "Sample Client C",
        role: "Founder",
        company: "Sample Store",
      },
      {
        quote: "WhatsApp campaigns finally feel organized and measurable.",
        name: "Sample Client D",
        role: "Marketing Lead",
        company: "Sample Realty",
      },
      {
        quote: "Arabic support made onboarding far smoother for our team.",
        name: "Sample Client E",
        role: "Ops Manager",
        company: "Sample School",
      },
      {
        quote: "From chaos to a clear pipeline in about two weeks.",
        name: "Sample Client F",
        role: "Business Coach",
        company: "Sample Consulting",
      },
    ],
    // SAMPLE – replace before launch
    stats: [
      { value: 500, suffix: "+", label: "Clients (sample)" },
      { value: 2, suffix: "M+", label: "Messages (sample)" },
      { value: 98, suffix: "%", label: "Satisfaction (sample)" },
      { value: 40, suffix: "%", label: "Sales lift (sample)", prefix: "+" },
    ],
  },
  partners: {
    title: "Partners & technologies we work with",
    logos: [
      "WhatsApp",
      "Meta",
      "Stripe",
      "Google",
      "Shopify",
      "Zapier",
      "Slack",
      "HubSpot",
    ],
  },
  faq: {
    title: "Frequently asked questions",
    subtitle: "Quick answers about WhatsApp CRM and automation.",
    items: [
      {
        q: "What is the WhatsApp Business API and how does Lammainaha use it?",
        a: "The WhatsApp Business API lets you send and receive messages at scale through an official channel. Lammainaha connects your account via an approved provider and surfaces every chat in one shared inbox for your team.",
      },
      {
        q: "Can multiple teammates reply at once?",
        a: "Yes. The shared inbox supports assignment, internal notes, and handoffs without losing conversation history.",
      },
      {
        q: "How do auto-replies and AI work?",
        a: "Set welcome rules, FAQ flows, and nurture sequences. AI suggestions help draft replies and classify intent — while your team stays in control.",
      },
      {
        q: "Do you offer analytics for teams and campaigns?",
        a: "You'll get metrics for response time, conversion, campaign performance, and per-seat activity to tighten operations.",
      },
      {
        q: "How are bulk campaigns sent safely?",
        a: "We guide you to approved templates, audience segmentation, and platform limits to reduce block risk and keep engagement healthy.",
      },
      {
        q: "Is my data secure?",
        a: "We use encryption in transit and at rest, role-based access, and regular backups. See the security section and privacy policy for details.",
      },
      {
        q: "Which integrations are available?",
        a: "Ready connectors for payments, commerce, sheets, and general automation tools. Custom integrations are available on Enterprise.",
      },
      {
        q: "Can I customize pipeline stages?",
        a: "Yes. Create stages that match your sales cycle and move cards with a simple drag-and-drop flow.",
      },
      {
        q: "What happens to messages after hours?",
        a: "Enable out-of-hours replies, schedule next-day follow-ups, or route urgent cases to a designated number.",
      },
      {
        q: "Does the product support Arabic and English?",
        a: "Yes. The UI is Arabic-first with an English toggle, and your team can work in either language.",
      },
      {
        q: "How long does setup take?",
        a: "Most teams start within days after connecting WhatsApp and importing core contacts. Onboarding help is included with the right plan.",
      },
      {
        q: "Can I cancel anytime?",
        a: "Yes. Subscriptions are flexible and can be cancelled per plan terms — no hidden long lock-ins.",
      },
    ],
  },
  about: {
    title: "About us",
    body: [
      "Lammainaha is an Arabic-first WhatsApp CRM and marketing automation platform. We believe local teams deserve modern tools in their language and market context.",
      "We help clinics, stores, agencies, and organizations turn everyday chats into a clear system for sales and follow-up — simply and transparently.",
    ],
    termsTitle: "Terms & Conditions",
    terms: [
      {
        id: "terms-use",
        title: "Terms of use",
        body: "By using Lammainaha you agree to these terms. You may not use the service for illegal purposes or spam. We may suspend accounts that violate WhatsApp policies or our terms. (Placeholder — replace with legal review before launch.)",
      },
      {
        id: "terms-privacy",
        title: "Privacy",
        body: "We collect data needed to deliver and improve the service. We do not sell personal data for third-party marketing. You may request access or deletion as applicable law allows. (Placeholder — replace with a full privacy policy.)",
      },
      {
        id: "terms-billing",
        title: "Billing & cancellation",
        body: "Subscriptions renew automatically unless cancelled before the cycle ends. Displayed prices are placeholders and may vary by region and currency. Free trials are subject to eligibility. (Placeholder text.)",
      },
      {
        id: "terms-liability",
        title: "Limitation of liability",
        body: "We aim for reliable service but do not guarantee specific business outcomes. Lammainaha is not liable for indirect damages arising from use of the platform. (Placeholder — consult your counsel.)",
      },
    ],
  },
  finalCta: {
    title: "Ready to turn conversations into growth?",
    subtitle: "Start your free trial or book a short consultation with our team.",
    cta: "Book free consultation",
  },
  footer: {
    tagline: "WhatsApp CRM & marketing automation for Arabic-speaking teams.",
    product: "Product",
    company: "Company",
    legal: "Legal",
    links: [
      { label: "Features", href: "#offers" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
      { label: "About", href: "#about" },
      { label: "Terms", href: "#terms" },
      { label: "Contact", href: "#book" },
    ],
    copyright: "© 2026 Lammainaha. All rights reserved.",
  },
  common: {
    scrollTop: "Back to top",
    whatsapp: "Chat on WhatsApp",
    loading: "Loading...",
    themeLight: "Light mode",
    themeDark: "Dark mode",
  },
};

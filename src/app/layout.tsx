import type { Metadata, Viewport } from "next";
import { Cairo, Inter } from "next/font/google";
import { Providers } from "@/components/Providers";
import { site } from "@/data/site";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.title.ar,
    template: `%s | ${site.name}`,
  },
  description: site.seo.description.ar,
  applicationName: site.name,
  keywords: [
    "WhatsApp CRM",
    "marketing automation",
    "Lammainaha",
    "لمّناها",
    "واتساب",
    "أتمتة التسويق",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    url: site.url,
    siteName: site.name,
    title: site.seo.title.ar,
    description: site.seo.description.ar,
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title.en,
    description: site.seo.description.en,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: site.url,
  },
  other: {
    google: "notranslate",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F6FB" },
    { media: "(prefers-color-scheme: dark)", color: "#07080F" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: site.nameAr,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  logo: `${site.url}/logo.svg`,
  sameAs: [site.social.twitter, site.social.linkedin, site.social.instagram],
  description: site.seo.description.en,
  slogan: site.tagline.en,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      translate="no"
      className={`notranslate ${cairo.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="notranslate min-h-screen bg-bg font-cairo antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("lammainaha-theme");if(t!=="light"&&t!=="dark")t="dark";var d=document.documentElement;d.dataset.theme=t;d.classList.add(t);d.style.colorScheme=t;}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

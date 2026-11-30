"use client";

import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { site } from "@/data/site";
import { useI18n } from "@/lib/i18n";

export function LegalDocument({ kind }: { kind: "terms" | "privacy" }) {
  const { t, locale } = useI18n();
  const legal = t.legal;
  const title = kind === "terms" ? legal.termsTitle : legal.privacyTitle;
  const sections = kind === "terms" ? legal.terms : legal.privacy;

  return (
    <>
      <Navbar />
      <main
      className="container-site section-pad max-w-3xl py-16 sm:py-24"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <p className="mb-6 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent-2">
        {legal.draftBanner}
      </p>
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="mt-3 text-sm text-muted">
        {legal.contactLabel}:{" "}
        <a href={`mailto:${site.email}`} className="underline underline-offset-2">
          {site.email}
        </a>
      </p>
      <div className="mt-10 space-y-8">
        {sections.map((section) => (
          <section key={section.id} id={section.id}>
            <h2 className="text-xl font-bold">{section.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{section.body}</p>
          </section>
        ))}
      </div>
      <Link href="/" className="mt-12 inline-block text-sm font-semibold text-primary-2 hover:underline">
        {legal.backHome}
      </Link>
    </main>
      <Footer />
    </>
  );
}

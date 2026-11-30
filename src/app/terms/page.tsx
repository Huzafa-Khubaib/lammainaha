import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { contentAr } from "@/data/content.ar";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: contentAr.legal.termsTitle,
  description: contentAr.legal.draftBanner,
  openGraph: {
    title: `${contentAr.legal.termsTitle} | ${site.nameAr}`,
    description: contentAr.legal.draftBanner,
  },
};

export default function TermsPage() {
  return <LegalDocument kind="terms" />;
}

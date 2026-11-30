import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { contentAr } from "@/data/content.ar";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: contentAr.legal.privacyTitle,
  description: contentAr.legal.draftBanner,
  openGraph: {
    title: `${contentAr.legal.privacyTitle} | ${site.nameAr}`,
    description: contentAr.legal.draftBanner,
  },
};

export default function PrivacyPage() {
  return <LegalDocument kind="privacy" />;
}

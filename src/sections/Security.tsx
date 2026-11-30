"use client";

import { Shield } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";

export function Security() {
  const { t } = useI18n();

  return (
    <SectionReveal id="security">
      <div className="container-site">
        <RevealItem className="mx-auto mb-12 max-w-2xl text-center">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.security.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.security.subtitle}</p>
        </RevealItem>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.security.badges.map((badge, i) => (
            <RevealItem key={`security-${i}`}>
              <article className="glass relative flex h-full flex-col items-center overflow-hidden rounded-2xl p-6 text-center">
                <div className="relative mb-4 inline-flex">
                  <span className="absolute inset-0 animate-pulse-ring rounded-full bg-primary/40" aria-hidden />
                  <span className="relative rounded-full bg-primary/20 p-3 text-primary-2">
                    <Shield className="h-6 w-6" />
                  </span>
                </div>
                <h3 className="font-semibold">{badge}</h3>
                <motion.div
                  className="pointer-events-none absolute -end-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl"
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  aria-hidden
                />
              </article>
            </RevealItem>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted sm:text-sm">
          {t.security.disclaimer}{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-text">
            {t.about.legalLinks.find((l) => l.href === "/privacy")?.label ?? "/privacy"}
          </a>
        </p>
      </div>
    </SectionReveal>
  );
}

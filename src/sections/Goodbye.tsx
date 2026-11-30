"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";

export function Goodbye() {
  const { t } = useI18n();

  return (
    <SectionReveal id="goodbye" className="bg-bg-soft/40">
      <div className="container-site">
        <div className="grad-border relative overflow-hidden rounded-2xl p-5 sm:rounded-3xl sm:p-8 md:p-12">
          <div className="pointer-events-none absolute inset-0 bg-grad-mesh opacity-60" aria-hidden />
          <div className="relative space-y-8">
            <RevealItem className="mx-auto max-w-2xl text-center">
              <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
                {t.goodbye.title}
              </AnimatedHeading>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row sm:gap-4">
                <MagneticButton href="#book" shimmer className="w-full sm:w-auto">
                  {t.goodbye.cta}
                </MagneticButton>
                <p className="text-sm text-muted">{t.goodbye.cancelNote}</p>
              </div>
            </RevealItem>

            <div className="grid gap-5 md:grid-cols-2 md:gap-6">
              <RevealItem className="min-w-0">
                <div className="glass h-full rounded-2xl p-5 sm:p-6">
                  <p className="mb-4 text-sm font-bold text-accent">{t.goodbye.beforeLabel}</p>
                  <ul className="space-y-3">
                    {t.goodbye.before.map((p) => (
                      <li key={p} className="flex items-start gap-3">
                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent/80" />
                        <span className="text-sm font-medium sm:text-base">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
              <RevealItem className="min-w-0">
                <div className="glass h-full rounded-2xl p-5 sm:p-6">
                  <p className="mb-4 text-sm font-bold text-primary-2">{t.goodbye.afterLabel}</p>
                  <ul className="space-y-3">
                    {t.goodbye.after.map((p) => (
                      <li key={p} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-2" />
                        <span className="text-sm font-medium sm:text-base">{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

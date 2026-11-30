"use client";

import { CheckCircle2 } from "lucide-react";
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
          <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-10">
            <RevealItem className="min-w-0">
              <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
                {t.goodbye.title}
              </AnimatedHeading>
              <p className="mt-4 text-sm text-muted sm:text-base">{t.goodbye.subtitle}</p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <MagneticButton href="#calculator" shimmer className="w-full sm:w-auto">
                  {t.goodbye.cta}
                </MagneticButton>
                <p className="text-center text-sm text-muted sm:text-start">{t.goodbye.cancelNote}</p>
              </div>
            </RevealItem>
            <RevealItem className="min-w-0">
              <ul className="space-y-3 sm:space-y-4">
                {t.goodbye.points.map((p) => (
                  <li
                    key={p}
                    className="glass flex items-start gap-3 rounded-xl p-3.5 sm:rounded-2xl sm:p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-2" />
                    <span className="text-sm font-medium sm:text-base">{p}</span>
                  </li>
                ))}
              </ul>
            </RevealItem>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

"use client";

import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";

export function Partners() {
  const { t } = useI18n();
  // Triple for seamless loop on wide screens
  const logos = [...t.partners.logos, ...t.partners.logos, ...t.partners.logos];

  return (
    <SectionReveal id="partners" className="bg-bg-soft/30 !py-16">
      <div className="container-site mb-8">
        <RevealItem className="text-center">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl">
            {t.partners.title}
          </AnimatedHeading>
        </RevealItem>
      </div>

      {/* dir=ltr keeps translateX marquee stable under page RTL */}
      <div className="relative overflow-hidden" dir="ltr">
        <div
          className="pointer-events-none absolute inset-y-0 start-0 z-10 w-16 bg-gradient-to-r from-bg-soft to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 end-0 z-10 w-16 bg-gradient-to-l from-bg-soft to-transparent"
          aria-hidden
        />
        <div className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused] sm:gap-8">
          {logos.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="glass flex h-16 w-36 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-muted"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

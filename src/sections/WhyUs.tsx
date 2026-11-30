"use client";

import { IconByName } from "@/components/IconMap";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { TiltCard } from "@/components/TiltCard";
import { useI18n } from "@/lib/i18n";

export function WhyUs() {
  const { t } = useI18n();

  return (
    <SectionReveal id="why" className="bg-bg-soft/30">
      <div className="container-site">
        <RevealItem className="mx-auto mb-12 max-w-2xl text-center">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.whyUs.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.whyUs.subtitle}</p>
        </RevealItem>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.whyUs.cards.map((card, i) => (
            <RevealItem key={`why-${i}`}>
              <TiltCard className="h-full !p-5">
                <IconByName name={card.icon} className="mb-3 h-6 w-6 text-primary-2" />
                <h3 className="mb-1.5 font-semibold">{card.title}</h3>
                <p className="text-sm text-muted">{card.description}</p>
              </TiltCard>
            </RevealItem>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

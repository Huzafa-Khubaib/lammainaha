"use client";

import { IconByName } from "@/components/IconMap";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { TiltCard } from "@/components/TiltCard";
import { useI18n } from "@/lib/i18n";

export function Offers() {
  const { t } = useI18n();

  return (
    <SectionReveal id="offers" className="bg-bg-soft/40">
      <div className="container-site">
        <RevealItem className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary-2">
            {t.offers.eyebrow}
          </p>
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.offers.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.offers.subtitle}</p>
        </RevealItem>

        <div className="grid gap-6 md:grid-cols-3">
          {t.offers.cards.map((card, i) => (
            <RevealItem key={`offer-${i}`}>
              <TiltCard className="h-full">
                <div className="mb-4 inline-flex rounded-xl bg-primary/20 p-3 text-primary-2">
                  <IconByName name={card.icon} className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{card.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{card.description}</p>
              </TiltCard>
            </RevealItem>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

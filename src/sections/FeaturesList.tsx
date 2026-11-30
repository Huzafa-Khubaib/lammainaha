"use client";

import { IconByName } from "@/components/IconMap";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";

export function FeaturesList() {
  const { t } = useI18n();

  return (
    <SectionReveal id="features">
      <div className="container-site">
        <RevealItem className="mx-auto mb-12 max-w-2xl text-center">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.featuresList.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.featuresList.subtitle}</p>
        </RevealItem>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.featuresList.items.map((item, i) => (
            <RevealItem key={`feature-${i}`}>
              <article className="glass h-full rounded-2xl p-5 transition hover:border-primary-2/30 hover:shadow-glow">
                <IconByName name={item.icon} className="mb-3 h-6 w-6 text-accent" />
                <h3 className="mb-1.5 font-semibold">{item.title}</h3>
                <p className="text-sm text-muted">{item.description}</p>
              </article>
            </RevealItem>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

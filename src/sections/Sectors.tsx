"use client";

import { motion } from "framer-motion";
import { IconByName } from "@/components/IconMap";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";

export function Sectors() {
  const { t } = useI18n();

  return (
    <SectionReveal id="sectors">
      <div className="container-site">
        <RevealItem className="mx-auto mb-12 max-w-2xl text-center">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.sectors.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.sectors.subtitle}</p>
        </RevealItem>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {t.sectors.items.map((item, i) => (
            <RevealItem key={`sector-${i}`}>
              <motion.button
                type="button"
                whileHover={{ y: -6, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="glass group flex w-full flex-col items-center gap-2 rounded-xl p-4 text-center shadow-card sm:gap-3 sm:rounded-2xl sm:p-6"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span className="rounded-2xl bg-primary/15 p-3 text-primary-2 transition group-hover:bg-grad-brand group-hover:text-on-brand">
                  <IconByName name={item.icon} className="h-7 w-7" />
                </span>
                <span className="text-sm font-semibold">{item.name}</span>
              </motion.button>
            </RevealItem>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

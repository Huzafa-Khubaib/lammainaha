"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconByName } from "@/components/IconMap";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Sectors() {
  const { t } = useI18n();
  const [active, setActive] = useState(0);

  return (
    <SectionReveal id="sectors">
      <div className="container-site">
        <RevealItem className="mx-auto mb-12 max-w-2xl text-center">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.sectors.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.sectors.subtitle}</p>
        </RevealItem>

        <div className="mb-6 flex flex-wrap justify-center gap-2">
          {t.sectors.items.map((item, i) => (
            <button
              key={`tab-${i}`}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition sm:text-sm",
                active === i
                  ? "bg-grad-brand text-on-brand shadow-glow"
                  : "glass text-muted hover:text-text"
              )}
            >
              <IconByName name={item.icon} className="h-4 w-4" />
              {item.name}
            </button>
          ))}
        </div>

        <RevealItem>
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="glass mx-auto max-w-2xl rounded-2xl p-6 text-center sm:p-8"
            >
              <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary-2">
                <IconByName name={t.sectors.items[active].icon} className="h-7 w-7" />
              </span>
              <h3 className="text-lg font-bold sm:text-xl">{t.sectors.items[active].name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {t.sectors.items[active].example}
              </p>
            </motion.div>
          </AnimatePresence>
        </RevealItem>
      </div>
    </SectionReveal>
  );
}

"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "@/components/MagneticButton";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";

export function Product() {
  const { t } = useI18n();

  return (
    <SectionReveal id="product">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <RevealItem className="min-w-0">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.product.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.product.subtitle}</p>
          <ol className="mt-6 space-y-4">
            {t.product.steps.map((step, i) => (
              <li key={step.title} className="flex items-start gap-3 text-sm">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary-2">
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold text-text">{step.title}</span>
                  <span className="mt-0.5 block text-muted">{step.description}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8">
            <MagneticButton href="#features" shimmer className="w-full sm:w-auto">
              {t.product.cta}
            </MagneticButton>
          </div>
        </RevealItem>

        <RevealItem className="min-w-0">
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rounded-3xl bg-grad-glow blur-2xl sm:-inset-6" aria-hidden />
            <motion.div
              className="glass relative overflow-hidden rounded-2xl p-3 shadow-card sm:rounded-3xl sm:p-5"
              whileHover={{ scale: 1.01 }}
            >
              <div className="mb-3 flex gap-2 sm:mb-4">
                <span className="h-2.5 w-2.5 rounded-full bg-accent/80 sm:h-3 sm:w-3" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent-2/80 sm:h-3 sm:w-3" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary-2/80 sm:h-3 sm:w-3" />
              </div>
              <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
                {t.product.pipeline.map((col, i) => (
                  <div key={`pipe-${i}`} className="min-w-0 space-y-1.5 sm:space-y-2">
                    <p className="truncate text-[9px] font-semibold tracking-wide text-muted sm:text-[10px] sm:uppercase sm:tracking-wider">
                      {col}
                    </p>
                    {[0, 1].map((n) => (
                      <motion.div
                        key={n}
                        className="rounded-lg bg-surface p-2 sm:rounded-xl sm:p-3"
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 * (i + n) }}
                        viewport={{ once: true }}
                      >
                        <div className="mb-1.5 h-1.5 w-2/3 rounded bg-primary/40 sm:mb-2 sm:h-2" />
                        <div className="h-1 w-full rounded bg-border sm:h-1.5" />
                      </motion.div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-3 h-16 rounded-xl bg-grad-brand/20 p-3 sm:mt-4 sm:h-24 sm:rounded-2xl sm:p-4">
                <div className="h-full w-full rounded-lg border border-dashed border-primary-2/30 sm:rounded-xl" />
              </div>
            </motion.div>
          </div>
        </RevealItem>
      </div>
    </SectionReveal>
  );
}

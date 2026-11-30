"use client";

import { Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { MagneticButton } from "@/components/MagneticButton";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { convertFromSar, site, type Currency } from "@/data/site";
import { useI18n } from "@/lib/i18n";
import { cn, formatMoney } from "@/lib/utils";

export function Pricing() {
  const { t, locale } = useI18n();
  const [yearly, setYearly] = useState(true);

  const priceFor = (id: string) => {
    const plans = site.pricing.plans;
    if (id === "enterprise") return null;
    const p = plans[id as "starter" | "growth"];
    if (!p) return null;
    return yearly ? p.yearly : p.monthly;
  };

  const otherCurrencies = site.pricing.currencies.filter(
    (c) => c !== site.pricing.currencyDefault
  ) as Currency[];

  return (
    <SectionReveal id="pricing" className="bg-bg-soft/30">
      <div className="container-site">
        <RevealItem className="mx-auto mb-8 max-w-2xl text-center">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.pricing.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.pricing.subtitle}</p>
          <p className="mt-2 text-xs text-primary-2 sm:text-sm">{t.pricing.trial}</p>
        </RevealItem>

        <RevealItem className="mb-10 flex justify-center">
          <div className="glass inline-flex items-center gap-1 rounded-full p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition",
                !yearly ? "bg-grad-brand text-on-brand" : "text-muted"
              )}
            >
              {t.pricing.monthly}
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition",
                yearly ? "bg-grad-brand text-on-brand" : "text-muted"
              )}
            >
              {t.pricing.yearly}
            </button>
          </div>
        </RevealItem>

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-3">
          {t.pricing.plans.map((plan) => {
            const price = priceFor(plan.id);
            return (
              <RevealItem
                key={plan.id}
                className={plan.highlighted ? "order-first lg:order-none" : undefined}
              >
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl p-5 sm:rounded-3xl sm:p-8",
                    plan.highlighted
                      ? "grad-border shadow-glow"
                      : "glass"
                  )}
                >
                  {plan.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-grad-brand px-3 py-1 text-xs font-bold text-on-brand">
                      {plan.badge}
                    </span>
                  )}
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p className="mt-1 text-sm text-muted">{plan.description}</p>
                  <div className="my-6 min-h-[3.5rem]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${plan.id}-${yearly}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                      >
                        {price == null ? (
                          <p className="text-3xl font-extrabold">{t.pricing.custom}</p>
                        ) : (
                          <>
                            <p className="text-3xl font-extrabold">
                              {formatMoney(price, site.pricing.currencyDefault, locale)}
                              <span className="text-base font-medium text-muted">
                                {t.pricing.perMonth}
                              </span>
                            </p>
                            <p className="mt-2 text-xs text-muted">
                              {otherCurrencies
                                .map(
                                  (c) =>
                                    `${formatMoney(convertFromSar(price, c), c, locale)}`
                                )
                                .join(" · ")}
                            </p>
                          </>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <ul className="mb-8 flex-1 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary-2" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <MagneticButton
                    href="#book"
                    variant={plan.highlighted ? "primary" : "secondary"}
                    shimmer={!!plan.highlighted}
                    className="w-full"
                  >
                    {price == null ? t.pricing.contact : t.pricing.cta}
                  </MagneticButton>
                </article>
              </RevealItem>
            );
          })}
        </div>
        <p className="mt-8 text-center text-xs text-muted">{t.pricing.priceNote}</p>
      </div>
    </SectionReveal>
  );
}

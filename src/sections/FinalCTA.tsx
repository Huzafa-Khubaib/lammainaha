"use client";

import { motion } from "framer-motion";
import { MagneticButton } from "@/components/MagneticButton";
import { RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";

export function FinalCTA() {
  const { t } = useI18n();

  return (
    <SectionReveal id="final-cta" className="!py-12 sm:!py-16">
      <div className="container-site">
        <RevealItem>
          <div className="relative overflow-hidden rounded-2xl p-[2px] sm:rounded-3xl">
            <motion.div
              className="absolute inset-0 bg-grad-brand"
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity }}
              style={{ backgroundSize: "200% 200%" }}
              aria-hidden
            />
            <div className="relative rounded-[0.9rem] bg-bg-soft px-4 py-10 text-center sm:rounded-[1.4rem] sm:px-12 sm:py-14">
              <div className="pointer-events-none absolute inset-0 bg-grad-mesh opacity-50" aria-hidden />
              <h2 className="relative text-2xl font-extrabold leading-snug sm:text-4xl lg:text-5xl">
                <span className="grad-text">{t.finalCta.title}</span>
              </h2>
              <p className="relative mx-auto mt-3 max-w-xl text-sm text-muted sm:mt-4 sm:text-base">
                {t.finalCta.subtitle}
              </p>
              <div className="relative mt-6 flex justify-center sm:mt-8">
                <MagneticButton
                  href="#book"
                  shimmer
                  className="w-full !px-6 !py-3.5 !text-sm sm:w-auto sm:!px-8 sm:!py-4 sm:!text-base"
                >
                  {t.finalCta.cta}
                </MagneticButton>
              </div>
            </div>
          </div>
        </RevealItem>
      </div>
    </SectionReveal>
  );
}

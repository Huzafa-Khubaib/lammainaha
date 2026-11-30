"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { Logo } from "@/components/Logo";
import { useI18n } from "@/lib/i18n";

const logos = [
  { name: "WhatsApp", color: "#25D366" },
  { name: "Meta", color: "#0082FB" },
  { name: "Stripe", color: "#635BFF" },
  { name: "Google", color: "#EA4335" },
  { name: "Shopify", color: "#96BF48" },
  { name: "Zapier", color: "#FF4A00" },
  { name: "Slack", color: "#E01E5A" },
  { name: "Sheets", color: "#0F9D58" },
];

export function Integrations() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [radius, setRadius] = useState(110);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 400) setRadius(88);
      else if (w < 640) setRadius(100);
      else setRadius(140);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <SectionReveal id="integrations" className="bg-bg-soft/30 overflow-hidden">
      <div className="container-site">
        <RevealItem className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.integrations.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.integrations.subtitle}</p>
        </RevealItem>

        <RevealItem className="relative mx-auto flex h-[280px] w-full max-w-[min(100%,28rem)] items-center justify-center sm:h-[340px] md:h-[380px]">
          <div className="absolute inset-0 rounded-full bg-grad-glow opacity-50 blur-2xl" aria-hidden />
          <div className="glass relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full shadow-glow sm:h-28 sm:w-28 md:h-32 md:w-32">
            <Logo markOnly />
            <span className="mt-1 max-w-[5.5rem] truncate px-1 text-center text-[9px] font-semibold text-primary-2 sm:text-[10px]">
              {t.integrations.countLabel}
            </span>
          </div>

          <motion.div
            className="absolute inset-[8%] rounded-full border border-border/60 sm:inset-[12%]"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          >
            {logos.map((logo, i) => {
              const angle = (i / logos.length) * 360;
              return (
                <div
                  key={logo.name}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    transform: `rotate(${angle}deg) translate(0, -50%) translateY(-${radius}px) rotate(-${angle}deg)`,
                  }}
                >
                  <motion.div
                    className="glass flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-xl shadow-card sm:h-14 sm:w-14 sm:rounded-2xl"
                    animate={reduce ? undefined : { rotate: -360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    title={logo.name}
                  >
                    <span
                      className="text-[9px] font-bold sm:text-[10px]"
                      style={{ color: logo.color }}
                    >
                      {logo.name.slice(0, 2)}
                    </span>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </RevealItem>

        {/* Mobile-friendly fallback grid under orbit */}
        <div className="mt-8 grid grid-cols-4 gap-2 sm:hidden">
          {logos.map((logo) => (
            <div
              key={`m-${logo.name}`}
              className="glass flex items-center justify-center rounded-xl py-3 text-[10px] font-bold"
              style={{ color: logo.color }}
            >
              {logo.name}
            </div>
          ))}
        </div>
      </div>
    </SectionReveal>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useMemo, useState } from "react";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function FAQ() {
  const { t } = useI18n();
  const [category, setCategory] = useState<string | "all">("all");
  const [open, setOpen] = useState<number | null>(0);

  const items = useMemo(() => {
    if (category === "all") return t.faq.items;
    return t.faq.items.filter((item) => item.category === category);
  }, [category, t.faq.items]);

  return (
    <SectionReveal id="faq">
      <div className="container-site max-w-3xl">
        <RevealItem className="mb-8 text-center">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.faq.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.faq.subtitle}</p>
        </RevealItem>

        <RevealItem className="mb-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setOpen(0);
            }}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-semibold",
              category === "all" ? "bg-grad-brand text-on-brand" : "glass text-muted"
            )}
          >
            {t.faq.allCategories}
          </button>
          {t.faq.categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setOpen(0);
              }}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-semibold",
                category === cat ? "bg-grad-brand text-on-brand" : "glass text-muted"
              )}
            >
              {cat}
            </button>
          ))}
        </RevealItem>

        <div className="space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <RevealItem key={`${item.category}-${item.q}`}>
                <div className="glass overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-start text-sm font-semibold sm:gap-4 sm:px-5 sm:py-4 sm:text-base"
                  >
                    <span className="min-w-0">
                      <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wide text-primary-2">
                        {item.category}
                      </span>
                      {item.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-muted transition-transform",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </RevealItem>
            );
          })}
        </div>
      </div>
    </SectionReveal>
  );
}

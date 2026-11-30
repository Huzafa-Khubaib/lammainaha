"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function About() {
  const { t } = useI18n();
  const [open, setOpen] = useState<string | null>(t.about.terms[0]?.id ?? null);

  return (
    <SectionReveal id="about" className="bg-bg-soft/40">
      <div className="container-site grid gap-12 lg:grid-cols-2">
        <RevealItem>
          <AnimatedHeading className="text-3xl font-bold sm:text-4xl">
            {t.about.title}
          </AnimatedHeading>
          <div className="mt-6 space-y-4 text-muted leading-relaxed">
            {t.about.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </RevealItem>

        <RevealItem>
          <div id="terms">
          <h3 className="mb-4 text-2xl font-bold">{t.about.termsTitle}</h3>
          <nav className="mb-4 flex flex-wrap gap-2" aria-label="Terms sections">
            {t.about.terms.map((term) => (
              <a
                key={term.id}
                href={`#${term.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(term.id);
                  document.getElementById(term.id)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                }}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold",
                  open === term.id ? "bg-grad-brand text-on-brand" : "glass text-muted"
                )}
              >
                {term.title}
              </a>
            ))}
          </nav>
          <div className="space-y-3">
            {t.about.terms.map((term) => {
              const isOpen = open === term.id;
              return (
                <div key={term.id} id={term.id} className="glass overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    className="w-full px-5 py-4 text-start font-semibold"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : term.id)}
                  >
                    {term.title}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted">
                          {term.body}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
          </div>
        </RevealItem>
      </div>
    </SectionReveal>
  );
}

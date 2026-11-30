"use client";

import { Check, X } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function Cell({ ok, highlight }: { ok: boolean; highlight?: boolean }) {
  return (
    <td className={cn("px-2 py-3 text-center sm:px-4", highlight && "bg-primary/10")}>
      <motion.span
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        className={cn(
          "inline-flex h-6 w-6 items-center justify-center rounded-full sm:h-7 sm:w-7",
          ok ? "bg-primary/25 text-primary-2" : "bg-surface text-muted"
        )}
      >
        {ok ? <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
      </motion.span>
    </td>
  );
}

export function Comparison() {
  const { t, locale } = useI18n();

  return (
    <SectionReveal id="comparison">
      <div className="container-site">
        <RevealItem className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.comparison.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.comparison.subtitle}</p>
          <p className="mt-2 text-xs text-muted/80 sm:hidden">
            {locale === "ar" ? "← اسحب للمقارنة →" : "← Swipe to compare →"}
          </p>
        </RevealItem>

        <RevealItem>
          <div className="touch-scroll -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <div className="overflow-hidden rounded-2xl border border-border">
              <table className="w-full min-w-[560px] border-collapse text-xs sm:min-w-[640px] sm:text-sm">
                <thead>
                  <tr className="bg-surface/80 text-muted">
                    {t.comparison.headers.map((h, i) => (
                      <th
                        key={h}
                        className={cn(
                          "whitespace-nowrap px-2 py-3 font-semibold sm:px-4 sm:py-4",
                          i === 0 ? "text-start" : "text-center",
                          i === 1 && "bg-primary/15 text-primary-2"
                        )}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.comparison.rows.map((row, idx) => (
                    <motion.tr
                      key={row.feature}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.06 }}
                      className="border-t border-border"
                    >
                      <td className="max-w-[140px] px-2 py-3 text-start font-medium sm:max-w-none sm:px-4">
                        {row.feature}
                      </td>
                      <Cell ok={row.us} highlight />
                      <Cell ok={row.a} />
                      <Cell ok={row.b} />
                      <Cell ok={row.c} />
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </RevealItem>
      </div>
    </SectionReveal>
  );
}

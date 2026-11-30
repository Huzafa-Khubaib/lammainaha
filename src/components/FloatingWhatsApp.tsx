"use client";

import { MessageCircle, ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { useI18n } from "@/lib/i18n";

export function FloatingActions() {
  const { t } = useI18n();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed z-[9000] flex flex-col items-center gap-2.5 sm:gap-3"
      style={{
        bottom: "max(1rem, env(safe-area-inset-bottom))",
        insetInlineEnd: "max(0.75rem, env(safe-area-inset-right))",
      }}
    >
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            type="button"
            aria-label={t.common.scrollTop}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="glass flex h-10 w-10 items-center justify-center rounded-full text-text shadow-card sm:h-11 sm:w-11"
          >
            <ArrowUp className="h-4 w-4 sm:h-5 sm:w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={`https://wa.me/${site.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.common.whatsapp}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg sm:h-14 sm:w-14"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]" aria-hidden />
        <MessageCircle className="relative h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </div>
  );
}

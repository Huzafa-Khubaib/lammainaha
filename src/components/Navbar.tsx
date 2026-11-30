"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { MagneticButton } from "./MagneticButton";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { t, locale, toggleLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[8000] transition-all duration-300",
        scrolled || open ? "glass border-b border-border py-3" : "bg-transparent py-4 sm:py-5"
      )}
      style={{ paddingTop: "max(0.75rem, env(safe-area-inset-top))" }}
    >
      <div className="container-site flex items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6 md:px-8 lg:px-12">
        <Logo className="min-w-0" />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {t.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-surface hover:text-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <button
            type="button"
            onClick={toggleLocale}
            className="rounded-lg border border-border px-3 py-2 text-xs font-semibold tracking-wide text-muted hover:text-text"
            aria-label={locale === "ar" ? t.nav.switchToEn : t.nav.switchToAr}
            title={locale === "ar" ? t.nav.langEn : t.nav.langAr}
          >
            {locale === "ar" ? t.nav.langEn : t.nav.langAr}
          </button>
          <MagneticButton href={site.loginUrl} variant="ghost" className="!px-3 !py-2">
            {t.nav.login}
          </MagneticButton>
          <MagneticButton href="#book" shimmer className="!px-4 !py-2.5">
            {t.nav.cta}
          </MagneticButton>
        </div>

        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="glass rounded-xl p-2.5"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass max-h-[min(80vh,560px)] overflow-y-auto border-t border-border lg:hidden"
          >
            <div className="container-site flex flex-col gap-1 px-4 py-4 sm:px-6">
              {t.nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3.5 text-base text-text hover:bg-surface"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={toggleLocale}
                  className="rounded-xl border border-border px-4 py-3 text-sm font-semibold"
                >
                  {locale === "ar" ? t.nav.langEn : t.nav.langAr}
                </button>
                <a
                  href={site.loginUrl}
                  className="rounded-xl px-4 py-3 text-center text-muted"
                  onClick={() => setOpen(false)}
                >
                  {t.nav.login}
                </a>
                <a
                  href="#book"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-grad-brand px-4 py-3.5 text-center font-semibold text-on-brand sm:flex-1"
                >
                  {t.nav.cta}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

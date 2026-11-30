"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { contentAr } from "@/data/content.ar";
import { contentEn } from "@/data/content.en";
import type { Content, Locale } from "@/data/types";

interface I18nContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  t: Content;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = "lammainaha-locale";

export function I18nProvider({
  children,
  defaultLocale = "ar",
}: {
  children: ReactNode;
  defaultLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved === "ar" || saved === "en") setLocaleState(saved);
    } catch {
      /* ignore */
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "ar" ? "en" : "ar");
  }, [locale, setLocale]);

  const dir: "rtl" | "ltr" = locale === "ar" ? "rtl" : "ltr";
  const t = locale === "ar" ? contentAr : contentEn;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = dir;
    root.setAttribute("translate", "no");
    document.body.classList.toggle("font-cairo", locale === "ar");
    document.body.classList.toggle("font-inter", locale === "en");
    // Discourage browser auto-translate from mangling Arabic UI
    root.classList.add("notranslate");
  }, [locale, dir]);

  const value = useMemo(
    () => ({ locale, dir, t, setLocale, toggleLocale }),
    [locale, dir, t, setLocale, toggleLocale]
  );

  return (
    <I18nContext.Provider value={value}>
      <div lang={locale} dir={dir} className="min-h-screen" translate="no">
        {children}
      </div>
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}

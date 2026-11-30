"use client";

import type { ReactNode } from "react";
import { I18nProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";
import { CustomCursor } from "./CustomCursor";
import { FloatingActions } from "./FloatingWhatsApp";
import { Preloader } from "./Preloader";
import { ScrollProgress } from "./ScrollProgress";
import { SmoothScroll } from "./SmoothScroll";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider defaultTheme="dark">
      <I18nProvider defaultLocale="ar">
        <Preloader />
        <SmoothScroll />
        <ScrollProgress />
        <CustomCursor />
        {children}
        <FloatingActions />
        <div className="grain" aria-hidden />
      </I18nProvider>
    </ThemeProvider>
  );
}

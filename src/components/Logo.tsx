"use client";

import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Logo({ className, markOnly }: { className?: string; markOnly?: boolean }) {
  const { t, locale } = useI18n();
  const name = t.brand;

  return (
    <a
      href="#top"
      className={cn("inline-flex max-w-full items-center gap-2 sm:gap-2.5", className)}
      aria-label={name}
    >
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-grad-brand shadow-glow sm:h-9 sm:w-9">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-on-brand sm:h-5 sm:w-5" fill="none" aria-hidden>
          <path
            d="M4 7.5C4 5.57 5.57 4 7.5 4H12v4.5A2.5 2.5 0 0 0 14.5 11H19v5.5c0 1.93-1.57 3.5-3.5 3.5H7.5A3.5 3.5 0 0 1 4 16.5v-9Z"
            fill="currentColor"
            opacity="0.9"
          />
          <circle cx="16.5" cy="7.5" r="2.5" fill="currentColor" />
        </svg>
      </span>
      {!markOnly && (
        <span
          className={cn(
            "truncate text-base font-bold tracking-tight text-text sm:text-lg",
            locale === "ar" && "font-cairo"
          )}
        >
          {name}
        </span>
      )}
    </a>
  );
}

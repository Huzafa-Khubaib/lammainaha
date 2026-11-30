"use client";

import { site } from "@/data/site";
import { useI18n } from "@/lib/i18n";
import { Logo } from "./Logo";

function SocialIcon({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="glass rounded-lg p-2 text-muted hover:text-text"
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

export function Footer() {
  const { t, locale } = useI18n();

  return (
    <footer className="border-t border-border bg-bg-soft">
      <div className="container-site section-pad !pb-28 !pt-12 sm:!pb-14 sm:!pt-14">
        <div className="grid gap-8 sm:gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="max-w-xs text-sm text-muted">{t.footer.tagline}</p>
            <div className="flex gap-3">
              <SocialIcon label={t.footer.social.twitter} href={site.social.twitter}>
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
                </svg>
              </SocialIcon>
              <SocialIcon label={t.footer.social.linkedin} href={site.social.linkedin}>
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.8v2h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.6c0-1.57-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.5V23h-4V8.5z" />
                </svg>
              </SocialIcon>
              <SocialIcon label={t.footer.social.instagram} href={site.social.instagram}>
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zm0 1.8c-3.15 0-3.52.01-4.76.07-2.24.1-3.28 1.14-3.38 3.38-.06 1.24-.07 1.61-.07 4.76s.01 3.52.07 4.76c.1 2.23 1.14 3.28 3.38 3.38 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c2.23-.1 3.28-1.15 3.38-3.38.06-1.24.07-1.61.07-4.76s-.01-3.52-.07-4.76c-.1-2.24-1.15-3.28-3.38-3.38-1.24-.06-1.61-.07-4.76-.07zm0 3.06a5.18 5.18 0 1 1 0 10.36 5.18 5.18 0 0 1 0-10.36zm0 1.8a3.38 3.38 0 1 0 0 6.76 3.38 3.38 0 0 0 0-6.76zm5.4-2.1a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-text">{t.footer.product}</h3>
            <ul className="space-y-2 text-sm text-muted">
              {t.footer.productLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-text">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold text-text">{t.footer.company}</h3>
            <ul className="space-y-2 text-sm text-muted">
              {t.footer.companyLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-text">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 text-sm text-muted">
            <h3 className="mb-3 text-sm font-semibold text-text">{t.footer.legal}</h3>
            <ul className="mb-4 space-y-2">
              {t.footer.legalLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-text">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <p>{site.email}</p>
            <p dir="ltr">{site.phone}</p>
            <p>{locale === "ar" ? site.address.ar : site.address.en}</p>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-xs text-muted">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
}

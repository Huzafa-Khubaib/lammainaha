"use client";

import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { useI18n } from "@/lib/i18n";

export function About() {
  const { t } = useI18n();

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
          <div className="mt-8">
            <p className="mb-3 text-sm font-semibold text-text">{t.about.legalLinksTitle}</p>
            <div className="flex flex-wrap gap-3">
              {t.about.legalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full glass px-4 py-2 text-sm text-muted hover:text-text"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </RevealItem>

        <RevealItem>
          <ul className="space-y-4">
            {t.about.principles.map((principle) => (
              <li key={principle.title} className="glass rounded-2xl p-5 sm:p-6">
                <h3 className="font-bold text-text">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{principle.description}</p>
              </li>
            ))}
          </ul>
        </RevealItem>
      </div>
    </SectionReveal>
  );
}

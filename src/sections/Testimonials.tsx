"use client";

import { CountUp } from "@/components/CountUp";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { site } from "@/data/site";
import { useI18n } from "@/lib/i18n";

function MarqueeRow({
  items,
  reverse,
}: {
  items: { quote: string; name: string; role: string; company: string }[];
  reverse?: boolean;
}) {
  const doubled = [...items, ...items, ...items];
  return (
    // Force LTR so CSS translateX marquee works the same in Arabic RTL pages
    <div className="group relative overflow-hidden" dir="ltr">
      <div
        className={`flex w-max gap-4 ${
          reverse ? "animate-marquee-rtl" : "animate-marquee"
        } group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((item, i) => (
          <article
            key={`${item.name}-${i}`}
            className="glass w-[260px] shrink-0 rounded-2xl p-4 text-start sm:w-[320px] sm:p-5 md:w-[380px]"
            dir="auto"
          >
            {/* SAMPLE – replace before launch */}
            <p className="mb-4 text-sm leading-relaxed text-muted">&ldquo;{item.quote}&rdquo;</p>
            <div>
              <p className="text-sm font-semibold">{item.name}</p>
              <p className="text-xs text-muted">
                {item.role} · {item.company}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  const { t } = useI18n();
  const mid = Math.ceil(t.testimonials.items.length / 2);
  const row1 = t.testimonials.items.slice(0, mid);
  const row2 = t.testimonials.items.slice(mid);

  return (
    <SectionReveal id="testimonials" className="!px-0">
      <div className="container-site mb-10 px-4 sm:px-6 md:px-8 lg:px-12">
        <RevealItem className="mx-auto max-w-2xl text-center">
          <AnimatedHeading className="text-3xl font-bold sm:text-4xl">
            {t.testimonials.title}
          </AnimatedHeading>
          <p className="mt-4 text-muted">{t.testimonials.subtitle}</p>
          <p className="mt-2 text-xs uppercase tracking-wider text-accent-2">
            {t.testimonials.sampleNote}
          </p>
        </RevealItem>
      </div>

      {/* SAMPLE – replace before launch */}
      <div className="space-y-4">
        <MarqueeRow items={row1} />
        {row2.length > 0 && <MarqueeRow items={row2} reverse />}
      </div>

      <div className="container-site mt-14 grid gap-4 px-4 sm:grid-cols-2 sm:px-6 md:px-8 lg:grid-cols-4 lg:px-12">
        {/* SAMPLE – replace before launch */}
        {t.testimonials.stats.map((stat) => {
          const value = site.stats[stat.key];
          return (
            <RevealItem key={`stat-${stat.key}`}>
              <div className="glass rounded-2xl p-6 text-center">
                <p className="text-3xl font-extrabold">
                  {stat.prefix}
                  <CountUp value={value} />
                  {stat.suffix}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {stat.label}{" "}
                  <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent-2">
                    {t.testimonials.sampleTag}
                  </span>
                </p>
              </div>
            </RevealItem>
          );
        })}
      </div>
    </SectionReveal>
  );
}

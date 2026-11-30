"use client";

import { useMemo, useState } from "react";
import { CountUp } from "@/components/CountUp";
import { AnimatedHeading, RevealItem, SectionReveal } from "@/components/SectionReveal";
import { site, type Currency } from "@/data/site";
import { useI18n } from "@/lib/i18n";
import { formatMoney } from "@/lib/utils";

export function Calculator() {
  const { t, locale } = useI18n();
  const [employees, setEmployees] = useState(5);
  const [leads, setLeads] = useState(200);
  const [dealValue, setDealValue] = useState(1500);
  const [toolsCost, setToolsCost] = useState(400);
  const [currency, setCurrency] = useState<Currency>(site.pricing.currencyDefault);

  const results = useMemo(() => {
    const hoursSaved = employees * 12 + leads * 0.05;
    const toolsSavings = Math.max(0, toolsCost * 0.35);
    const conversionLift = 0.08;
    const extraCustomers = Math.round(leads * conversionLift);
    const extraRevenue = extraCustomers * dealValue * 0.35;
    const monthlyReturn = toolsSavings + extraRevenue * 0.15 + hoursSaved * 25;
    const yearlyRoi = monthlyReturn * 12;
    return { hoursSaved, toolsSavings, extraRevenue, extraCustomers, monthlyReturn, yearlyRoi };
  }, [employees, leads, dealValue, toolsCost]);

  const money = (n: number) => formatMoney(n, currency, locale);

  return (
    <SectionReveal id="calculator" className="bg-bg-soft/40">
      <div className="container-site">
        <RevealItem className="mx-auto mb-10 max-w-2xl text-center">
          <AnimatedHeading className="text-2xl font-bold sm:text-3xl md:text-4xl">
            {t.calculator.title}
          </AnimatedHeading>
          <p className="mt-4 text-sm text-muted sm:text-base">{t.calculator.subtitle}</p>
        </RevealItem>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <RevealItem className="glass space-y-5 rounded-2xl p-4 sm:space-y-6 sm:rounded-3xl sm:p-8">
            <label className="block space-y-2 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="min-w-0 flex-1">{t.calculator.employees}</span>
                <span className="font-semibold text-primary-2">{employees}</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={employees}
                onChange={(e) => setEmployees(+e.target.value)}
                className="w-full accent-[var(--primary)]"
              />
            </label>
            <label className="block space-y-2 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="min-w-0 flex-1">{t.calculator.leads}</span>
                <span className="shrink-0 font-semibold text-primary-2">{leads}</span>
              </div>
              <input
                type="range"
                min={20}
                max={2000}
                step={10}
                value={leads}
                onChange={(e) => setLeads(+e.target.value)}
                className="w-full accent-[var(--primary)]"
              />
            </label>
            <label className="block space-y-2 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="min-w-0 flex-1">{t.calculator.dealValue}</span>
                <span className="shrink-0 font-semibold text-primary-2">{money(dealValue)}</span>
              </div>
              <input
                type="range"
                min={100}
                max={20000}
                step={100}
                value={dealValue}
                onChange={(e) => setDealValue(+e.target.value)}
                className="w-full accent-[var(--primary)]"
              />
            </label>
            <label className="block space-y-2 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="min-w-0 flex-1">{t.calculator.toolsCost}</span>
                <span className="shrink-0 font-semibold text-primary-2">{money(toolsCost)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={3000}
                step={50}
                value={toolsCost}
                onChange={(e) => setToolsCost(+e.target.value)}
                className="w-full accent-[var(--primary)]"
              />
            </label>
            <div>
              <p className="mb-2 text-sm">{t.calculator.currency}</p>
              <div className="flex gap-2">
                {site.pricing.currencies.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCurrency(c)}
                    className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                      currency === c
                        ? "bg-grad-brand text-on-brand"
                        : "glass text-muted"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </RevealItem>

          <RevealItem className="grid gap-4 sm:grid-cols-2">
            {(
              [
                ["hoursSaved", results.hoursSaved, false],
                ["toolsSavings", results.toolsSavings, true],
                ["extraRevenue", results.extraRevenue, true],
                ["extraCustomers", results.extraCustomers, false],
                ["monthlyReturn", results.monthlyReturn, true],
                ["yearlyRoi", results.yearlyRoi, true],
              ] as const
            ).map(([key, value, isMoney]) => (
              <div key={key} className="glass rounded-xl p-4 sm:rounded-2xl sm:p-5">
                <p className="mb-2 text-[11px] leading-snug text-muted sm:text-xs">{t.calculator.results[key]}</p>
                <p className="text-xl font-bold text-text sm:text-2xl">
                  {isMoney ? (
                    money(value)
                  ) : (
                    <>
                      <CountUp value={value} decimals={key === "hoursSaved" ? 0 : 0} />
                      {key === "hoursSaved" ? "h" : ""}
                    </>
                  )}
                </p>
              </div>
            ))}
            <p className="sm:col-span-2 text-xs text-muted">{t.calculator.note}</p>
          </RevealItem>
        </div>
      </div>
    </SectionReveal>
  );
}

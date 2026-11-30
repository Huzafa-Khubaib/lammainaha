"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { MagneticButton } from "@/components/MagneticButton";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { leadSchema, type LeadInput } from "@/lib/validations";

function SplitHeadline({ text, locale }: { text: string; locale: string }) {
  const reduce = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <h1
      key={locale}
      className="text-[1.75rem] font-extrabold leading-snug tracking-tight sm:text-4xl sm:leading-tight md:text-5xl lg:text-6xl"
      lang={locale}
    >
      {words.map((word, i) => {
        const highlight =
          locale === "ar"
            ? i >= words.length - 2
            : i === Math.floor(words.length / 2) || i === words.length - 1;
        return (
          <motion.span
            key={`${locale}-${i}-${word}`}
            className="me-2 inline-block"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 * i, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {highlight ? <span className="grad-text">{word}</span> : word}
          </motion.span>
        );
      })}
    </h1>
  );
}

function ChatMockup() {
  const { t } = useI18n();
  const m = t.hero.mock;

  return (
    <div className="relative mx-auto w-full max-w-md px-0">
      <div className="absolute -inset-4 -z-10 rounded-full bg-grad-glow blur-2xl sm:-inset-8" aria-hidden />
      <motion.div
        className="glass relative overflow-hidden rounded-2xl p-3 shadow-card sm:rounded-3xl sm:p-4"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mb-3 flex items-center gap-3 border-b border-border pb-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]/20 text-sm font-bold text-[#25D366]">
            {m.channelLabel}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{m.inboxTitle}</p>
            <p className="truncate text-xs text-muted">{m.inboxStatus}</p>
          </div>
          <span className="ms-auto rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-semibold text-accent-2">
            {m.badgeCount}
          </span>
        </div>

        <div className="space-y-3">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-[85%] rounded-2xl rounded-ss-sm bg-surface px-3 py-2 text-sm"
          >
            {m.messageIn}
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 }}
            className="ms-auto max-w-[85%] rounded-2xl rounded-se-sm bg-primary/30 px-3 py-2 text-sm"
          >
            {m.messageOut}
          </motion.div>
          <div className="flex w-fit items-center gap-1 rounded-2xl bg-surface px-3 py-2">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-muted"
                style={{ animation: `typing-dot 1.2s ${i * 0.15}s infinite` }}
              />
            ))}
          </div>
        </div>

        <motion.div
          className="absolute end-3 top-16 glass rounded-xl px-3 py-2 text-xs shadow-glow"
          initial={{ opacity: 0, scale: 0.8, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.4, type: "spring" }}
        >
          {m.notification}
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  const { t, locale } = useI18n();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: { website: "", consent: false },
  });

  const onSubmit = async (data: LeadInput) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      if (!res.ok) throw new Error("fail");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="top" className="relative overflow-x-clip overflow-y-visible pt-24 sm:pt-28 lg:pt-32" lang={locale}>
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grad-mesh" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
        }}
        aria-hidden
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute start-[10%] top-32 h-64 w-64 rounded-full bg-primary/30 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute end-[5%] top-48 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
        animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />

      <div className="container-site section-pad !pt-4 grid items-center gap-8 sm:!pt-8 sm:gap-12 lg:grid-cols-2 lg:!pt-12">
        <div className="min-w-0">
          <motion.span
            className="mb-4 inline-flex rounded-full border border-primary-2/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-2"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {t.hero.badge}
          </motion.span>
          <SplitHeadline text={t.hero.headline} locale={locale} />
          <motion.p
            key={`sub-${locale}`}
            className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:mt-5 sm:text-base md:text-lg"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {t.hero.subheadline}
          </motion.p>
          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            <MagneticButton href="#book" shimmer>
              {t.hero.cta}
            </MagneticButton>
            <MagneticButton href="#product" variant="secondary">
              {t.hero.secondaryCta}
            </MagneticButton>
          </motion.div>

          <div className="mt-12 hidden lg:block">
            <ChatMockup />
          </div>
        </div>

        <motion.div
          id="book"
          key={`form-${locale}`}
          className="glass relative w-full min-w-0 rounded-2xl p-5 shadow-card sm:rounded-3xl sm:p-8"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <h2 className="mb-5 text-xl font-bold">{t.hero.formTitle}</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Field
              label={`${t.hero.form.fullName} *`}
              error={errors.fullName && t.hero.form.required}
            >
              <input
                {...register("fullName")}
                className="input-field"
                autoComplete="name"
              />
            </Field>
            <Field
              label={`${t.hero.form.email} *`}
              error={errors.email && t.hero.form.required}
            >
              <input
                {...register("email")}
                type="email"
                className="input-field"
                autoComplete="email"
                dir="ltr"
              />
            </Field>
            <Field
              label={`${t.hero.form.phone} *`}
              error={errors.phone && t.hero.form.required}
            >
              <input
                {...register("phone")}
                type="tel"
                className="input-field"
                placeholder={t.hero.form.phonePlaceholder}
                autoComplete="tel"
                dir="ltr"
              />
            </Field>
            <Field label={t.hero.form.website}>
              <input
                {...register("website")}
                type="url"
                className="input-field"
                placeholder="https://"
                dir="ltr"
              />
            </Field>
            <label className="flex items-start gap-3 text-sm text-muted">
              <input
                type="checkbox"
                {...register("consent")}
                className="mt-1 h-4 w-4 accent-[var(--primary)]"
              />
              <span>{t.hero.form.consent}</span>
            </label>
            {errors.consent && (
              <p className="text-xs text-accent">{t.hero.form.required}</p>
            )}

            <MagneticButton
              type="submit"
              shimmer
              className="w-full"
              disabled={status === "loading"}
            >
              {status === "loading" ? t.hero.form.submitting : t.hero.form.submit}
            </MagneticButton>
            <p className="text-center text-xs text-muted">{t.hero.underInput}</p>

            {status === "success" && (
              <p className="text-sm text-primary-2" role="status">
                {t.hero.form.success}
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-accent" role="alert">
                {t.hero.form.error}
              </p>
            )}
          </form>
        </motion.div>

        <div className="lg:hidden">
          <ChatMockup />
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string | false;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5 text-sm">
      <span className="font-medium text-muted">{label}</span>
      {children}
      {error && <span className={cn("block text-xs text-accent")}>{error}</span>}
    </label>
  );
}

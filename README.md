# Lammainaha

Production-ready Arabic-first (RTL) marketing site for **Lammainaha** — WhatsApp CRM & marketing automation.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Lenis · react-hook-form · zod

**Domain:** [Lammainaha.com](https://lammainaha.com)

---

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint
```

---

## Change brand colors / themes

Edit **one place**: `src/app/globals.css`

- **Dark:** `:root` / `html.dark` / `html[data-theme="dark"]`
- **Light:** `html.light` / `html[data-theme="light"]`

```css
--bg, --bg-soft, --surface
--primary, --primary-2, --accent, --accent-2
--text, --muted, --border, --on-brand
--grad-brand, --grad-glow
```

Mapped in `tailwind.config.ts`. Do **not** hardcode hex in components.

Navbar sun/moon toggle switches themes (saved in `localStorage` as `lammainaha-theme`).

---

## Edit copy & site details

| File | Purpose |
|------|---------|
| `src/data/content.ar.ts` | Arabic UI copy |
| `src/data/content.en.ts` | English UI copy |
| `src/data/site.ts` | Name, domain, email, phone, WhatsApp, social, **pricing placeholders** |

Language toggle lives in the navbar (default: Arabic / `dir="rtl"`).

> Testimonials and stats are **SAMPLE** placeholders — replace before launch (marked in code comments).

---

## Lead form API

`POST /api/lead` validates with zod (`src/lib/validations.ts`).

In `src/app/api/lead/route.ts` there is a **TODO** to connect:

1. Resend (email)
2. Google Sheets / webhook (`LEAD_WEBHOOK_URL`)
3. Your CRM

---

## Folder structure

```
src/
  app/           # layout, page, API, SEO (sitemap, robots)
  components/    # navbar, footer, UI primitives, providers
  sections/      # one file per landing section
  data/          # content + site config
  lib/           # i18n, utils, validations
public/          # logo.svg
```

---

## Deploy on Vercel + Lammainaha.com

1. Push this repo to GitHub / GitLab / Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js** (defaults are fine).
4. Deploy.
5. **Domains** → Add `lammainaha.com` and `www.lammainaha.com`.
6. At your DNS provider, add the records Vercel shows (A / CNAME).
7. Wait for SSL provisioning.

Optional env vars (when you wire leads):

```
LEAD_WEBHOOK_URL=
RESEND_API_KEY=
```

---

## Accessibility & motion

- Focus-visible outlines, ARIA labels on menus / floating actions
- `prefers-reduced-motion` disables heavy animations (Lenis, preloader length, count-ups snap, etc.)

---

© 2026 Lammainaha. All rights reserved.

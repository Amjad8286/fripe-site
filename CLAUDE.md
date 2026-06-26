# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Marketing & lead-generation site for **Fripe** (operated by **M/s. Dynamic Enterprises**), an India-based manufacturer and bulk supplier of **industrial cotton wipers** — colour & white t-shirt, hosiery & terry towel, sweat shirt & fleece, light & heavy cotton, and flannel & printed wipers. Head office in Mumbai; stocking warehouses in Gandhidham, Panipat, Baddi and Paonta Sahib; PAN-India delivery and export. Next.js 14 App Router + TypeScript + Tailwind. The whole site is statically renderable except the one `/api/quote` route handler — it has no database and no CMS; all content lives in typed TS modules under `src/lib` and `src/content`.

## Commands

```bash
npm run dev      # next dev — http://localhost:3000
npm run build    # next build (also the typecheck gate; tsconfig has noEmit)
npm start        # serve the production build
npm run lint     # next lint (eslint-config-next)
```

There is no test runner configured. `npm run build` is the de-facto correctness check (strict TypeScript). Path alias `@/*` maps to `src/*`.

## Content is data, not markup

Editing copy/facts almost never means touching a component. Change these single-source modules instead:

- `src/lib/site.ts` — **all company facts** (NAP, emails, two phones, WhatsApp, warehouses, team, hours), plus the exported `stats`, `advantages`, `industries`, and `mainNav` arrays consumed across sections. A few fields carry `TODO`s for info not in the brand assets (head-office street/pincode, exact founding year, social URLs) — fill before launch.
- `src/content/products.ts` — the five industrial-wiper lines. This array drives both the `/products` hub and the dynamic `/products/[slug]` pages (matched via `getProductLine(slug)`). Adding an object here creates a new product page; `slug` is the URL. Packaging specs are typical formats marked TODO to confirm.
- `src/content/faqs.ts` — FAQ copy, rendered by `sections/Faq.tsx` and fed into FAQ JSON-LD.
- Design tokens — CSS variables in `src/app/globals.css` (`:root`), surfaced to Tailwind as semantic color names (`paper`, `ink`/`ink-deep`, `slate`, `leaf`, `fern`, `line`) in `tailwind.config.ts`. Change a brand color in one place. Fonts are wired in `layout.tsx` via `next/font` and exposed as `--font-display/sans/mono`.

## Architecture

- **Routing**: App Router under `src/app`. Pages compose `sections/*` (full-bleed page sections) which in turn use `ui/primitives.tsx`. `layout.tsx` is the global shell — fonts, `<Header>`, `<Footer>`, `<WhatsAppFab>`, `<MobileActionBar>`, the Organization JSON-LD, and the skip-link.
- **Primitives** (`ui/primitives.tsx`): `Container`, `Section`, `Eyebrow`, `SpecTag`, and `Button`. `Button` auto-switches between `next/link` (internal `/` or `#` hrefs) and a plain `<a>` (external) and carries the three brand variants (`primary`/`dark`/`ghost`). Prefer these over raw elements to stay on-brand.
- **Server vs client**: default to Server Components. Only six files opt into `"use client"` — `forms/QuoteForm.tsx`, `layout/Header.tsx`, `layout/ActionBars.tsx`, `sections/Faq.tsx`, `ui/Reveal.tsx`, `ui/StatCounter.tsx` (interactivity, IntersectionObserver, animated counters). Keep new code server-rendered unless it needs browser APIs or state.
- **SEO is first-class**: `src/lib/seo.ts` `buildMetadata({ title, description, path, image })` builds per-page `Metadata` (canonical, OpenGraph, Twitter) — every page should export `metadata` (or `generateMetadata`) through it. Structured data lives in `components/seo/JsonLd.tsx` (`OrganizationJsonLd`, `ProductJsonLd`, `FaqJsonLd`, `BreadcrumbJsonLd`). `app/sitemap.ts` and `app/robots.ts` generate crawl files; `sitemap.ts` enumerates `productLines`, so new products appear automatically.

## Lead form flow

`forms/QuoteForm.tsx` (react-hook-form + zod) POSTs to `app/api/quote/route.ts`. The route re-validates with a zod schema **that must stay in sync with the form's schema**, and uses a `website` honeypot field (must be empty; if filled, the route fakes success and drops the lead). The handler currently only `console.log`s the RFQ — wiring a real CRM/email destination (Resend/HubSpot/Sheet) is the marked production TODO there.

## Conventions

- Use `cn()` from `src/lib/utils.ts` (clsx + tailwind-merge) for conditional classNames.
- Reveal-on-scroll animation is progressive enhancement: the `.reveal` → `.reveal.is-in` CSS plus `ui/Reveal.tsx`; content stays visible if JS/animation is off, and everything respects `prefers-reduced-motion`.
- Images are local WebP under `public/images/...`, served through `next/image` with AVIF/WebP enabled in `next.config.mjs`.

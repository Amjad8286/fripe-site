# Fripe — Textile Recycling (Next.js)

Production-ready marketing & lead-generation site for **Fripe**, a certified
textile-recycling exporter (graded used clothing & shoes, industrial wiping rags,
recycled textile fibers).

## Stack
- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (custom brand tokens) — shadcn-style hand-built primitives
- **react-hook-form + zod** for the RFQ form, with an `/api/quote` route handler
- SEO-first: per-page Metadata API, JSON-LD (Organization / Product / FAQ / Breadcrumb), `sitemap.ts`, `robots.ts`
- `next/image` (AVIF/WebP), `next/font` (Schibsted Grotesk / Inter / IBM Plex Mono)

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to edit
- **Company facts / NAP / stats** → `src/lib/site.ts`  *(reconcile the phone number before launch)*
- **Product lines / grades** → `src/content/products.ts` (drives the hub + dynamic `/products/[slug]`)
- **Design tokens** → `src/app/globals.css` + `tailwind.config.ts`
- **Lead routing (CRM/email)** → `src/app/api/quote/route.ts` (currently logs; wire Resend/HubSpot/Sheet)

## Conversion architecture
Persistent header "Request a quote" CTA · dual CTAs on product pages (quote + samples)
· WhatsApp FAB (desktop) · sticky mobile action bar · pre-footer CTA band · honeypot-protected form.

## Notes
- Brand renamed from the source materials (Sofrip → **Fripe**) per client direction.
- `public/catalog.pdf` is the source catalog; replace with the rebranded PDF.
- Images are optimized WebP derived from the supplied product/process photography.
- Roadmap (not yet built): `/industries/[slug]`, `/sustainability`, blog (MDX), i18n EN/FR (`next-intl`), case studies.

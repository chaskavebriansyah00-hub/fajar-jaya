# Project memory

## Product intent & audience

- One-page marketing website for **Fajar Jaya Service** (previously referenced as PERATAMA JAYA TEKNIK — name updated by user; do not change the business name).
- Home appliance repair services (refrigerator, washing machine, water pump, technician visits) for Indonesian-speaking customers; primary action is WhatsApp contact, secondary is phone call.
- Official contact number: display `081586191177`, WhatsApp `https://wa.me/6281586191177`, phone `tel:081586191177`. Old number (`6282315881083`) is deprecated and must never reappear.

## Brand personality & voice

- Premium, professional, trustworthy; Indonesian language throughout (UI labels, CTAs, WhatsApp messages).
- WhatsApp messages personalized per service (name, category, price), URL-encoded; generic messages avoided.

## Visual design & UX direction

- Premium, elegant dark theme with **bronze accent**; React + TypeScript + Tailwind + Framer Motion + lucide-react only.
- Mobile-first, verified down to 320px; responsive behavior preserved across all updates — no design/layout/color/typography changes when editing contact info.
- Pricing: unified desktop table, stacked mobile cards, one continuous section (`ServicePriceSection.tsx`, "Harga Layanan" nav link) between Services and Advantages.
- Animations: fade-up entrances, staggered rows, respect `prefers-reduced-motion`; sticky nav with `scroll-mt` on sections; smooth-scroll links.
- Rupiah formatting for prices.
- CTA patterns: WhatsApp links `target="_blank" rel="noopener noreferrer"`; tel links as plain `tel:` anchors.

## Decisions, constraints & rationale

- Contact numbers centralized in a single business config (display phone, WhatsApp number, WhatsApp URL, phone URL); components consume from it — no duplicate config files.
- Contact info appears across: navbar/mobile nav, hero CTAs, all WhatsApp buttons, floating WhatsApp button, contact section, footer, services/pricing/testimonials CTAs, and `index.html` metadata.
- Pricing data in one config array (33 services, 4 categories — preserved exactly; never invent services).
- Existing sections/animations left untouched when editing; only contact values changed.
- Typecheck, lint, and production build must pass clean.
- Path alias `@/` → `src/`; WhatsApp helpers in `@/lib/` area.

## Open questions & assumptions

- Exact config file path and animation utility module names inferred, not confirmed from filesystem.
- Full bronze/dark color tokens not yet enumerated.
- Section order assumed: Services → Harga Layanan → Advantages.
- Business display name in config confirmed as "Fajar Jaya Service"; whether other brand references (e.g., old "PERATAMA JAYA TEKNIK") still exist in the codebase is unverified.
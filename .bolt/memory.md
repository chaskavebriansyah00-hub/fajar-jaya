# Project memory

## Product intent & audience

- One-page marketing website for **PERATAMA JAYA TEKNIK**, an Indonesian home appliance repair service business.
- Services cover refrigerator (kulkas), washing machine (mesin cuci), water pump (pompa air), and technician/visit jobs.
- Audience: Indonesian-speaking customers seeking repair services; primary action is contacting via WhatsApp.
- WhatsApp destination: `https://wa.me/6282315881083`.

## Brand personality & voice

- Premium, professional, trustworthy.
- Indonesian language throughout (UI labels, CTAs, info notes, WhatsApp messages).
- Business name rendered as **PERATAMA JAYA TEKNIK**.

## Visual design & UX direction

- Premium, elegant aesthetic; **bronze accent** color; dark theme.
- Typography and spacing favor readable, non-cluttered layouts.
- Stack: React + TypeScript + Tailwind CSS + Framer Motion + Lucide React (icons). No extra UI/icon packages.
- Path alias `@/` → `src/` for imports; avoid deep relative paths.
- Mobile-first and a top priority; tested down to 320px.
  - Pricing table: unified desktop table; tablet tighter spacing; mobile transforms rows into stacked cards (one column, no horizontal scroll, prominent price, tappable WhatsApp button).
  - Keep category separators visible; one continuous pricing section, never split into separate tables/pages.
- Animations: Framer Motion fade-up section entrance, directional category header reveal, staggered service rows, sequential mobile card fade-up. Respect `prefers-reduced-motion`. Avoid continuous/excessive animation.
- Sticky navigation: add `scroll-mt` to sections so nav does not cover headings; nav links smooth-scroll to sections.
- Hover interactions: subtle row background, bronze accent, smooth button transitions with small arrow movement; mobile uses soft card appearance + subtle entrance.
- Rupiah formatting for all prices.

## Decisions, constraints & rationale

- Pricing data centralized in one config array (editable names, prices, categories); 33 services across 4 categories preserved exactly. Never duplicate pricing across components; never invent services.
- Per-service WhatsApp button generates unique prefilled message (service name, category, price) via `encodeURIComponent()`; opens in new tab/mobile app. No generic message.
- Pricing section component: `ServicePriceSection.tsx`; placed between Services and Advantages sections.
- Navigation link "Harga Layanan" added for pricing section.
- WhatsApp message helper lives in `@/lib/whatsapp.ts` (or equivalent utils path).
- Animation utilities already exist and are reused.
- Existing sections left untouched when adding new ones.
- Typecheck, lint, and production build must pass clean.

## Open questions & assumptions

- Exact config file path and animation utility module names inferred but not confirmed from filesystem.
- Bronze accent and dark theme inferred from interaction spec; full color tokens not yet enumerated.
- Final section order assumed: Services → Harga Layanan → Advantages.
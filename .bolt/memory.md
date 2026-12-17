# Project memory

## Product intent & audience

- One-page marketing website for **Fajar Jaya Service** (business name fixed by user; do not change).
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
- Pricing data in one config array (33 services, 4 categories — preserved exactly; never invent services).
- Path alias `@/` → `src/`; WhatsApp helpers in `@/lib/` area.
- Typecheck, lint, and production build must pass clean.
- **Google Ads conversion tracking (WhatsApp clicks)**: gtag.js loaded once in `index.html` head, conversion ID `AW-18640937121`, label `Mh-VCL7R2s4dEKHB2LhF`, value 1.0, currency IDR. A pre-existing tag with an older conversion ID was replaced, not duplicated.
- Shared tracking utility in `@/lib/` fires the conversion event once per click with duplicate-guard; since WhatsApp opens in a new tab, no redirect callback navigation is used. Fallback: if gtag fails to load, WhatsApp still opens normally.
- All WhatsApp touchpoints wired to tracking: navbar (desktop + mobile), floating button, hero, contact section, process section, footer, services, service area, pricing table "INFO" buttons, mobile price cards. `tel:` links deliberately not tracked.
- Original WhatsApp URLs, message templates, styles, and animations preserved; no SEO metadata changes.
- Any future edits must not disturb design, layout, colors, animations, or contact info — only targeted changes requested by user.

## Open questions & assumptions

- Exact config file path and animation utility module names inferred, not confirmed from filesystem.
- Full bronze/dark color tokens not yet enumerated.
- Section order assumed: Services → Harga Layanan → Advantages.
- Whether any old "PERATAMA JAYA TEKNIK" brand references remain in the codebase is unverified.
- Conversion delivery to the live Google Ads account not yet verified (requires real clicks and account-side confirmation).
# AGENTS.md

Guidance for agents and contributors working on The Postpartum OT website (`EgmerMarketing/tppot-website`, Vercel project `tppot-website`).

## Stack

- Next.js 16 (App Router) with React 19
- Tailwind CSS 4
- Deployed on Vercel

## Commands

```bash
npm ci
npm run lint
npx tsc --noEmit
npm run build
npm start
```

All checks must pass before a pull request is ready for review.

## Pre-launch

- Keep `SITE_LAUNCHED` unset until the DNS cutover is ready. While it is unset, every route sends `X-Robots-Tag: noindex, nofollow`.
- Do not set `SITE_LAUNCHED=true` unless Tyler, Melissa, or Kypton asks for it directly.

## Analytics and consent

- GA4 Measurement ID `G-53B1SWZ18E` (property `properties/476195842`, `https://thepostpartumot.com`).
- Strict opt-in only: analytics stays denied until the visitor accepts in the cookie consent banner.
- Global Privacy Control (GPC) keeps analytics off.
- Advertising signals (`ad_storage`, `ad_user_data`, `ad_personalization`) always stay denied.
- The consent banner must stay keyboard accessible, keep focus visible (not hidden behind the fixed banner), and return focus when it closes.

## Accessibility

- Target WCAG 2.2 AA on every page, including focus not obscured by fixed UI (2.4.11), focus order (2.4.3), reflow at 320px, and 200% text resize.
- Touch targets should be at least 44px tall where possible.
- Download links to PDFs say "(PDF)" in their accessible name.

## Copy rules

- No em dashes, en dashes, or emojis in UI copy.
- Preserve client-approved blog wording exactly, even where it differs from house style.

## Handouts

- Tagged, accessible handout PDFs live in `public/handouts/` and use clean, URL-friendly filenames.
- Link handouts from `/resources` and from blog posts; avoid duplicate handout cards.

## Merging

- Open changes as a pull request with a Vercel preview.
- Merge to `main` only after direct approval from Tyler, Melissa, or Kypton in their own words.
- Never force-push, and never commit secrets or `.env` files.

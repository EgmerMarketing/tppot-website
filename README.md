# The Postpartum OT website

Client site for The Postpartum OT, the practice of Melissa O'Neal, OTR/L. Built by Egmer Marketing.

The live domain is [https://thepostpartumot.com](https://thepostpartumot.com). The site shares postpartum occupational therapy guidance for new parents, the Functional Fourth Trimester podcast, free handouts, and a community waitlist.

## Stack

Versions below are the ranges and pins in `package.json`:

- Next.js `16.4.6` (App Router)
- React `19.2.3` and React DOM `19.2.3`
- TypeScript `^5`
- Tailwind CSS `^4` with `@tailwindcss/postcss`
- Application code lives in `src/app`

## Local setup

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts in `package.json`:

```bash
npm run lint
npm run build
npm start
```

There is no `typecheck` script. Typecheck with:

```bash
npx tsc --noEmit
```

`npm run lint`, `npx tsc --noEmit`, and `npm run build` should all pass before a pull request is ready for review.

## Environment variables

The app reads these `process.env` values:

| Variable | What it does | Required |
| --- | --- | --- |
| `SITE_LAUNCHED` | When this is exactly `true`, the site allows indexing. Any other value, including unset, keeps the pre-launch block described below. | Required only for public launch |
| `UMAILS_SIGNUP_FORM_URL` | Server URL for Melissa's umails.app signup form. If unset, the app posts to `https://umails.app/api/forms/84176a88f5bfaff0e9`. | Optional |
| `CONTACT_TO_EMAIL` | Read by unused helpers in `src/lib/contact.ts`. The live contact page does not send mail through this app. | Not required |
| `CONTACT_FROM_EMAIL` | Same as `CONTACT_TO_EMAIL`: still read in `src/lib/contact.ts`, unused by current routes. | Not required |

Copy `.env.example` to `.env.local` for local work. Do not commit secrets or `.env` files.

`RESEND_API_KEY` is not read by the current code.

## Deploys

The Vercel project is `tppot-website`.

- Every pull request gets a Vercel preview deployment.
- Production deploys from `main`.

`SITE_LAUNCHED` gates search indexing in two places:

- `next.config.ts` adds `X-Robots-Tag: noindex, nofollow` on every route unless `SITE_LAUNCHED === "true"`.
- `src/app/robots.ts` returns `Disallow: /` unless `SITE_LAUNCHED === "true"`. After launch it allows `/`, disallows `/api/`, and points at `https://thepostpartumot.com/sitemap.xml`.

Keep `SITE_LAUNCHED` unset until DNS cutover. Do not set `SITE_LAUNCHED=true` unless Tyler, Melissa, or Kypton asks for it.

## Forms

**Newsletter signups (umails).** Shared UI is `src/components/site/SignupForm.tsx`. The browser posts to `src/app/api/signup/route.ts`. That route validates the payload in `src/lib/signup.ts` and sends a server-to-server JSON request to Melissa's umails.app form. umails handles double opt-in. Rate limiting and IP helpers still live in `src/lib/contact.ts`.

**Contact form (uforms).** `/contact` embeds Melissa's published uforms.app "Contact us" form through `src/components/site/UformsContactEmbed.tsx` (`https://uforms.app/f/8sukhky5`). The site does not send contact email itself.

## Handouts

Tagged, accessible handout PDFs live in `public/handouts/` and use clean, URL-friendly filenames. Link them from `/resources` and from blog posts.

No separate docs file in this repo states the PDF rule. Handout PDFs must be tagged and PDF/UA-1 compliant. `AGENTS.md` also requires tagged, accessible handout PDFs, and download links say "(PDF)" in the accessible name.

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
| `NEXT_PUBLIC_SITE_URL` | Site origin for canonical tags, Open Graph, `sitemap.xml`, `robots.txt`, `llms.txt` and structured data. Defaults to `https://thepostpartumot.com` when unset or empty; a trailing slash is stripped. Read at build time, so rebuild after changing it. | Optional |
| `UMAILS_SIGNUP_FORM_URL` | Server URL for Melissa's umails.app signup form. If unset, the app posts to `https://umails.app/api/forms/84176a88f5bfaff0e9`. | Optional |

Copy `.env.example` to `.env.local` for local work. Do not commit secrets or `.env` files.

## Deploys

The Vercel project is `tppot-website`.

- Every pull request gets a Vercel preview deployment.
- Production deploys from `main`.

`SITE_LAUNCHED` gates search indexing in two places:

- `next.config.ts` adds `X-Robots-Tag: noindex, nofollow` on every route unless `SITE_LAUNCHED === "true"`.
- `src/app/robots.ts` returns `Disallow: /` unless `SITE_LAUNCHED === "true"`. After launch it allows `/`, disallows `/api/`, and points at `/sitemap.xml` on the site URL (`https://thepostpartumot.com/sitemap.xml` by default).

Keep `SITE_LAUNCHED` unset until DNS cutover. Do not set `SITE_LAUNCHED=true` unless Tyler, Melissa, or Kypton asks for it.

## URLs

The site serves the old WordPress URLs directly, so most of them need no redirect. `trailingSlash: true` is on: every page path ends in a slash, and files such as PDFs do not.

- `src/lib/routes.ts` is the single source of truth for blog post paths. Posts from the old site live at the root under their old slug (`src/app/[slug]`); new posts live at `/blog/<slug>/`. Link to a post with `postPath(slug)`.
- Import `Link` from `@/components/site/Link`, not `next/link`. It adds the trailing slash, which `next/link` no longer does because `skipTrailingSlashRedirect` is on. That setting lets old URLs without a slash reach their target in one redirect; the general slash redirects are at the end of `redirects()` in `next.config.ts`. Raw HTML and Markdown links in `src/content` need the slash written out. Use `absoluteUrl(path)` from `src/lib/schema.ts` for absolute URLs.
- `redirects()` in `next.config.ts` covers only old URLs that have no page of their own.

## Forms

**Newsletter signups (umails).** Shared UI is `src/components/site/SignupForm.tsx`. The browser posts to `src/app/api/signup/route.ts`. That route validates the payload in `src/lib/signup.ts` and sends a server-to-server JSON request to Melissa's umails.app form. umails handles double opt-in. Email validation, rate limiting and client IP helpers live in `src/lib/contact.ts`.

**Contact form (uforms).** `/contact` embeds Melissa's published uforms.app "Contact us" form through `src/components/site/UformsContactEmbed.tsx` (`https://uforms.app/f/8sukhky5`). The site does not send contact email itself.

## Handouts

Tagged, accessible handout PDFs live in `public/handouts/` and use clean, URL-friendly filenames. Link them from `/resources` and from blog posts.

Every handout PDF must be tagged and PDF/UA-1 compliant. Download links say "(PDF)" in their accessible name.

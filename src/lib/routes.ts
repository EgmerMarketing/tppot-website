/*
  Single source of truth for page paths. The site serves the old WordPress
  URLs directly (owner decision, Dec 31, 2026), so renamed pages and posts keep
  the paths search engines already know. next.config.ts imports this file too:
  keep it free of "@/" imports.
*/

/**
 * Posts that were on the old WordPress site, keyed by content slug. Each one is
 * served at the root under its exact old slug. Posts not listed here are new
 * and live at /blog/<slug>/.
 */
export const oldPostSlugs: Record<string, string> = {
  "more-than-baby-blues": "more-than-baby-blues-understanding-postpartum-mood-and-anxiety-disorders",
  "how-the-nervous-system-impacts-infant-sleep": "how-the-nervous-system-impacts-infant-sleep-and-what-you-can-do",
  "how-to-stop-second-guessing": "how-to-stop-second-guessing-yourself-and-start-serving-moms-with-confidence",
  "why-knowing-what-to-do-isnt-enough":
    "why-knowing-what-to-do-isnt-enough-the-confidence-gap-holding-postpartum-ots-back",
  "from-overwhelmed-to-in-control":
    "from-overwhelmed-to-in-control-how-to-build-confidence-as-a-postpartum-care-professional",
  "the-ot-advantage":
    "the-ot-advantage-why-occupational-therapists-are-perfectly-suited-to-run-mom-and-baby-classes",
  "why-the-questions-we-ask-families-matter": "why-the-questions-we-ask-families-matter-more-than-the-answers",
  "self-settling-vs-self-soothing": "self-settling-vs-self-soothing-what-healthcare-professionals-need-to-know",
  "getting-paid-for-postpartum-ot-services": "getting-paid-for-your-postpartum-ot-services-what-you-need-to-know",
  "the-invisible-weight": "the-invisible-weight-understanding-the-mental-load-of-new-motherhood",
  "creating-moments-that-matter":
    "creating-moments-that-matter-a-guide-to-supporting-new-mothers-through-the-mental-load",
  "being-you-is-your-superpower": "being-you-is-your-superpower-why-authenticity-beats-conformity-in-business",
  "the-power-of-showing-up": "the-power-of-showing-up-why-ots-are-needed-in-postpartum-care",
  "welcome-to-the-postpartum-ot": "welcome-to-the-postpartum-ot-transforming-postpartum-care-for-families-everywhere",
};

/** Path of a blog post: the old root path if it was on the old site, otherwise /blog/<slug>/. */
export const postPath = (slug: string) => (oldPostSlugs[slug] ? `/${oldPostSlugs[slug]}/` : `/blog/${slug}/`);

/**
 * Page path in the site's trailing-slash form (trailingSlash: true). Files such
 * as /sitemap.xml or a PDF are left alone, and #hash and ?query stay at the end.
 * @/components/site/Link does this by itself; use it for plain strings and pathname checks.
 */
export function withSlash(path: string): string {
  const [, pathname, rest] = path.match(/^([^?#]*)(.*)$/)!;
  if (pathname.endsWith("/") || /\.[a-z0-9]+$/i.test(pathname)) return path;
  return `${pathname}/${rest}`;
}

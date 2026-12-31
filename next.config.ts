import type { NextConfig } from "next";

/** Old WordPress post slugs to their new home. Podcast episode posts go to the podcast page. */
const oldPostSlugs: Record<string, string> = {
  "more-than-baby-blues-understanding-postpartum-mood-and-anxiety-disorders": "/blog/more-than-baby-blues",
  "how-the-nervous-system-impacts-infant-sleep-and-what-you-can-do": "/blog/how-the-nervous-system-impacts-infant-sleep",
  "how-to-stop-second-guessing-yourself-and-start-serving-moms-with-confidence": "/blog/how-to-stop-second-guessing",
  "why-knowing-what-to-do-isnt-enough-the-confidence-gap-holding-postpartum-ots-back": "/blog/why-knowing-what-to-do-isnt-enough",
  "from-overwhelmed-to-in-control-how-to-build-confidence-as-a-postpartum-care-professional": "/blog/from-overwhelmed-to-in-control",
  "the-ot-advantage-why-occupational-therapists-are-perfectly-suited-to-run-mom-and-baby-classes": "/blog/the-ot-advantage",
  "why-the-questions-we-ask-families-matter-more-than-the-answers": "/blog/why-the-questions-we-ask-families-matter",
  "self-settling-vs-self-soothing-what-healthcare-professionals-need-to-know": "/blog/self-settling-vs-self-soothing",
  "getting-paid-for-your-postpartum-ot-services-what-you-need-to-know": "/blog/getting-paid-for-postpartum-ot-services",
  "the-invisible-weight-understanding-the-mental-load-of-new-motherhood": "/blog/the-invisible-weight",
  "creating-moments-that-matter-a-guide-to-supporting-new-mothers-through-the-mental-load": "/blog/creating-moments-that-matter",
  "being-you-is-your-superpower-why-authenticity-beats-conformity-in-business": "/blog/being-you-is-your-superpower",
  "the-power-of-showing-up-why-ots-are-needed-in-postpartum-care": "/blog/the-power-of-showing-up",
  "welcome-to-the-postpartum-ot-transforming-postpartum-care-for-families-everywhere": "/blog/welcome-to-the-postpartum-ot",
  "tummy-time-and-milestones-what-to-expect-in-the-early-months": "/podcast",
  "beyond-outnumbered-practical-survival-strategies-for-parents-of-multiple": "/podcast",
  "the-power-of-touch-how-infant-massage-supports-regulation-and-bonding": "/podcast",
  "welcome-to-functional-fourth-trimester": "/podcast",
};

/** Old WordPress sitemap files that crawlers may still request. */
const oldSitemaps = [
  "/sitemap_index.xml",
  "/sitemap-post-type-post.xml",
  "/sitemap-post-type-page.xml",
  "/sitemap-taxonomy-category.xml",
  "/wp-sitemap.xml",
];

const nextConfig: NextConfig = {
  images: {
    domains: ['thepostpartumot.com'],
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 828, 1200, 1920],
    formats: ["image/webp"],
  },
  // WordPress URLs from the old site (family-first plan, Nov 22, 2026).
  async redirects() {
    return [
      { source: "/services", destination: "/for-professionals", permanent: true },
      { source: "/services/:path*", destination: "/for-professionals", permanent: true },
      { source: "/mom-baby-webinar-replay", destination: "/for-professionals", permanent: true },
      { source: "/free-resources", destination: "/resources", permanent: true },
      { source: "/legal/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/legal/terms-and-conditions", destination: "/terms", permanent: true },
      // Live WordPress URLs, crawled Dec 15, 2026.
      { source: "/home", destination: "/", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
      { source: "/legal-terms", destination: "/terms", permanent: true },
      { source: "/consulting-agreement", destination: "/terms", permanent: true },
      { source: "/refund-and-cancellation-policy", destination: "/terms", permanent: true },
      { source: "/affiliate-marketing-disclaimer", destination: "/disclaimer", permanent: true },
      { source: "/earning-disclaimer", destination: "/disclaimer", permanent: true },
      { source: "/category/:path*", destination: "/blog", permanent: true },
      { source: "/author/:path*", destination: "/blog", permanent: true },
      { source: "/feed", destination: "/blog", permanent: true },
      // Remaining WordPress URLs, crawled Dec 31, 2026. /anti-discriminatory-policy is a real page, not a redirect.
      { source: "/accessibility-disclaimer", destination: "/accessibility", permanent: true },
      { source: "/blog/page/:page", destination: "/blog", permanent: true },
      { source: "/blog/feed", destination: "/blog", permanent: true },
      { source: "/comments/feed", destination: "/blog", permanent: true },
      ...oldSitemaps.map((source) => ({ source, destination: "/sitemap.xml", permanent: true })),
      // Dec 20 handouts replaced by the Dec 29 For Families set.
      {
        source: "/handouts/safe-sleep-and-harm-reduction-handout.pdf",
        destination: "/handouts/For-Families-01-safe-sleep-1-basics.pdf",
        permanent: true,
      },
      {
        source: "/handouts/dropping-feeds-dream-feeding-night-weaning-handout.pdf",
        destination: "/handouts/For-Families-03-night-weaning-1-readiness-and-safeguards.pdf",
        permanent: true,
      },
      ...Object.entries(oldPostSlugs).map(([source, slug]) => ({ source: `/${source}`, destination: slug, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          ...(process.env.SITE_LAUNCHED === "true" ? [] : [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]),
        ],
      },
    ];
  },
};

export default nextConfig;

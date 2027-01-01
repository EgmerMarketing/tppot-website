import type { NextConfig } from "next";
import { oldPostSlugs, postPath } from "./src/lib/routes";

/** Old podcast episode posts. The new site has no page per episode, so they go to the podcast page. */
const oldPodcastPosts = [
  "/tummy-time-and-milestones-what-to-expect-in-the-early-months",
  "/beyond-outnumbered-practical-survival-strategies-for-parents-of-multiple",
  "/the-power-of-touch-how-infant-massage-supports-regulation-and-bonding",
  "/welcome-to-functional-fourth-trimester",
];

/** Old WordPress sitemap files that crawlers may still request. */
const oldSitemaps = [
  "/sitemap_index.xml",
  "/sitemap-post-type-post.xml",
  "/sitemap-post-type-page.xml",
  "/sitemap-taxonomy-category.xml",
  "/wp-sitemap.xml",
];

/**
 * The same two redirects Next.js adds for trailingSlash: true (see
 * next/dist/lib/load-custom-routes.js). Next.js always runs its own copies before
 * redirects(), which made /free-resources take two hops: first the slash, then
 * the real target. They are listed here, last, so a named redirect wins.
 */
const trailingSlashRedirects = [
  // Files: drop the slash. /sitemap.xml/ goes to /sitemap.xml
  {
    source: "/:file((?!\\.well-known(?:/.*)?)(?:[^/]+/)*[^/]+\\.\\w+)/",
    destination: "/:file",
    permanent: true,
  },
  // Pages: add the slash. /about goes to /about/
  // Next.js lets every source here match with an extra slash at the end. The
  // final (?!/) rules that out; without it /about/ would redirect to itself.
  {
    source: "/:notfile((?!\\.well-known(?:/.*)?)(?:[^/]+/)*[^/\\.]+(?!/))",
    destination: "/:notfile/",
    permanent: true,
  },
];

const nextConfig: NextConfig = {
  // Matches the old WordPress URLs. Files (PDFs, sitemap.xml) are not affected.
  trailingSlash: true,
  // Turns off the built-in slash redirects; trailingSlashRedirects replaces them.
  // It also stops next/link adding slashes, so use @/components/site/Link.
  skipTrailingSlashRedirect: true,
  images: {
    domains: ['thepostpartumot.com'],
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 828, 1200, 1920],
    formats: ["image/webp"],
  },
  // Old URLs that map 1:1 to a page are served directly, with no redirect.
  // Only old URLs without a page of their own are listed here. Destinations
  // end in a slash so there is no second hop.
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/free-resources", destination: "/resources/", permanent: true },
      { source: "/mom-baby-webinar-replay", destination: "/services/", permanent: true },
      ...oldPodcastPosts.map((source) => ({ source, destination: "/podcast/", permanent: true })),
      // Several old legal pages became one page.
      { source: "/legal-terms", destination: "/terms-and-conditions/", permanent: true },
      { source: "/consulting-agreement", destination: "/terms-and-conditions/", permanent: true },
      { source: "/refund-and-cancellation-policy", destination: "/terms-and-conditions/", permanent: true },
      { source: "/legal/terms-and-conditions", destination: "/terms-and-conditions/", permanent: true },
      { source: "/legal/privacy-policy", destination: "/privacy-policy/", permanent: true },
      { source: "/affiliate-marketing-disclaimer", destination: "/disclaimer/", permanent: true },
      { source: "/earning-disclaimer", destination: "/disclaimer/", permanent: true },
      // WordPress archives and feeds.
      { source: "/category/:path*", destination: "/blog/", permanent: true },
      { source: "/author/:path*", destination: "/blog/", permanent: true },
      { source: "/feed", destination: "/blog/", permanent: true },
      { source: "/blog/feed", destination: "/blog/", permanent: true },
      { source: "/comments/feed", destination: "/blog/", permanent: true },
      { source: "/blog/page/:page", destination: "/blog/", permanent: true },
      // Paths used on preview links before the Dec 31, 2026 rename.
      { source: "/privacy", destination: "/privacy-policy/", permanent: true },
      { source: "/terms", destination: "/terms-and-conditions/", permanent: true },
      { source: "/accessibility", destination: "/accessibility-disclaimer/", permanent: true },
      { source: "/for-professionals", destination: "/services/", permanent: true },
      ...Object.keys(oldPostSlugs).map((slug) => ({
        source: `/blog/${slug}`,
        destination: postPath(slug),
        permanent: true,
      })),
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
      // Keep last.
      ...trailingSlashRedirects,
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

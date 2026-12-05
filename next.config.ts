import type { NextConfig } from "next";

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

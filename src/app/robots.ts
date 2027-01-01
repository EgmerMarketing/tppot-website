import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/schema";

/* Stays closed to search engines until launch. Set SITE_LAUNCHED=true in
   the production environment when the domain moves over. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.SITE_LAUNCHED !== "true") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}

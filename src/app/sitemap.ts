import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/schema";
import { topics } from "@/content/topics";
import { blogPosts } from "@/content/blog";

const pages = [
  "",
  "/start-here",
  "/topics",
  "/what-is-postpartum-occupational-therapy",
  "/podcast",
  "/community",
  "/resources",
  "/about",
  "/need-help-now",
  "/faq",
  "/blog",
  "/for-professionals",
  "/contact",
  "/accessibility",
  "/disclaimer",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: `${BASE_URL}${path}`, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.7 })),
    ...topics.map((t) => ({ url: `${BASE_URL}/topics/${t.slug}`, lastModified: t.updated, priority: 0.8 })),
    ...blogPosts.map((p) => ({ url: `${BASE_URL}/blog/${p.slug}`, lastModified: p.date, priority: 0.5 })),
  ];
}

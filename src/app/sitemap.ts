import type { MetadataRoute } from "next";
import { postPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/schema";
import { topics } from "@/content/topics";
import { blogPosts } from "@/content/blog";
import { handoutPagePath, handoutPages } from "@/content/handout-pages";

const pages = [
  "/",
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
  "/services",
  "/contact",
  "/accessibility-disclaimer",
  "/anti-discriminatory-policy",
  "/disclaimer",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: absoluteUrl(path), changeFrequency: "weekly" as const, priority: path === "/" ? 1 : 0.7 })),
    ...topics.map((t) => ({ url: absoluteUrl(`/topics/${t.slug}`), lastModified: t.updated, priority: 0.8 })),
    ...handoutPages.map((p) => ({ url: absoluteUrl(handoutPagePath(p.slug)), lastModified: p.published, priority: 0.7 })),
    ...blogPosts.map((p) => ({ url: absoluteUrl(postPath(p.slug)), lastModified: p.date, priority: 0.5 })),
  ];
}

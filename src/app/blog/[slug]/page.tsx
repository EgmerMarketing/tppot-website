import type { Metadata } from "next";
import BlogPostPage, { blogPostMetadata } from "@/components/page/BlogPostPage";
import { blogPosts } from "@/content/blog";
import { oldPostSlugs } from "@/lib/routes";

// Only posts that were never on the old site live here. The rest are served at
// their old root paths by src/app/[slug]; any other slug is a 404.
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.filter((p) => !oldPostSlugs[p.slug]).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return blogPostMetadata((await params).slug);
}

export default async function Page({ params }: Props) {
  return <BlogPostPage slug={(await params).slug} />;
}

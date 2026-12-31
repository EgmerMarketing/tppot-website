import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostPage, { blogPostMetadata } from "@/components/page/BlogPostPage";
import { oldPostSlugs } from "@/lib/routes";

// Blog posts from the old WordPress site, at their exact old root paths.
// Any other root slug is a 404; real pages have their own folders and win.
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

const contentSlug = (oldSlug: string) => Object.keys(oldPostSlugs).find((slug) => oldPostSlugs[slug] === oldSlug);

export function generateStaticParams() {
  return Object.values(oldPostSlugs).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = contentSlug((await params).slug);
  return slug ? blogPostMetadata(slug) : {};
}

export default async function Page({ params }: Props) {
  const slug = contentSlug((await params).slug);
  if (!slug) notFound();
  return <BlogPostPage slug={slug} />;
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { marked } from "marked";
import PageIntro from "@/components/page/PageIntro";
import { ArrowLink, Byline, Container } from "@/components/page/Blocks";
import { ClosingBand, SignupPanel } from "@/components/page/Shared";
import { getAllBlogSlugs, getBlogBySlug } from "@/content/blog";
import { isParentPost } from "@/content/blog/audience";
import { BASE_URL, articleSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogBySlug((await params).slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt, alternates: { canonical: `/blog/${post.slug}` } };
}

/** Posts open with "# Title"; the page H1 already carries it, so drop it. */
function render(markdown: string): string {
  const body = markdown.replace(/^\s*#\s+.+\n+/, "");
  return marked(body, { async: false }) as string;
}

export default async function PostPage({ params }: Props) {
  const post = getBlogBySlug((await params).slug);
  if (!post) notFound();
  const parent = isParentPost(post.slug);
  const listing = parent ? { name: "Blog", href: "/blog" } : { name: "For Professionals", href: "/for-professionals" };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleSchema({
              headline: post.title,
              description: post.excerpt,
              datePublished: post.date,
              dateModified: post.date,
              url: `${BASE_URL}/blog/${post.slug}`,
            }),
          ),
        }}
      />
      <PageIntro title={post.title} wide crumbs={[listing, { name: post.title, href: `/blog/${post.slug}` }]} disclaimer={parent} />
      <Container className="pt-12 lg:pt-16">
        <Byline updated={post.date} label="Published" />
        <div className="prose mt-10" dangerouslySetInnerHTML={{ __html: render(post.content) }} />
        <p className="mt-12 max-w-[68ch] border-t border-line pt-6 font-sans text-[0.9375rem] text-muted">
          Melissa offers support, not medical advice. Please talk with your doctor about physical or mental health concerns.
          If you or your baby are in danger, call 911.
        </p>
        <ArrowLink href={listing.href} className="mt-6">
          {parent ? "More from the blog" : "More for professionals"}
        </ArrowLink>
      </Container>
      {parent && <SignupPanel source={`post-${post.slug}`} />}
      <ClosingBand />
    </>
  );
}

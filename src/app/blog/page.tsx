import type { Metadata } from "next";
import Link from "@/components/site/Link";
import PageIntro from "@/components/page/PageIntro";
import { Container, Section } from "@/components/page/Blocks";
import { ClosingBand, SignupPanel } from "@/components/page/Shared";
import { blogPosts } from "@/content/blog";
import { isParentPost, parentPostTopic } from "@/content/blog/audience";
import FramedPhoto from "@/components/page/FramedPhoto";
import { postPhotos } from "@/lib/photos";
import { postPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Postpartum Questions Answered by an Occupational Therapist",
  description:
    "Practical ideas for life after a baby from occupational therapist Melissa O'Neal, OTR/L, written for tired parents. Short enough to read during a feed.",
  alternates: { canonical: "/blog" },
};

const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

export default function BlogPage() {
  const posts = blogPosts.filter((p) => isParentPost(p.slug));
  return (
    <>
      <PageIntro
        title="Postpartum Questions Answered by an Occupational Therapist"
        wide
        crumbs={[{ name: "Blog", href: "/blog" }]}
        lead="Practical ideas from an occupational therapist, written for tired parents. Short enough to read during a feed."
        disclaimer
      />
      <Section id="posts" title="Real life after a baby">
        <ul className="max-w-[56rem] border-b border-line">
          {posts.map((post) => (
            <li key={post.slug} className="border-t border-line">
              <article className="group relative grid gap-5 py-8 sm:grid-cols-[13rem_1fr] sm:gap-8 md:grid-cols-[16rem_1fr] md:gap-10">
                {postPhotos[post.slug] && (
                  <FramedPhoto
                    photo={postPhotos[post.slug]}
                    aspect="aspect-[3/2]"
                    rounded="rounded-frame-sm"
                    sizes="(min-width: 768px) 16rem, (min-width: 640px) 13rem, 100vw"
                    position={post.slug === "welcome-to-the-postpartum-ot" ? "50% 25%" : "center"}
                  />
                )}
                <div>
                  <p className="font-sans text-[0.875rem] text-muted">
                    {parentPostTopic[post.slug]}, <time dateTime={post.date} className="tabular-nums">{fmt(post.date)}</time>
                  </p>
                  <h3 className="t-h3 mt-2">
                    <Link
                      href={postPath(post.slug)}
                      className="underline decoration-transparent decoration-[1.5px] underline-offset-[6px] transition-[text-decoration-color] duration-300 after:absolute after:inset-0 group-hover:decoration-current"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 max-w-[64ch] text-muted">{post.excerpt}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>
      <Container>
        <p className="max-w-[60ch] text-muted">
          Writing for professionals lives on the{" "}
          <Link href="/services#writing" className="tlink text-heading">
            For Professionals
          </Link>{" "}
          page.
        </p>
      </Container>
      <SignupPanel source="blog" />
      <ClosingBand />
    </>
  );
}

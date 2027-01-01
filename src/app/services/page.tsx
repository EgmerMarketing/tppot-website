import type { Metadata } from "next";
import Link from "@/components/site/Link";
import PageIntro from "@/components/page/PageIntro";
import FramedPhoto from "@/components/page/FramedPhoto";
import { melissaPhotos, postPhotos } from "@/lib/photos";
import { List, Section } from "@/components/page/Blocks";
import { ClosingBand } from "@/components/page/Shared";
import { blogPosts } from "@/content/blog";
import { isParentPost } from "@/content/blog/audience";
import { postPath } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Postpartum OT Resources for Healthcare Professionals",
  description:
    "For OTs, therapists, lactation consultants, doulas and pelvic health providers: be a Functional Fourth Trimester guest, lead a session, and read Melissa's writing on postpartum practice.",
  alternates: { canonical: "/services" },
};

/*
  Copy doc (Nov 4, 2026). Only the offers that are free to apply are shown.
  The resource directory, the professional community, tools and training,
  discovery calls and the professional Facebook group wait on Melissa's
  decisions (plan question 11) and attorney review.
*/
export default function ForProfessionalsPage() {
  const writing = blogPosts.filter((p) => !isParentPost(p.slug));
  return (
    <>
      <PageIntro
        title="Postpartum OT Resources for Healthcare Professionals"
        wide
        crumbs={[{ name: "For Professionals", href: "/services" }]}
        lead="Are you an OT, therapist, lactation consultant, doula, pelvic health provider or other professional serving new families? Here is how to work with Melissa."
      />

      <Section id="podcast-guest" title="Be a guest on Functional Fourth Trimester">
        <div className="grid items-start gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="max-w-[60ch] text-[1.0625rem] leading-[1.75]">
              Share what you wish every new family knew. Melissa looks for conversations that are warm, practical and useful
              for parents. Free to apply.
            </p>
            <Link href="/contact?as=professional" className="btn btn-primary mt-8">
              Apply to be a guest
            </Link>
          </div>
          <FramedPhoto
            photo={melissaPhotos.beachSunrise}
            aspect="aspect-[4/5]"
            sizes="(min-width: 768px) 20rem, 100vw"
            className="w-full max-w-[20rem] md:col-span-4 md:col-start-9"
          />
        </div>
      </Section>

      <Section id="lead-a-session" title="Lead a support group session" className="border-t border-line">
        <p className="max-w-[60ch] text-[1.0625rem] leading-[1.75]">
          Apply to teach a topic in Melissa&apos;s live support sessions for parents. Free to apply. Good sessions are:
        </p>
        <div className="mt-5">
          <List items={["Practical", "Evidence based", "Respectful of every family", "Free of sales pitches"]} />
        </div>
        <Link href="/contact?as=professional" className="btn btn-primary mt-8">
          Apply to lead a session
        </Link>
      </Section>

      <Section id="writing" title="Writing for postpartum professionals" className="border-t border-line">
        <ul className="max-w-[56rem] border-b border-line">
          {writing.map((post) => (
            <li key={post.slug} className="border-t border-line py-6">
              <Link href={postPath(post.slug)} className="group grid gap-5 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-8">
                {postPhotos[post.slug] && (
                  <FramedPhoto
                    photo={postPhotos[post.slug]}
                    aspect="aspect-[3/2]"
                    rounded="rounded-frame-sm"
                    sizes="(min-width: 640px) 11rem, 100vw"
                    className="max-sm:hidden"
                  />
                )}
                <div>
                  <h3 className="t-h3 underline decoration-transparent decoration-[1.5px] underline-offset-[6px] transition-[text-decoration-color] duration-300 group-hover:decoration-current">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 max-w-[64ch] text-muted">{post.excerpt}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingBand showHelp={false} />
    </>
  );
}

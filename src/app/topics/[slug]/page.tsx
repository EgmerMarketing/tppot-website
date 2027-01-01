import type { Metadata } from "next";
import Link from "@/components/site/Link";
import { notFound } from "next/navigation";
import PageIntro from "@/components/page/PageIntro";
import { ArrowLink, Byline, Capsule, Container, HelpBox, List, Section } from "@/components/page/Blocks";
import { ClosingBand, EpisodeList, HandoutCards, SignupPanel } from "@/components/page/Shared";
import TopicQaSection from "@/components/topic/TopicQaSection";
import { getTopic, topics } from "@/content/topics";
import { handoutsFor } from "@/content/handouts";
import { getBlogBySlug } from "@/content/blog";
import { getEpisodes } from "@/lib/podcast";
import { episodesForTopic } from "@/lib/episode-topics";
import { postPath } from "@/lib/routes";
import { BASE_URL, absoluteUrl, articleSchema } from "@/lib/schema";
import { companionForTopic, topicQaItems } from "@/lib/topic-qa";
import FramedPhoto from "@/components/page/FramedPhoto";
import { topicPhotos } from "@/lib/photos";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = getTopic((await params).slug);
  if (!topic) return {};
  return {
    title: topic.title,
    description: topic.description,
    alternates: { canonical: `/topics/${topic.slug}` },
  };
}

export default async function TopicPage({ params }: Props) {
  const topic = getTopic((await params).slug);
  if (!topic) notFound();

  const episodes = episodesForTopic(await getEpisodes(), topic.slug);
  const topicHandouts = handoutsFor(topic.slug);
  const posts = topic.relatedPosts.map(getBlogBySlug).filter((p) => p !== undefined);
  const photo = topicPhotos[topic.slug];
  const others = topics.filter((t) => t.slug !== topic.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleSchema({
              headline: topic.h1,
              description: topic.description,
              datePublished: topic.updated,
              dateModified: topic.updated,
              url: absoluteUrl(`/topics/${topic.slug}`),
              image: photo ? `${BASE_URL}${photo.src}` : undefined,
            }),
          ),
        }}
      />
      <PageIntro
        title={topic.h1}
        wide
        crumbs={[
          { name: "Topics", href: "/topics" },
          { name: topic.name, href: `/topics/${topic.slug}` },
        ]}
        disclaimer
      />

      {topic.safety && <HelpBox />}
      <Capsule>{topic.capsule}</Capsule>
      <Container className="mt-6">
        <Byline updated={topic.updated} />
        {photo && (
          <FramedPhoto photo={photo} sizes="(min-width: 1024px) 56rem, 100vw" className="mt-12 max-w-[56rem]" />
        )}
      </Container>

      <TopicQaSection
        title={`${topic.name}: questions parents ask`}
        items={topicQaItems(topic)}
        companion={companionForTopic(topic, episodes, topicHandouts)}
      />

      <Section id="when-to-call" title="When to call your provider" className="pt-0 lg:pt-0">
        <List items={topic.whenToCall} />
        <ArrowLink href="/need-help-now" className="mt-6">
          Urgent warning signs and help lines
        </ArrowLink>
      </Section>

      {episodes.length > 0 && (
        <Section id="episodes" title="Related Functional Fourth Trimester episodes" className="pt-0 lg:pt-0">
          <EpisodeList episodes={episodes} />
          <ArrowLink href="/podcast" className="mt-6">
            All episodes
          </ArrowLink>
        </Section>
      )}

      {posts.length > 0 && (
        <Section id="posts" title="Related reading" className="pt-0 lg:pt-0">
          <ul className="max-w-[48rem] border-b border-line">
            {posts.map((post) => (
              <li key={post.slug} className="border-t border-line py-6">
                <Link href={postPath(post.slug)} className="group block">
                  <h3 className="t-h3 underline decoration-transparent decoration-[1.5px] underline-offset-[6px] transition-[text-decoration-color] duration-300 group-hover:decoration-current">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-muted">{post.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {topicHandouts.length > 0 && (
        <Section
          id="handouts"
          title="Free handouts for this topic"
          intro={
            topicHandouts.every((h) => h.href)
              ? topicHandouts.every((h) => h.page)
                ? "Read it right here on the site, or download the free PDF to print or save to your phone."
                : topicHandouts.some((h) => h.page)
                ? "Free PDFs to print or save to your phone. Some can also be read right here on the site."
                : "Download these guides as free PDFs to print or save to your phone."
              : topicHandouts.some((h) => h.href)
              ? "Download the guides marked ready below as free PDFs. Sign up below to hear when the remaining handouts are added."
              : "Melissa's handouts are being prepared for download. Sign up below and you'll hear when they're ready."
          }
          className="pt-0 lg:pt-0"
        >
          <HandoutCards items={topicHandouts} />
        </Section>
      )}

      <SignupPanel source={`topic-${topic.slug}`} />

      <Section id="more-topics" title="More postpartum topics" className="pt-0 lg:pt-0">
        <ul className="flex flex-wrap gap-x-8 gap-y-1">
          {others.map((t) => (
            <li key={t.slug}>
              <ArrowLink href={`/topics/${t.slug}`}>{t.name}</ArrowLink>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingBand />
    </>
  );
}

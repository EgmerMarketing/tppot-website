import type { Metadata } from "next";
import Link from "@/components/site/Link";
import PageIntro from "@/components/page/PageIntro";
import { ArrowLink, Container, Section } from "@/components/page/Blocks";
import { ClosingBand, SignupPanel } from "@/components/page/Shared";
import EpisodePlayer from "@/components/site/EpisodePlayer";
import TopicListeningGuide, { type GuideTopic } from "@/components/site/TopicListeningGuide";
import { formatEpisodeDate, getEpisodes } from "@/lib/podcast";
import { groupEpisodesByTopic } from "@/lib/episode-topics";
import { PODCAST, episodeAnchor, podcastEpisodeSchemas, podcastSeriesSchema } from "@/lib/schema";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Functional Fourth Trimester: The Postpartum Podcast for New Parents",
  description:
    "Honest conversations about life after a baby with occupational therapist Melissa O'Neal, OTR/L, and guests: sleep, feeding, birth stories, going back to work and more.",
  alternates: { canonical: "/podcast" },
};

/** First sentence of the feed summary, used as the one-line takeaway on the featured pick. */
function firstSentence(summary: string): string {
  const match = summary.match(/^.*?[.!?](?=\s|$)/);
  return (match ? match[0] : summary).trim();
}

const anchor = episodeAnchor;

export default async function PodcastPage() {
  const episodes = await getEpisodes();
  const topics: GuideTopic[] = groupEpisodesByTopic(episodes).map((topic) => ({
    id: topic.id,
    label: topic.label,
    cue: topic.cue,
    moreNoun: topic.moreNoun,
    episodes: topic.items.map((e) => ({
      id: e.id,
      anchor: anchor(e.id),
      title: e.title,
      number: e.number,
      date: formatEpisodeDate(e.date),
      minutes: e.minutes,
      excerpt: firstSentence(e.summary),
      audio: e.audio,
    })),
  }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(podcastSeriesSchema()) }} />
      {episodes.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(podcastEpisodeSchemas(episodes)) }}
        />
      )}
      <PageIntro
        title="The Postpartum Podcast for New Parents: Functional Fourth Trimester"
        wide
        crumbs={[{ name: "Podcast", href: "/podcast" }]}
        lead="Honest conversations about life after a baby. Melissa talks with parents and experts about the real stuff, from sleep and feeding to going back to work and births that didn't go as planned."
        disclaimer
      >
        <div className="flex flex-wrap gap-3">
          <a href={PODCAST.apple} className="btn btn-on-navy">
            Apple Podcasts
          </a>
          <a href={PODCAST.spotify} className="btn btn-outline-on-navy">
            Spotify
          </a>
        </div>
      </PageIntro>

      <Section
        id="latest"
        title="Latest Functional Fourth Trimester episodes"
        intro={episodes.length > 0 ? `${episodes.length} episodes, newest first.` : undefined}
      >
        {episodes.length === 0 ? (
          <p className="max-w-[60ch] text-muted">
            Episodes are loading slowly right now. You can listen on Apple Podcasts or Spotify in the meantime.
          </p>
        ) : (
          <ol className="border-t border-line">
            {episodes.map((episode) => (
              <li key={episode.id} id={anchor(episode.id)} className="scroll-mt-28 border-b border-line">
                <article className="grid gap-5 py-8 md:grid-cols-[6rem_1fr_auto] md:items-center md:gap-10">
                  <p aria-hidden="true" className="font-serif text-[2.75rem] italic leading-none text-accent-display">
                    {episode.number ?? "New"}
                  </p>
                  <div>
                    <h3 className="t-h3">
                      {episode.number ? <span className="sr-only">Episode {episode.number}: </span> : null}
                      {episode.title}
                    </h3>
                    <p className="mt-2 font-sans text-[0.875rem] tabular-nums text-muted">
                      {formatEpisodeDate(episode.date)}
                      {episode.minutes ? `, ${episode.minutes} minutes` : ""}
                    </p>
                    <p className="mt-3 max-w-[68ch] text-muted">{episode.summary}</p>
                  </div>
                  {episode.audio && <EpisodePlayer src={episode.audio} title={episode.title} size="lg" />}
                </article>
              </li>
            ))}
          </ol>
        )}
      </Section>

      {topics.length > 0 && (
        <Section
          id="by-topic"
          title="Postpartum podcast episodes by topic"
          intro="Pick what you need right now, and start with the episode that fits."
          className="pt-0 lg:pt-0"
        >
          <TopicListeningGuide topics={topics} />
        </Section>
      )}

      <Section id="listen" title="Listen on Apple Podcasts or Spotify" className="border-t border-line">
        <div className="flex flex-wrap gap-3">
          <a href={PODCAST.apple} className="btn btn-primary">
            Apple Podcasts
          </a>
          <a href={PODCAST.spotify} className="btn btn-secondary">
            Spotify
          </a>
        </div>
      </Section>

      <Section id="host" title="About the host, Melissa O'Neal, OTR/L" className="border-t border-line">
        <p className="max-w-[60ch] text-[1.0625rem] leading-[1.75]">
          Melissa is an occupational therapist and the host of Functional Fourth Trimester. Her focus is daily life after
          birth: the routines, roles and small tasks that suddenly feel hard, for moms, dads and everyone helping at home.
        </p>
        <ArrowLink href="/about" className="mt-6">
          Meet Melissa
        </ArrowLink>
      </Section>

      <Container>
        <p className="max-w-[60ch] text-muted">
          Are you a professional with something useful for parents?{" "}
          <Link href="/services#podcast-guest" className="tlink text-heading">
            Apply to be a guest
          </Link>
          .
        </p>
      </Container>

      <SignupPanel source="podcast" />
      <ClosingBand />
    </>
  );
}

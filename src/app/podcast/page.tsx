import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/page/PageIntro";
import { ArrowLink, Container, Section } from "@/components/page/Blocks";
import { ClosingBand, SignupPanel } from "@/components/page/Shared";
import EpisodePlayer from "@/components/site/EpisodePlayer";
import { formatEpisodeDate, getEpisodes } from "@/lib/podcast";
import { episodesForGroup, podcastGroups } from "@/lib/episode-topics";
import { PODCAST, podcastSeriesSchema } from "@/lib/schema";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Functional Fourth Trimester: The Postpartum Podcast for New Parents",
  description:
    "Honest conversations about life after a baby with occupational therapist Melissa O'Neal, OTR/L, and guests: sleep, feeding, birth stories, going back to work and more.",
  alternates: { canonical: "/podcast" },
};

const anchor = (id: string) => `episode-${id.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;

export default async function PodcastPage() {
  const episodes = await getEpisodes();
  const groups = podcastGroups
    .map((g) => ({ ...g, items: episodesForGroup(episodes, g.pattern) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(podcastSeriesSchema()) }} />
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

      {groups.length > 0 && (
        <Section id="by-topic" title="Postpartum podcast episodes by topic" className="pt-0 lg:pt-0">
          <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {groups.map((group) => (
              <div key={group.id} className="border-t-[1.5px] border-heading pt-5">
                <h3 className="t-h3">{group.label}</h3>
                <ul className="mt-4 space-y-1">
                  {group.items.map((e) => (
                    <li key={e.id}>
                      <a href={`#${anchor(e.id)}`} className="inline-flex min-h-11 items-center py-1 text-[1rem] leading-snug text-ink underline decoration-line underline-offset-4 hover:decoration-current">
                        {e.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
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
          <Link href="/for-professionals#podcast-guest" className="tlink text-heading">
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

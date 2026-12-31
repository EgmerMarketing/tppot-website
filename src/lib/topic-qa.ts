import type { Handout } from "@/content/handouts";
import { companionCopyFor } from "@/content/topic-companion";
import type { Topic } from "@/content/topics";
import { episodeAnchor } from "@/lib/schema";
import type { Episode } from "@/lib/podcast";

export type TopicQaItem = {
  id: string;
  q: string;
  a: string[];
};

export type TopicCompanion = {
  description: string;
  listenHref: string;
  listenLabel: string;
  /** Web page version of the handout, when it has one. */
  handoutPageHref?: string;
  handoutPageLabel?: string;
  handoutHref?: string;
  handoutLabel?: string;
};

/** Stable slug for a question heading, unique within one page. */
export function questionAnchorId(question: string, used: Set<string>): string {
  const base =
    question
      .toLowerCase()
      .replace(/['’]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "question";
  let id = base;
  let n = 2;
  while (used.has(id)) {
    id = `${base}-${n}`;
    n += 1;
  }
  used.add(id);
  return id;
}

export function topicQaItems(topic: Topic): TopicQaItem[] {
  const used = new Set<string>();
  return topic.questions.map((item) => ({
    id: questionAnchorId(item.q, used),
    q: item.q,
    a: item.a,
  }));
}

/**
 * Companion links for a topic page. A related episode becomes a dedicated
 * listen link; otherwise the podcast hub is used. The printable link appears
 * only when a topic handout already has a hosted PDF.
 */
export function companionForTopic(
  topic: Topic,
  episodes: Episode[],
  topicHandouts: Handout[],
): TopicCompanion {
  const copy = companionCopyFor(topic.slug);
  const episode = episodes[0];
  const handout =
    topicHandouts.find((item) => item.href && copy.handoutId && item.id === copy.handoutId) ??
    topicHandouts.find((item) => item.href);

  return {
    description: copy.description,
    listenHref: episode ? `/podcast#${episodeAnchor(episode.id)}` : "/podcast",
    listenLabel: episode
      ? `Listen to the ${copy.listenNoun} episode`
      : "Listen to Mothered World Podcast",
    ...(handout?.page
      ? {
          handoutPageHref: handout.page,
          handoutPageLabel: `Read the ${copy.handoutNoun} handout`,
        }
      : {}),
    ...(handout?.href
      ? {
          handoutHref: handout.href,
          handoutLabel: `Download the printable ${copy.handoutNoun} handout (PDF)`,
        }
      : {}),
  };
}

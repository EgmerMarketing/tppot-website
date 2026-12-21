import type { Episode } from "@/lib/podcast";

/*
  The feed has no topic tags, so episodes are grouped by words in their
  titles. Each pattern was checked by hand against the 26 titles in the
  feed on Dec 4, 2026. A new episode lands in a group only when its title
  matches; otherwise it still shows in the full list.
*/

/** Topic page slug to the title pattern for its related episodes. */
const topicPatterns: Record<string, RegExp> = {
  "postpartum-sleep": /sleep|wired and tired/i,
  "feeding-routines": /feed|breastfeed|pump/i,
  "postpartum-recovery": /c-section|pelvic floor recovery|pain and leaking|hormonal|movement over exercise/i,
  "newborn-daily-routine": /tummy time|toy|multiple|infant massage|power of touch|daily life|return to work/i,
  "postpartum-mental-load-identity": /baby blues|self-care|mental wellness|postpartum gap|birth doesn/i,
  "dads-and-partners": /postpartum gap|baby blues/i,
};

export function episodesForTopic(episodes: Episode[], topic: string, limit = 4): Episode[] {
  const pattern = topicPatterns[topic];
  if (!pattern) return [];
  return episodes.filter((e) => pattern.test(e.title)).slice(0, limit);
}

export function episodesForGroup(episodes: Episode[], pattern: RegExp): Episode[] {
  return episodes.filter((e) => pattern.test(e.title));
}

/*
  Podcast page "episodes by topic" listening guide (Dec 20, 2026).
  Six balanced topics replace the earlier seven uneven groups: "Going back
  to work" held one episode that already sits under Feeding, "Birth stories
  and recovery" held nine episodes across two different needs, and
  "Multiples" held one, now listed under Sleep and real-life routines.
  Patterns are checked in order and each episode joins the first topic it
  matches, so no episode is listed twice. An episode that matches no topic
  (such as Episode 1, the welcome episode) still shows in "Latest episodes".
*/
export const podcastTopics = [
  {
    id: "recovery",
    label: "Physical and pelvic floor recovery",
    cue: "What's normal, what isn't, and how to actually heal.",
    moreNoun: ["recovery episode", "recovery episodes"],
    pattern: /pain and leaking|c-section recovery|pelvic floor recovery|hormonal link/i,
  },
  {
    id: "birth-stories",
    label: "Birth stories, trauma and NICU",
    cue: "Honest stories for births that didn't go as planned.",
    moreNoun: ["birth story episode", "birth story episodes"],
    pattern: /preeclampsia|nicu|birth doesn/i,
  },
  {
    id: "feeding",
    label: "Feeding",
    cue: "Breastfeeding, pumping, intolerances, and returning to work.",
    moreNoun: ["feeding episode", "feeding episodes"],
    pattern: /feed|breastfeed|pump/i,
  },
  {
    id: "sleep",
    label: "Sleep and real-life routines",
    cue: "Calmer nights, wake windows, and surviving busy days.",
    moreNoun: ["sleep and routine episode", "sleep and routine episodes"],
    pattern: /sleep|wired and tired|multiple/i,
  },
  {
    id: "development",
    label: "Baby development",
    cue: "Tummy time, milestones, infant massage, and early movement.",
    moreNoun: ["baby development episode", "baby development episodes"],
    pattern: /tummy time|toy|infant massage|power of touch|pediatric pelvic/i,
  },
  {
    id: "mental-health",
    label: "Mental health",
    cue: "Support for overwhelm, identity shifts, and postpartum mood.",
    moreNoun: ["mental health episode", "mental health episodes"],
    pattern: /baby blues|self-care|mental wellness|postpartum gap/i,
  },
] as const;

export type PodcastTopicGroup = {
  id: string;
  label: string;
  cue: string;
  moreNoun: readonly [string, string];
  items: Episode[];
};

/** Groups episodes newest first under the six podcast topics, dropping empty topics. */
export function groupEpisodesByTopic(episodes: Episode[]): PodcastTopicGroup[] {
  const buckets = new Map<string, Episode[]>(podcastTopics.map((t) => [t.id, []]));
  for (const episode of episodes) {
    const topic = podcastTopics.find((t) => t.pattern.test(episode.title));
    if (topic) buckets.get(topic.id)!.push(episode);
  }
  return podcastTopics
    .map((topic) => ({
      id: topic.id,
      label: topic.label,
      cue: topic.cue,
      moreNoun: topic.moreNoun,
      items: buckets.get(topic.id)!,
    }))
    .filter((topic) => topic.items.length > 0);
}

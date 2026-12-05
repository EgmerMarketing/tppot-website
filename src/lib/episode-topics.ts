import type { Episode } from "@/lib/podcast";

/*
  The feed has no topic tags, so episodes are grouped by words in their
  titles. Each pattern was checked by hand against the 26 titles in the
  feed on Dec 4, 2026. A new episode lands in a group only when its title
  matches; otherwise it still shows in the full list.
*/

/** Podcast page groups, from the copy doc's "Browse by topic" list. */
export const podcastGroups = [
  { id: "sleep", label: "Sleep", pattern: /sleep|wired and tired/i },
  { id: "feeding", label: "Feeding", pattern: /feed|breastfeed|pump/i },
  { id: "development", label: "Baby development", pattern: /tummy time|toy|infant massage|power of touch|pediatric pelvic/i },
  { id: "mental-health", label: "Mental health", pattern: /baby blues|self-care|mental wellness|postpartum gap/i },
  { id: "birth", label: "Birth stories and recovery", pattern: /birth doesn|story|c-section|nicu|pelvic floor recovery|pain and leaking|preeclampsia|hormonal/i },
  { id: "work", label: "Going back to work", pattern: /return to work/i },
  { id: "multiples", label: "Multiples", pattern: /multiple/i },
] as const;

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

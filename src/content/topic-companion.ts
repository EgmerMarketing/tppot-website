/*
  Companion card copy for topic Q&A pages (Direction 1). Podcast and handout
  URLs are resolved at render time from live episode matches and handout PDFs.
*/

export type TopicCompanionCopy = {
  /** Short noun used in "Listen to the [noun] episode". */
  listenNoun: string;
  /** Short noun used in "Download the printable [noun] handout". */
  handoutNoun: string;
  /** For Families handout id for the printable link. Falls back to the first downloadable topic handout. */
  handoutId?: string;
  /** Two-line companion description. No em or en dashes. */
  description: string;
};

export const topicCompanionCopy: Record<string, TopicCompanionCopy> = {
  "postpartum-sleep": {
    listenNoun: "postpartum sleep",
    handoutNoun: "sleep",
    handoutId: "safe-sleep-basics",
    description:
      "Hear Melissa talk through safe sleep, wake windows and night shifts in a short episode made for tired parents.",
  },
  "feeding-routines": {
    listenNoun: "feeding",
    handoutNoun: "feeding",
    handoutId: "night-weaning-readiness",
    description:
      "Hear Melissa walk through hunger cues, pumping plans and sharing the feeding work in a short episode made for tired parents.",
  },
  "newborn-daily-routine": {
    listenNoun: "newborn routine",
    handoutNoun: "routine",
    handoutId: "first-12-weeks-start-here",
    description:
      "Hear Melissa walk through gentle daily rhythms, home setup tips and returning to work in a short episode made for tired parents.",
  },
  "postpartum-recovery": {
    listenNoun: "recovery",
    handoutNoun: "recovery",
    handoutId: "body-after-birth",
    description:
      "Hear Melissa talk through healing, daily tasks and when to call your provider in a short episode made for tired parents.",
  },
  "postpartum-mental-load-identity": {
    listenNoun: "mental load",
    handoutNoun: "mental load",
    handoutId: "feelings-after-birth",
    description:
      "Hear Melissa talk through identity shifts, baby blues and asking for support in a short episode made for tired parents.",
  },
  "dads-and-partners": {
    listenNoun: "partners",
    handoutNoun: "Conversation Starters",
    handoutId: "conversation-starters",
    description:
      "Hear Melissa talk through practical ways partners can step in, and how to look after yourself too, in a short episode made for tired parents.",
  },
};

export function companionCopyFor(slug: string): TopicCompanionCopy {
  return (
    topicCompanionCopy[slug] ?? {
      listenNoun: "topic",
      handoutNoun: "topic",
      description:
        "Hear Melissa talk through this topic in a short episode made for tired parents.",
    }
  );
}

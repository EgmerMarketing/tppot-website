import { familyHandoutsFor } from "@/content/family-handouts";

/*
  Melissa's coming-soon handouts. These stay without an href until their PDFs
  are ready. Live "For Families" PDFs are in src/content/family-handouts.ts.
*/
export type Handout = {
  title: string;
  topic: string;
  blurb: string;
  /** Topic page slugs this handout belongs to. */
  topics: string[];
  audience: "parents" | "family";
  /** Hosted PDF path under /handouts/ when available for direct download. */
  href?: string;
  /** Card anchor id (/resources#id). Set on For Families handouts. */
  id?: string;
};

export const handouts: Handout[] = [
  {
    title: "Sleep Schedules and Wake Windows",
    topic: "Sleep",
    blurb: "Tired cues and common wake windows, as a guide and not a rule.",
    topics: ["postpartum-sleep"],
    audience: "parents",
  },
  {
    title: "Short Naps",
    topic: "Sleep",
    blurb: "What is normal, and when to look closer.",
    topics: ["postpartum-sleep"],
    audience: "parents",
  },
  {
    title: "Split Nights",
    topic: "Sleep",
    blurb: "What to do when your baby is wide awake at 2 AM.",
    topics: ["postpartum-sleep"],
    audience: "parents",
  },
  {
    title: "Moving to a Crib",
    topic: "Sleep",
    blurb: "Gentle ways to move from your bed or room to a crib.",
    topics: ["postpartum-sleep"],
    audience: "parents",
  },
  {
    title: "Tummy Time Doesn't Have to Happen on the Floor",
    topic: "Daily life",
    blurb: "Ideas on your chest, your lap and in your arms.",
    topics: ["newborn-daily-routine"],
    audience: "parents",
  },
  {
    title: "Traveling with a Baby",
    topic: "Daily life",
    blurb: "Tips for flights, car trips and sleeping away from home.",
    topics: ["newborn-daily-routine"],
    audience: "parents",
  },
  {
    title: "Conversation Starters",
    topic: "For family and friends",
    blurb: 'Better questions than "How are you?"',
    topics: ["postpartum-mental-load-identity", "dads-and-partners"],
    audience: "family",
  },
];

/** Topic page handouts: downloadable For Families guides first, then coming soon. */
export function handoutsFor(topic: string): Handout[] {
  return [...familyHandoutsFor(topic), ...handouts.filter((h) => h.topics.includes(topic))];
}

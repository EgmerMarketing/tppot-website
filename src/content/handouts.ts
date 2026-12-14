/*
  Melissa's existing family handouts, titles and card text from the copy doc
  (Nov 4, 2026). The files themselves have not been sent yet, so nothing
  links to a download. Postpartum Plan and Who to Call are new and still need
  writing; they stay off the site until they exist.
*/
export type Handout = {
  title: string;
  topic: string;
  blurb: string;
  /** Topic page slugs this handout belongs to. */
  topics: string[];
  audience: "parents" | "family";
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
    title: "Night Weaning",
    topic: "Feeding",
    blurb: "Gentle approaches for families who feel ready, from 9 months.",
    topics: ["feeding-routines", "postpartum-sleep"],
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

export function handoutsFor(topic: string): Handout[] {
  return handouts.filter((h) => h.topics.includes(topic));
}

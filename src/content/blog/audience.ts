/*
  Parent posts show on /blog. Professional posts keep their URLs and are
  listed on /for-professionals (copy doc, Nov 4, 2026).
*/
export const parentPostSlugs = [
  "holiday-sleep-advice-you-didnt-ask-for",
  "gentle-night-weaning-without-losing-the-connection-you-love",
  "why-your-toddler-still-finds-you-at-3-am",
  "your-baby-isnt-difficult-theyre-wired-differently",
  "where-did-sleeping-through-the-night-even-come-from",
  "when-frequent-night-waking-isnt-just-a-phase",
  "maybe-we-were-never-supposed-to-mother-alone",
  "how-the-nervous-system-impacts-infant-sleep",
  "more-than-baby-blues",
  "the-invisible-weight",
  "welcome-to-the-postpartum-ot",
];

/** Parent topic label for each parent post. */
export const parentPostTopic: Record<string, string> = {
  "holiday-sleep-advice-you-didnt-ask-for": "Infant sleep",
  "gentle-night-weaning-without-losing-the-connection-you-love": "Feeding and sleep",
  "why-your-toddler-still-finds-you-at-3-am": "Toddler sleep",
  "your-baby-isnt-difficult-theyre-wired-differently": "Infant sleep",
  "where-did-sleeping-through-the-night-even-come-from": "Infant sleep",
  "when-frequent-night-waking-isnt-just-a-phase": "Infant sleep",
  "maybe-we-were-never-supposed-to-mother-alone": "Mental load and identity",
  "how-the-nervous-system-impacts-infant-sleep": "Infant sleep",
  "more-than-baby-blues": "Mood and mental health",
  "the-invisible-weight": "Mental load and identity",
  "welcome-to-the-postpartum-ot": "Getting started",
};

export const isParentPost = (slug: string) => parentPostSlugs.includes(slug);

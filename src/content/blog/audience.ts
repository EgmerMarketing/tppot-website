/*
  Parent posts show on /blog. Professional posts keep their URLs and are
  listed on /for-professionals (copy doc, Nov 4, 2026).
*/
export const parentPostSlugs = [
  "how-the-nervous-system-impacts-infant-sleep",
  "more-than-baby-blues",
  "the-invisible-weight",
  "welcome-to-the-postpartum-ot",
];

/** Parent topic label for each parent post. */
export const parentPostTopic: Record<string, string> = {
  "how-the-nervous-system-impacts-infant-sleep": "Infant sleep",
  "more-than-baby-blues": "Mood and mental health",
  "the-invisible-weight": "Mental load and identity",
  "welcome-to-the-postpartum-ot": "Getting started",
};

export const isParentPost = (slug: string) => parentPostSlugs.includes(slug);

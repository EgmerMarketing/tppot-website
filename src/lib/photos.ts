/*
  Photos already published on thepostpartumot.com (Tyler, Dec 15, 2026):
  Melissa's own photos and each post's featured image, pulled from the
  WordPress media library and resized with metadata stripped. Alt text
  describes only what is in the frame; no place is named.
*/
export type Photo = { src: string; width: number; height: number; alt: string };

const photo = (name: string, width: number, height: number, alt: string): Photo => ({
  src: `/photos/${name}.jpg`,
  width,
  height,
  alt,
});

export const melissaPhotos = {
  headshot: photo("melissa-headshot", 1489, 1600, "Melissa O'Neal, OTR/L, smiling outdoors"),
  overlook: photo("melissa-overlook", 1200, 1600, "Melissa O'Neal standing at a railing above the ocean"),
  beachSunrise: photo("melissa-beach-sunrise", 1200, 1600, "Melissa O'Neal standing on the beach as the sun sits low"),
  beach: photo("melissa-beach", 1200, 1600, "Melissa O'Neal standing on a sandy beach"),
};

/** Stock photos from the live site's home, about, services and contact pages. */
export const topicPhotos: Record<string, Photo> = {
  "postpartum-sleep": photo("topic-sleep", 1600, 1184, "A sleeping newborn held close in a parent's arms"),
  "feeding-routines": photo("topic-feeding", 1561, 1321, "A mother resting on a sofa while feeding her baby"),
  "newborn-daily-routine": photo("topic-routine", 1200, 750, "Two women smiling at a baby lying on a bed"),
  "postpartum-recovery": photo("topic-recovery", 1600, 1067, "A mother kissing her newborn beside a bright window"),
  "postpartum-mental-load-identity": photo("topic-mental-load", 1280, 853, "A mother sitting in tall grass holding her baby"),
  "dads-and-partners": photo("topic-partners", 1600, 1068, "A parent cradling a sleeping newborn's head"),
};

/** Featured image for each post, matching the live site. */
export const postPhotos: Record<string, Photo> = {
  "welcome-to-the-postpartum-ot": melissaPhotos.headshot,
  "the-power-of-showing-up": photo("post-showing-up", 1192, 1200, "A mother holding her sleeping newborn close"),
  "being-you-is-your-superpower": photo("post-superpower", 1045, 712, "A woman raising her fist against a warm sky"),
  "creating-moments-that-matter": photo("post-moments", 1600, 1007, "Two hands holding a small paper heart"),
  "the-invisible-weight": photo("post-invisible-weight", 1600, 1600, "A mother in soft light holding her baby close"),
  "getting-paid-for-postpartum-ot-services": photo("post-getting-paid", 1600, 1200, "An adult hand holding a newborn's tiny hand"),
  "self-settling-vs-self-soothing": photo("post-self-settling", 1600, 1164, "A newborn sleeping in a bassinet while an adult reads nearby"),
  "why-the-questions-we-ask-families-matter": photo("post-questions", 1600, 1067, "A family walking together on a boardwalk"),
  "the-ot-advantage": photo("post-ot-advantage", 1600, 1066, "A mother smiling at her yawning baby"),
  "from-overwhelmed-to-in-control": photo("post-overwhelmed", 1600, 1195, "A mother touching noses with her baby"),
  "why-knowing-what-to-do-isnt-enough": photo("post-knowing", 1600, 1200, "A person reading a book in afternoon light"),
  "how-to-stop-second-guessing": photo("post-second-guessing", 1600, 1068, "A smiling woman sitting on a white sofa"),
  "how-the-nervous-system-impacts-infant-sleep": photo("post-infant-sleep", 1600, 1066, "A yawning newborn in a knit hat beside a teddy bear"),
  "more-than-baby-blues": photo("post-baby-blues", 1555, 1037, "A mother holding her baby against her shoulder"),
  "maybe-we-were-never-supposed-to-mother-alone": topicPhotos["newborn-daily-routine"],
  "when-frequent-night-waking-isnt-just-a-phase": topicPhotos["postpartum-sleep"],
  "where-did-sleeping-through-the-night-even-come-from": photo("post-self-settling", 1600, 1164, "A newborn sleeping in a bassinet while an adult reads nearby"),
  "your-baby-isnt-difficult-theyre-wired-differently": photo("post-overwhelmed", 1600, 1195, "A mother touching noses with her baby"),
  "why-your-toddler-still-finds-you-at-3-am": topicPhotos["dads-and-partners"],
  "gentle-night-weaning-without-losing-the-connection-you-love": topicPhotos["feeding-routines"],
  "holiday-sleep-advice-you-didnt-ask-for": topicPhotos["postpartum-recovery"],
};

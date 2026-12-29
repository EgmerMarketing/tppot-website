import type { Handout } from "@/content/handouts";

/*
  Melissa's approved "For Families" handouts (Dec 29, 2026 set).

  To add a handout: copy its tagged PDF into public/handouts/ (keep the
  filename) and add one entry below. Titles are Melissa's, exactly as written.
  Pairings are symmetric at render time, so listing a pair on one side is
  enough, though both sides are listed here to match the PDFs.

  `id` is the stable card anchor on /resources (/resources#<id>). It must not
  clash with section ids on that page (handouts, family, safety, signup,
  for-families).
*/
export type FamilyHandout = Handout & {
  id: string;
  href: string;
  /** Ids of handouts in this set that pair with this one. */
  pairs: string[];
};

export const familyHandouts: FamilyHandout[] = [
  {
    id: "safe-sleep-basics",
    title: "Safe Sleep: The Basics",
    topic: "Safe sleep",
    blurb: "The safe sleep basics for your baby, in one printable guide.",
    topics: ["postpartum-sleep"],
    audience: "parents",
    href: "/handouts/For-Families-01-safe-sleep-1-basics.pdf",
    pairs: ["safe-sleep-harm-reduction"],
  },
  {
    id: "safe-sleep-harm-reduction",
    title: "Safe Sleep: Harm Reduction If You Fall Asleep or Bedshare",
    topic: "Safe sleep",
    blurb: "How to make sleep safer if you fall asleep with your baby or bedshare.",
    topics: ["postpartum-sleep"],
    audience: "parents",
    href: "/handouts/For-Families-02-safe-sleep-2-harm-reduction-if-you-fall-asleep-or-bedshare.pdf",
    pairs: ["safe-sleep-basics"],
  },
  {
    id: "night-weaning-readiness",
    title: "Night Weaning: Readiness and Safeguards",
    topic: "Night weaning",
    blurb: "Signs your family may be ready for night weaning, and the safeguards to check first.",
    topics: ["postpartum-sleep", "feeding-routines"],
    audience: "parents",
    href: "/handouts/For-Families-03-night-weaning-1-readiness-and-safeguards.pdf",
    pairs: ["night-weaning-dream-feeding", "night-weaning-gentle-steps"],
  },
  {
    id: "night-weaning-dream-feeding",
    title: "Night Weaning: Dream Feeding, What the Evidence Says",
    topic: "Night weaning",
    blurb: "What the evidence says about dream feeding.",
    topics: ["postpartum-sleep", "feeding-routines"],
    audience: "parents",
    href: "/handouts/For-Families-04-night-weaning-2-dream-feeding-what-the-evidence-says.pdf",
    pairs: ["night-weaning-readiness", "night-weaning-gentle-steps"],
  },
  {
    id: "night-weaning-gentle-steps",
    title: "Night Weaning: Gentle, Responsive Steps",
    topic: "Night weaning",
    blurb: "Gentle, responsive steps for reducing night feeds when your family is ready.",
    topics: ["postpartum-sleep", "feeding-routines"],
    audience: "parents",
    href: "/handouts/For-Families-05-night-weaning-3-gentle-responsive-steps.pdf",
    pairs: ["night-weaning-readiness", "night-weaning-dream-feeding"],
  },
  {
    id: "iron-rich-foods",
    title: "Iron Rich Foods for Babies and Families",
    topic: "Feeding",
    blurb: "Iron rich food ideas for babies and the whole family.",
    topics: ["feeding-routines"],
    audience: "parents",
    href: "/handouts/For-Families-06-iron-rich-foods-for-babies-and-families.pdf",
    pairs: ["starting-solids-safely"],
  },
  {
    id: "starting-solids-safely",
    title: "Starting Solids Safely: Readiness and Mealtime Safety",
    topic: "Feeding",
    blurb: "Signs of readiness for solids and how to keep mealtimes safe.",
    topics: ["feeding-routines"],
    audience: "parents",
    href: "/handouts/For-Families-07-starting-solids-safely-readiness-and-mealtime-safety.pdf",
    pairs: ["iron-rich-foods"],
  },
  {
    id: "flying-with-breast-milk",
    title: "Flying With Breast Milk and Pumps",
    topic: "Travel",
    blurb: "Planning a flight with breast milk and your pump.",
    topics: ["newborn-daily-routine"],
    audience: "parents",
    href: "/handouts/For-Families-08-flying-with-breast-milk-and-pumps.pdf",
    pairs: ["postpartum-travel"],
  },
  {
    id: "postpartum-travel",
    title: "Postpartum Travel: Caring for Your Body and Baby",
    topic: "Travel",
    blurb: "Caring for your own body and your baby when you travel after birth.",
    topics: ["newborn-daily-routine"],
    audience: "parents",
    href: "/handouts/For-Families-09-postpartum-travel-caring-for-your-body-and-baby.pdf",
    pairs: ["flying-with-breast-milk"],
  },
  {
    id: "first-12-weeks-start-here",
    title: "Is This Normal? Your First 12 Weeks: Start Here",
    topic: "First 12 weeks",
    blurb: "Quick wins and what to expect in your first 12 weeks after birth.",
    topics: ["newborn-daily-routine"],
    audience: "parents",
    href: "/handouts/For-Families-10-start-here-quick-wins-and-what-to-expect.pdf",
    pairs: ["body-after-birth", "feelings-after-birth"],
  },
  {
    id: "body-after-birth",
    title: "Your Body After Birth: Recovery and Red Flags",
    topic: "Recovery",
    blurb: "What recovery after birth can look like, and the red flags to call about.",
    topics: ["postpartum-recovery"],
    audience: "parents",
    href: "/handouts/For-Families-11-your-body-after-birth-recovery-and-red-flags.pdf",
    pairs: ["first-12-weeks-start-here", "feelings-after-birth", "pelvic-floor-therapy"],
  },
  {
    id: "feelings-after-birth",
    title: "Your Feelings After Birth: Baby Blues, Anxiety, Depression and Support",
    topic: "Emotional health",
    blurb: "Baby blues, anxiety and depression after birth, and where to find support.",
    topics: ["postpartum-mental-load-identity"],
    audience: "parents",
    href: "/handouts/For-Families-12-your-feelings-after-birth-baby-blues-anxiety-depression-and-support.pdf",
    pairs: ["first-12-weeks-start-here", "body-after-birth"],
  },
  {
    id: "pelvic-floor-therapy",
    title: "Pelvic Floor Therapy After Birth: What Is Not Normal and How Therapy Helps",
    topic: "Recovery",
    blurb: "Pelvic floor symptoms that are not normal after birth, and how therapy helps.",
    topics: ["postpartum-recovery"],
    audience: "parents",
    href: "/handouts/For-Families-pelvic-floor-therapy-after-birth-what-is-not-normal-and-how-therapy-helps.pdf",
    pairs: ["body-after-birth"],
  },
];

const byId = new Map(familyHandouts.map((h) => [h.id, h]));

// Fail the build on bad data rather than rendering a broken anchor.
if (byId.size !== familyHandouts.length) throw new Error("family-handouts: duplicate id");
for (const h of familyHandouts) {
  for (const p of h.pairs) {
    if (!byId.has(p) || p === h.id) throw new Error(`family-handouts: ${h.id} has invalid pair "${p}"`);
  }
}

/** Paired handouts for a card, in set order. Pairs listed on either side count. */
export function familyPairsFor(id: string): FamilyHandout[] {
  const own = byId.get(id)?.pairs ?? [];
  return familyHandouts.filter((h) => h.id !== id && (own.includes(h.id) || h.pairs.includes(id)));
}

export function familyHandoutsFor(topic: string): FamilyHandout[] {
  return familyHandouts.filter((h) => h.topics.includes(topic));
}

export function getFamilyHandout(id: string): FamilyHandout | undefined {
  return byId.get(id);
}

export const familyHandoutAnchor = (id: string) => `/resources#${id}`;

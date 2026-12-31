import type { Handout } from "@/content/handouts";

/*
  Melissa's approved "For Families" handouts (Dec 29, 2026 set, plus 9 more
  from her Dec 29 final set and 4 from Dec 30 that also have a web page).

  To add a handout: copy its tagged PDF into public/handouts/ (keep the
  filename) and add one entry below. Titles are Melissa's, exactly as written.
  Pairings are symmetric at render time, so listing a pair on one side is
  enough. Each side lists the pairs printed in its own PDF.

  If the handout also has a web page, add it to src/content/handout-pages/ and
  set `page` here.

  `id` is the stable card anchor on /resources (/resources/#<id>). It must not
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
  {
    id: "sleep-rhythm",
    title: "Finding Your Baby's Sleep Rhythm: There Is No Perfect Schedule",
    topic: "Sleep",
    blurb: "A calm way to read your baby's sleep without feeling like you are failing.",
    topics: ["postpartum-sleep"],
    audience: "parents",
    href: "/handouts/For-Families-finding-your-babys-sleep-rhythm.pdf",
    pairs: ["wake-windows", "arms-to-crib"],
  },
  {
    id: "wake-windows",
    title: "Wake Windows and Sample Schedules by Age",
    topic: "Sleep",
    blurb: "Loose starting points for babies and toddlers from birth to 3 years.",
    topics: ["postpartum-sleep"],
    audience: "parents",
    href: "/handouts/For-Families-wake-windows-and-sample-schedules-by-age.pdf",
    pairs: ["sleep-rhythm", "dropping-naps"],
  },
  {
    id: "dropping-naps",
    title: "Dropping Naps: Getting Through Nap Changes",
    topic: "Sleep",
    blurb: "What to expect when 3 naps become 2, 2 become 1, and 1 becomes none.",
    topics: ["postpartum-sleep"],
    audience: "parents",
    href: "/handouts/For-Families-dropping-naps-getting-through-nap-changes.pdf",
    pairs: ["wake-windows", "split-nights"],
  },
  {
    id: "arms-to-crib",
    title: "From Your Arms to the Crib: Helping Your Baby Settle",
    topic: "Sleep",
    blurb: "Gentle ways to lay your baby down in a crib or bassinet and comfort them when they stir.",
    topics: ["postpartum-sleep"],
    audience: "parents",
    href: "/handouts/For-Families-from-your-arms-to-the-crib-helping-your-baby-settle.pdf",
    pairs: ["sleep-rhythm"],
  },
  {
    id: "split-nights",
    title: "Split Nights: When Your Baby Is Wide Awake in the Middle of the Night",
    topic: "Sleep",
    blurb: "What a split night is, what to rule out first, and a gentle timing plan to try.",
    topics: ["postpartum-sleep"],
    audience: "parents",
    href: "/handouts/For-Families-split-nights-when-baby-is-wide-awake-at-night.pdf",
    pairs: ["dropping-naps", "night-terrors-nightmares"],
  },
  {
    id: "night-terrors-nightmares",
    title: "Night Terrors vs. Nightmares: How to Tell and How to Help",
    topic: "Sleep",
    blurb: "The differences, what to do in the moment, and when to call the doctor.",
    topics: ["postpartum-sleep"],
    audience: "parents",
    href: "/handouts/For-Families-night-terrors-vs-nightmares-how-to-tell-and-how-to-help.pdf",
    pairs: ["split-nights"],
  },
  {
    id: "who-to-call-card",
    title: "Printable: My Who to Call Card and Postpartum Recovery Plan",
    topic: "Recovery",
    blurb: "Fill these in before you need them. Keep a copy on the fridge and a photo on your phone.",
    topics: ["postpartum-recovery"],
    audience: "parents",
    href: "/handouts/For-Families-printable-who-to-call-card-and-recovery-plan.pdf",
    pairs: ["body-after-birth", "feelings-after-birth", "daily-check-in"],
  },
  {
    id: "visit-questions-worksheet",
    title: "Printable: Postpartum Visit Questions, Roles Worksheet and Going Back to Work",
    topic: "Recovery",
    blurb: "Take the questions to your visit, and use the worksheet to make one hard task easier.",
    topics: ["postpartum-recovery", "postpartum-mental-load-identity"],
    audience: "parents",
    href: "/handouts/For-Families-printable-visit-questions-roles-worksheet-and-going-back-to-work.pdf",
    pairs: ["first-12-weeks-start-here", "feelings-after-birth"],
  },
  {
    id: "daily-check-in",
    title: "A Gentle Daily Check-In for You",
    topic: "Emotional health",
    blurb: "Small ways to care for yourself, stay connected, and ask for help after birth.",
    topics: ["postpartum-mental-load-identity"],
    audience: "parents",
    href: "/handouts/For-Families-a-gentle-daily-check-in-for-you.pdf",
    pairs: ["feelings-after-birth", "who-to-call-card"],
  },
  {
    id: "short-naps",
    title: "Short Naps",
    topic: "Sleep",
    blurb: "What is normal, and when to look closer.",
    topics: ["postpartum-sleep"],
    audience: "parents",
    page: "/handouts/short-naps",
    href: "/handouts/For-Families-short-naps.pdf",
    pairs: ["wake-windows", "dropping-naps"],
  },
  {
    id: "tummy-time",
    title: "Tummy Time Doesn't Have to Happen on the Floor",
    topic: "Daily life",
    blurb: "Ideas on your chest, your lap and in your arms.",
    topics: ["newborn-daily-routine"],
    audience: "parents",
    page: "/handouts/tummy-time-doesnt-have-to-happen-on-the-floor",
    href: "/handouts/For-Families-tummy-time-doesnt-have-to-happen-on-the-floor.pdf",
    pairs: ["safe-sleep-basics"],
  },
  {
    id: "traveling-with-a-baby",
    title: "Traveling with a Baby",
    topic: "Daily life",
    blurb: "Tips for flights, car trips and sleeping away from home.",
    topics: ["newborn-daily-routine"],
    audience: "parents",
    page: "/handouts/traveling-with-a-baby",
    href: "/handouts/For-Families-traveling-with-a-baby.pdf",
    pairs: ["flying-with-breast-milk", "postpartum-travel"],
  },
  {
    id: "conversation-starters",
    title: "Conversation Starters",
    topic: "For family and friends",
    blurb: 'Better questions than "How are you?"',
    topics: ["postpartum-mental-load-identity", "dads-and-partners"],
    audience: "family",
    page: "/handouts/conversation-starters",
    href: "/handouts/For-Families-conversation-starters.pdf",
    pairs: [],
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

export const familyHandoutAnchor = (id: string) => `/resources/#${id}`;

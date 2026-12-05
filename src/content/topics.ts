/*
  Topic pages. Structure (slugs, H1s, section pattern) follows the
  family-first plan (Nov 22, 2026). Every sentence comes from Melissa's copy
  doc (Nov 4, 2026), whose health facts come from the Ability Village
  Postpartum Resource Guides (checked Sep 29, 2026). Bracketed items in the
  copy doc (strategies Melissa still has to confirm or write) are left out,
  not filled in. Recheck facts against current sources before launch.
*/

export type TopicQuestion = { q: string; a: string[] };

export type Topic = {
  slug: string;
  /** Short name for cards, nav and breadcrumbs. */
  name: string;
  /** Keyword H1 from the plan. */
  h1: string;
  title: string;
  description: string;
  card: string;
  capsule: string;
  /** Safety topics get the help box in the first screen. */
  safety: boolean;
  questions: TopicQuestion[];
  whenToCall: string[];
  relatedPosts: string[];
  updated: string;
};

export const topics: Topic[] = [
  {
    slug: "postpartum-sleep",
    name: "Postpartum sleep deprivation",
    h1: "Postpartum Sleep Deprivation: Getting Through the Newborn Nights",
    title: "Postpartum Sleep Deprivation: Getting Through the Newborn Nights",
    description:
      "Safe sleep, wake windows, short naps and night shifts: practical help with newborn nights from occupational therapist Melissa O'Neal, OTR/L.",
    card: "Nights in shifts, naps that run short, and a plan that protects sleep for both of you, not only the baby.",
    capsule:
      "Every baby has their own sleep rhythm. Start with what keeps your baby safe, then find what works for your whole family. Watch your baby more than the clock, treat wake windows as a guide and not a rule, and protect one stretch of sleep for each adult in the house.",
    safety: true,
    questions: [
      {
        q: "What does safe sleep look like for my baby?",
        a: [
          "Put your baby on their back for every sleep, alone, on a firm flat surface. Share a room, not a bed, ideally for at least the first 6 months.",
          "The same rules apply away from home. Avoid unfamiliar adult beds, couches and armchairs for your baby's sleep.",
        ],
      },
      {
        q: "What is a wake window, and how do I spot tired cues?",
        a: [
          "A wake window is the time your baby is awake between sleeps. Use it as a guide, and watch your baby more than the clock.",
          "Tired cues include staring into space, looking away, jerky movements, rubbing ears or eyes, clenched fists and yawning.",
        ],
      },
      {
        q: "My baby's naps are short. Is that normal?",
        a: [
          "Short naps are normal, especially in babies under 6 months. If your baby wakes happy and ready to engage, that nap may be meeting their needs.",
        ],
      },
      {
        q: "How do we split night shifts with a newborn?",
        a: [
          "Take shifts with diapers, bottles and soothing. Aim for one protected stretch of sleep for each adult, and one long block of sleep for the birthing parent.",
        ],
      },
      {
        q: "Why does chasing a perfect schedule feel so stressful?",
        a: [
          "Many parents had structure and control before baby. Letting go of a perfect schedule and focusing on routines and cues often lowers stress for everyone.",
        ],
      },
    ],
    whenToCall: [
      "Ask your pediatrician about anything that worries you, including a baby who wakes every hour.",
      "Feeling so tired that you don't get up to care for your baby is one of the urgent maternal warning signs. Get medical care right away.",
    ],
    relatedPosts: ["how-the-nervous-system-impacts-infant-sleep"],
    updated: "2026-12-04",
  },
  {
    slug: "feeding-routines",
    name: "Feeding routines and pumping",
    h1: "Feeding Routines for New Parents: Breastfeeding, Pumping and Bottles",
    title: "Feeding Routines for New Parents: Breastfeeding, Pumping and Bottles",
    description:
      "Hunger and full cues, pumping plans and how feeding fits into a real day, from occupational therapist Melissa O'Neal, OTR/L.",
    card: "Breast, bottle or both, and how feeding fits into a real day.",
    capsule:
      "Breastfeeding, pumping and bottle feeding can all be part of feeding your baby. It doesn't always come easily, so get support early. Learn your baby's early hunger cues and full cues, and plan how feeding fits into the rest of your day, including the people who can share the work.",
    safety: false,
    questions: [
      {
        q: "How can I tell my baby is hungry?",
        a: [
          "Early hunger cues include hands to mouth, turning toward the breast or bottle, puckering, lip smacking and sucking motions. Crying is a late cue.",
        ],
      },
      {
        q: "How do I know my baby is full?",
        a: ["Full cues include closing the mouth, turning away, relaxed hands, and seeming content or drowsy."],
      },
      {
        q: "How often should I pump when I'm away from my baby?",
        a: [
          "Plan to pump about as often as your baby eats while you're apart, often 2 to 3 times in a workday.",
          "Starting bottles and building a small milk supply a few weeks before you go back to work can make the first days easier.",
        ],
      },
      {
        q: "How can a partner help with feeding?",
        a: ["Bring the baby, bring water and a snack, prepare bottles, and wash pump parts."],
      },
    ],
    whenToCall: [
      "Contact your provider if you have a fever or a painful, red or warm breast.",
      "Contact your baby's provider if your baby doesn't seem to be getting enough.",
    ],
    relatedPosts: [],
    updated: "2026-12-04",
  },
  {
    slug: "newborn-daily-routine",
    name: "Newborn daily routine",
    h1: "Newborn Daily Routine: How to Get Anything Done With a Baby at Home",
    title: "Newborn Daily Routine: How to Get Anything Done With a Baby at Home",
    description:
      "A rhythm instead of a schedule, a feeding space that works, travel and going back to work: daily life with a newborn from an occupational therapist.",
    card: "How to get anything done with a baby at home, one small rhythm at a time.",
    capsule:
      "Becoming a parent changes everything, and the old ways of doing things may no longer fit, whether this is your first baby or your third. Newborns follow cues, not clocks. Instead of a strict schedule, pick two or three things that happen the same way each day, and build from there.",
    safety: false,
    questions: [
      {
        q: "Does my newborn need a schedule?",
        a: [
          "Aim for a rhythm, not a schedule. Pick two or three things that happen the same way each day, such as a morning hello, a bath, and a bedtime routine.",
        ],
      },
      {
        q: "How can I set up my home so feeds are easier?",
        a: ["Keep water, snacks and what you need within reach wherever you feed."],
      },
      {
        q: "What changes when we travel with a baby?",
        a: [
          "Traveling with a baby takes more planning, but it is very doable. Familiar routines can matter as much as the packing list.",
          "The same safe sleep rules apply away from home. Avoid unfamiliar adult beds, couches and armchairs for your baby's sleep.",
          "In the car, use a rear facing seat in the back seat. A car seat isn't a safe place to sleep outside the car, so move your baby to a flat surface when you stop.",
        ],
      },
      {
        q: "How do I get ready to go back to work?",
        a: [
          "Going back can stir up relief, guilt, grief and worry, and all of it can be true at once. A plan won't erase those feelings, but it can make the first week easier.",
          "Federal laws include the FMLA, the PUMP Act and the Pregnant Workers Fairness Act. What applies depends on your job and employer.",
        ],
      },
    ],
    whenToCall: ["Ask your pediatrician about anything that worries you about your baby's day, feeding or sleep."],
    relatedPosts: [],
    updated: "2026-12-04",
  },
  {
    slug: "postpartum-recovery",
    name: "Postpartum recovery",
    h1: "Postpartum Recovery: How Long It Takes, What's Normal and What Helps",
    title: "Postpartum Recovery: What's Normal and What Helps",
    description:
      "Healing while you lift, carry and feed all day: postpartum recovery, warning signs and when to call, from occupational therapist Melissa O'Neal, OTR/L.",
    card: "Healing while you lift, carry and feed all day.",
    capsule:
      "Your body has been through something big, and you are lifting, carrying and feeding all day while it heals. The first 12 weeks after birth, often called the fourth trimester, change your body, emotions, relationships and sense of self at once. If something feels wrong, don't wait for your scheduled checkup.",
    safety: true,
    questions: [
      {
        q: "Why does recovery feel harder than I expected?",
        a: [
          "There is a lot of care during pregnancy, and it can fall away quickly after birth. Many parents find these weeks harder than they expected, and that is a normal response to a very big change.",
        ],
      },
      {
        q: "What can make daily tasks easier while I heal?",
        a: ["Keep water, snacks and what you need within reach wherever you feed."],
      },
      {
        q: "When is my postpartum checkup?",
        a: ["Ask your provider when your postpartum checkup will be, and who to call between visits."],
      },
    ],
    whenToCall: [
      "Use the urgent maternal warning signs on the Need Help Now page, such as a fever of 100.4°F or higher, heavy bleeding, or severe swelling, redness or pain in your leg or arm.",
      "Don't wait for your scheduled checkup if something feels wrong. Tell whoever helps you that you were pregnant in the last year.",
    ],
    relatedPosts: [],
    updated: "2026-12-04",
  },
  {
    slug: "postpartum-mental-load-identity",
    name: "Postpartum mental load and identity",
    h1: "Postpartum Mental Load and Identity: Feeling Like Yourself Again",
    title: "Postpartum Mental Load and Identity: Feeling Like Yourself Again",
    description:
      "The invisible to-do list, a new sense of self, and the baby blues or something more: support from occupational therapist Melissa O'Neal, OTR/L.",
    card: "The invisible to-do list, and feeling like yourself again.",
    capsule:
      "Becoming a parent changes everything, including who you are and how your days work. Stress, overwhelm and anxiety are okay to feel. Postpartum depression and anxiety are common and treatable, and asking for help takes courage. You don't have to carry the whole list, or the whole change, alone.",
    safety: true,
    questions: [
      {
        q: "Why do I feel like I've lost myself?",
        a: [
          "The old ways of doing things may no longer fit, whether this is your first baby or your third. Your body, emotions, relationships and sense of self are all changing at once in the first weeks after birth.",
        ],
      },
      {
        q: "Is it the baby blues or something more?",
        a: [
          "Up to 4 in 5 people have the baby blues. They usually start 2 to 3 days after birth and last up to 2 weeks.",
          "Feelings that are severe or last longer may be postpartum depression or anxiety, so tell your provider. Both are common and treatable.",
        ],
      },
      {
        q: "What questions actually help?",
        a: [
          'Better questions open the door. Try "What part of the day feels hardest right now?" or "How is your sleep, not just the baby\'s, but yours?"',
        ],
      },
      {
        q: "Where can I get free support?",
        a: ["Call or text the National Maternal Mental Health Hotline at 1-833-TLC-MAMA (1-833-852-6262), any time."],
      },
    ],
    whenToCall: [
      "Tell your provider if your feelings are severe or last longer than 2 weeks.",
      "If you have thoughts of harming yourself or your baby, call or text 988, or call 911. You are not a bad parent for having scary thoughts, and help is available.",
    ],
    relatedPosts: ["the-invisible-weight", "more-than-baby-blues"],
    updated: "2026-12-04",
  },
  {
    slug: "dads-and-partners",
    name: "Help for dads and partners",
    h1: "Postpartum for Dads and Partners: How to Help and Look After Yourself",
    title: "Postpartum for Dads and Partners: How to Help and Look After Yourself",
    description:
      "Practical ways for dads, partners and grandparents to step in after a baby, and support for your own mental health.",
    card: "You're not the helper. You're a parent, and you deserve support too.",
    capsule:
      "You are not a helper. You are a parent, and what you do in these weeks matters for your baby, your partner and you. The first weeks can leave dads and partners unsure where they fit. There are real ways to step in, from nights to visitors, and your own wellbeing matters too.",
    safety: true,
    questions: [
      {
        q: "Where do I fit in, especially if mom is breastfeeding?",
        a: [
          "Find your thing. Take on bath time, swaddling or bedtime stories. Small jobs can become your connection with your baby.",
          "For feeding, bring the baby, bring water and a snack, prepare bottles, and wash pump parts.",
        ],
      },
      {
        q: "How do we handle nights?",
        a: ["Take shifts with diapers, bottles and soothing. Protect one long block of sleep for the birthing parent."],
      },
      {
        q: "What else can I take off my partner's plate?",
        a: [
          "Own meals, groceries and appointments from start to finish, and be the gatekeeper for visitors. Learn the urgent warning signs, too.",
        ],
      },
      {
        q: "What if the crying is too much?",
        a: ["Put your baby down in a safe place like the crib, step away to calm down, and get help. Never shake a baby."],
      },
      {
        q: "Can dads get postpartum depression?",
        a: [
          "Yes. About 1 in 10 dads experience depression or anxiety during pregnancy or the first year after birth. It can look like irritability, anger or pulling away. You deserve support too.",
        ],
      },
      {
        q: "How can grandparents and caregivers really help?",
        a: [
          "New parents usually need practical help more than advice. Be specific: offer to bring dinner on Tuesday, rather than saying to call if they need anything. Do the next thing, like dishes, laundry or holding the baby during a shower.",
          "Follow their plan, since parents get to make the decisions for their baby. Safe sleep guidance has changed over the years, so learn it before you babysit: back to sleep, alone, on a firm flat surface.",
          "If the answer is that things are really hard, you don't have to fix it. Listen, tell them they're not alone, and help them connect with support.",
        ],
      },
    ],
    whenToCall: [
      "If she says something doesn't feel right, listen and help her get care. The urgent warning signs are on the Need Help Now page.",
      "For yourself, call or text the Postpartum Support International HelpLine at 1-800-944-4773. It is not a crisis line; in a crisis, call or text 988.",
    ],
    relatedPosts: [],
    updated: "2026-12-04",
  },
];

export function getTopic(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

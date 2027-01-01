import Link from "@/components/site/Link";
import { cn } from "@/lib/utils";

const topics = [
  {
    href: "/topics/postpartum-sleep",
    title: "Postpartum sleep deprivation",
    body: "Nights in shifts, naps that run short, and a plan that protects sleep for both of you, not only the baby.",
    span: "sm:col-span-2 lg:col-span-7 lg:row-span-2",
    tone: "navy",
  },
  {
    href: "/topics/feeding-routines",
    title: "Feeding routines and pumping",
    body: "Breast, bottle or both, and how feeding fits into a real day.",
    span: "lg:col-span-5",
    tone: "plain",
  },
  {
    href: "/topics/newborn-daily-routine",
    title: "Newborn daily routine",
    body: "How to get anything done with a baby at home, one small rhythm at a time.",
    span: "lg:col-span-5",
    tone: "plain",
  },
  {
    href: "/topics/postpartum-recovery",
    title: "Postpartum recovery",
    body: "Healing while you lift, carry and feed all day.",
    span: "lg:col-span-3",
    tone: "plain",
  },
  {
    href: "/topics/postpartum-mental-load-identity",
    title: "Postpartum mental load and identity",
    body: "The invisible to-do list, and feeling like yourself again.",
    span: "lg:col-span-4",
    tone: "plain",
  },
  {
    href: "/topics/dads-and-partners",
    title: "Help for dads and partners",
    body: "You're not the helper. You're a parent, and you deserve support too.",
    span: "sm:col-span-2 lg:col-span-5",
    tone: "teal",
  },
] as const;

/* No icons, corner arrows or watermarks: the type carries each tile. The
   sleep tile sets its title at display size. Hover draws the logo frame's
   echo line behind the tile. The topic-tile
   class adds the hover and keyboard focus highlight in globals.css. */
export default function Topics() {
  return (
    <section aria-labelledby="topics-title" className="mx-auto max-w-[84rem] px-4 pb-20 pt-[72px] sm:px-6 lg:px-10 lg:pb-28 lg:pt-24">
      <h2 id="topics-title" className="t-h2 max-w-[20ch]">
        Postpartum help for the things that feel hardest right now
      </h2>
      <p className="t-lead mt-5 max-w-[56ch] text-muted">
        Melissa O&apos;Neal, OTR/L, looks at the everyday tasks of life with a new baby. Start with the one that is weighing on you today.
      </p>

      <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:auto-rows-[minmax(13rem,auto)] lg:grid-cols-12">
        {topics.map((topic) => {
          const navy = topic.tone === "navy";
          const teal = topic.tone === "teal";
          return (
            <li key={topic.href} className={cn("echo topic-tile rounded-frame-card", topic.span)}>
              <Link
                href={topic.href}
                className={cn(
                  "group flex h-full flex-col justify-between gap-8 rounded-frame-card p-7 sm:p-8",
                  navy && "bg-navy text-on-navy dark:border dark:border-white/8 lg:p-10",
                  teal && "bg-teal text-on-teal",
                  !navy && !teal && "border border-line bg-surface",
                )}
              >
                <h3
                  className={cn(
                    "underline decoration-transparent decoration-[1.5px] underline-offset-[6px] transition-[text-decoration-color] duration-300 group-hover:decoration-current group-focus-visible:decoration-current",
                    navy ? "max-w-[12ch] font-serif text-[clamp(2.5rem,1.6rem+2.6vw,4rem)] leading-[1.04] tracking-[-0.02em] text-on-navy" : "t-h3",
                    teal && "text-on-teal",
                  )}
                >
                  {topic.title}
                </h3>
                <p
                  className={cn(
                    "max-w-[40ch] text-[1rem] leading-relaxed",
                    navy ? "text-[1.0625rem] text-on-navy-muted" : teal ? "text-on-teal" : "text-muted",
                  )}
                >
                  {topic.body}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

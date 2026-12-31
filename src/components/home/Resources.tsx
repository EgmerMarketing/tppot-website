import Link from "@/components/site/Link";
import { ArrowRight } from "lucide-react";
import { handouts, type Handout } from "@/content/handouts";
import { familyHandouts } from "@/content/family-handouts";
import { cn } from "@/lib/utils";

const tones = ["navy", "teal", "surface"] as const;

/** For Families guides first, then any coming-soon handouts. */
const railHandouts: Handout[] = [...familyHandouts, ...handouts];

export default function Resources() {
  return (
    <section id="resources" aria-labelledby="resources-title" className="pb-20 pt-20 lg:pb-28 lg:pt-28">
      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <div>
          <h2 id="resources-title" className="t-h2 max-w-[20ch]">
            Free postpartum resources for new parents
          </h2>
          <p className="t-lead mt-5 max-w-[54ch] text-muted">
            Simple, practical handouts from Melissa. Print them, save them to your phone, or pass them to whoever is helping you this week.
          </p>
        </div>
      </div>

      <div>
        <ul aria-label="Free handouts" tabIndex={0} className="rail mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-8 pt-3 sm:px-6">
          {railHandouts.map((handout, i) => {
            const tone = tones[i % tones.length];
            const cardClass = cn(
              "relative flex aspect-[3/4] w-[15.5rem] flex-col rounded-frame-card p-6 sm:w-[17rem]",
              tone === "navy" && "bg-navy text-on-navy dark:border dark:border-white/8",
              tone === "teal" && "bg-teal text-on-teal",
              tone === "surface" && "border border-line bg-surface text-heading",
            );
            const subClass = cn(
              "font-sans text-[0.875rem]",
              tone === "navy" ? "text-on-navy-muted" : tone === "teal" ? "text-on-teal" : "text-muted",
            );
            const heading = (
              <>
                <span className={cn("mt-8", subClass)}>{handout.topic}</span>
                <h3 className={cn("t-h3 mt-auto", tone === "navy" && "text-on-navy", tone === "teal" && "text-on-teal")}>
                  {handout.title}
                </h3>
              </>
            );
            const inner = (
              <>
                {heading}
                <span className={cn("mt-5", subClass)}>
                  {handout.href ? "Free download (PDF)" : "The Postpartum OT"}
                </span>
              </>
            );
            return (
              <li key={handout.title} className="echo shrink-0 snap-start rounded-frame-card">
                {handout.page && handout.href ? (
                  // Two destinations, so the links sit inside the card instead of wrapping it.
                  <div className={cardClass}>
                    {heading}
                    <div
                      className={cn(
                        "mt-3 flex flex-col items-start",
                        tone === "navy" && "[--link-underline:#8fd0ce]",
                        tone === "teal" && "[--link-underline:#061726]",
                      )}
                    >
                      <Link href={handout.page} className="tlink inline-flex min-h-11 items-center text-[1rem]">
                        Read the handout<span className="sr-only">: {handout.title}</span>
                      </Link>
                      <a href={handout.href} download className="tlink inline-flex min-h-11 items-center text-[0.9375rem]">
                        Download handout (PDF)<span className="sr-only">: {handout.title}</span>
                      </a>
                    </div>
                  </div>
                ) : handout.href ? (
                  <a href={handout.href} download className={cardClass}>
                    {inner}
                  </a>
                ) : (
                  <Link href="/resources" className={cardClass}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10">
        <Link href="/resources" className="tlink arrow-link mt-6 inline-flex min-h-11 items-center gap-2 text-heading">
          See all free resources
          <ArrowRight aria-hidden="true" strokeWidth={2} className="size-4" />
        </Link>
      </div>
    </section>
  );
}

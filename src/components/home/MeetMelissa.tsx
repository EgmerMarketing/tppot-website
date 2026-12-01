import Link from "next/link";

/* No photo is cleared yet, so the portrait frame holds her bracket P mark
   until she approves a headshot (Shot 1 in the plan). The four bracket
   corners come from her brand mark. Copy is third person and uses only
   confirmed facts: OTR/L and host of the podcast. */
const corners = [
  "left-3.5 top-3.5 border-l-2 border-t-2",
  "right-3.5 top-3.5 border-r-2 border-t-2 rounded-tr-[6px]",
  "right-3.5 bottom-3.5 border-b-2 border-r-2",
  "left-3.5 bottom-3.5 border-b-2 border-l-2 rounded-bl-[6px]",
];

export default function MeetMelissa() {
  return (
    <section aria-labelledby="melissa-title" className="mx-auto max-w-[84rem] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
        <div className="echo echo-static w-full max-w-[19rem] rounded-[0_40px_0_40px] md:col-span-5 lg:col-span-4">
          <div aria-hidden="true" className="relative aspect-[4/5] rounded-[0_40px_0_40px] bg-navy text-on-navy-accent">
            {corners.map((c) => (
              <span key={c} className={`absolute size-7 border-on-navy-accent ${c}`} />
            ))}
            <span className="brand-mark absolute inset-[22%]" />
          </div>
        </div>
        <div className="md:col-span-7 lg:col-span-7 lg:col-start-6">
          <h2 id="melissa-title" className="t-h2">
            Meet Melissa O&apos;Neal, OTR/L, postpartum occupational therapist
          </h2>
          <p className="t-lead mt-6 max-w-[58ch] text-muted">
            Melissa is an occupational therapist and the host of the Functional Fourth Trimester podcast. Her focus is daily life after birth: the routines, roles and small tasks that suddenly feel hard, for moms, dads and everyone helping at home.
          </p>
          <Link href="/about" className="btn btn-secondary mt-9">
            Meet Melissa
          </Link>
        </div>
      </div>
    </section>
  );
}

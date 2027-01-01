import Link from "@/components/site/Link";
import FramedPhoto from "@/components/page/FramedPhoto";
import { melissaPhotos } from "@/lib/photos";

/* Her published headshot from the live site (Tyler, Dec 15, 2026). Copy is
   third person and uses only confirmed facts: OTR/L and host of the podcast. */
export default function MeetMelissa() {
  return (
    <section aria-labelledby="melissa-title" className="mx-auto max-w-[84rem] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
      <div className="grid items-center gap-12 md:grid-cols-12 md:gap-10">
        <div className="echo echo-static w-full max-w-[19rem] rounded-[0_40px_0_40px] md:col-span-5 lg:col-span-4">
          <FramedPhoto
            photo={melissaPhotos.headshot}
            aspect="aspect-[4/5]"
            rounded="rounded-[0_40px_0_40px]"
            sizes="(min-width: 768px) 19rem, 100vw"
            position="50% 30%"
          />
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

import SignupForm from "@/components/site/SignupForm";

/*
  Confirmed by Melissa (family-first plan, Nov 22, 2026): the Circle is a
  Facebook group started November 18, 2026, and Live runs Wednesdays 11:00 to
  11:30 AM MT. Platform, cost, sign-up and replays are still open, so none of
  them appear here.
  Full-bleed deep teal band (#1b4d52, scoped in globals.css) that slides 96px
  under the navy podcast band. Headings are white (9.42:1) and body text is
  #e6f4f4 (8.35:1).
*/
export default function Community() {
  return (
    <section id="community" aria-labelledby="community-title" className="band band-teal band-lower overflow-hidden">
      <div aria-hidden="true" className="seal" />
      <div className="relative mx-auto grid max-w-[84rem] gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-10">
        <div className="lg:col-span-5">
          <h2 id="community-title" className="t-h2">
            Join the waitlist for the Functional Fourth Trimester community
          </h2>
          <p className="t-lead mt-5 max-w-[46ch]">
            A place to ask questions, be heard and get real answers, without the trends and the noise. Add your email and you&apos;ll be the first to know when it opens.
          </p>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 sm:gap-6">
            <li className="border-t-[1.5px] border-white/30 pt-5">
              <h3 className="t-h3 leading-snug">Functional Fourth Trimester Circle</h3>
              <p className="mt-2 leading-relaxed">A Facebook group for new parents, started in November 2026.</p>
            </li>
            <li className="border-t-[1.5px] border-white/30 pt-5">
              <h3 className="t-h3 leading-snug">Functional Fourth Trimester Live</h3>
              <p className="mt-2 leading-relaxed">Weekly sessions on Wednesdays, 11:00 to 11:30 AM Mountain Time.</p>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="echo echo-static rounded-frame-card [--echo-color:#0a3660]">
            <div className="rounded-frame-card bg-surface p-6 text-ink [--ring-gap:var(--surface)] sm:p-10">
              <p className="font-serif text-[1.75rem] leading-snug text-heading">Save your spot</p>
              <p className="mt-2 text-muted">Just your email. No health questions, ever.</p>
              <div className="mt-8">
                <SignupForm source="home-community" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

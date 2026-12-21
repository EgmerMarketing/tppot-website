import type { Metadata } from "next";
import PageIntro from "@/components/page/PageIntro";
import { Container, HelpBox } from "@/components/page/Blocks";
import { ClosingBand } from "@/components/page/Shared";
import SignupForm from "@/components/site/SignupForm";

export const metadata: Metadata = {
  title: "Online Postpartum Support Group for New Parents",
  description:
    "Join the waitlist for the Functional Fourth Trimester community: the Circle, a Facebook group for new parents, and weekly Live sessions on Wednesdays.",
  alternates: { canonical: "/community" },
};

/*
  Confirmed by Melissa (family-first plan, Nov 22, 2026): the Circle is a
  Facebook group started Nov 18, 2026, and Live runs Wednesdays 11:00 to
  11:30 AM MT. Link, platform, cost, sign-up, replays and recording wording
  are still open, so none of them appear here.

  Tyler, Dec 20, 2026: the waitlist form sits right in the navy intro, where
  the "Join the waitlist" button used to be. The old lower waitlist card was
  removed so the form appears once, and id="waitlist" moved up here so any
  /community#waitlist link still lands on the form.
*/
export default function CommunityPage() {
  return (
    <>
      <PageIntro
        title="Online Postpartum Support Group for New Parents: Functional Fourth Trimester Circle"
        wide
        crumbs={[{ name: "Community", href: "/community" }]}
        lead="A place to ask, be heard, and get real answers. Honest support from an occupational therapist, without the trends and the noise."
      >
        <div id="waitlist" className="max-w-[40rem] scroll-mt-28">
          <h2 id="waitlist-title" className="font-sans text-[1.25rem] font-bold text-on-navy">
            Join the waitlist
          </h2>
          <p className="mt-2 text-on-navy-muted">
            Add your email and you&apos;ll be the first to know when the community opens. No health questions, ever.
          </p>
          <div role="group" aria-labelledby="waitlist-title" className="mt-6">
            <SignupForm source="community-page" tone="navy" />
          </div>
        </div>
      </PageIntro>

      <section aria-label="The Circle and Live sessions" className="py-14 lg:py-20">
        <Container>
          <div className="grid gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
            <div id="circle" aria-labelledby="circle-title" className="scroll-mt-28">
              <h2 id="circle-title" className="t-h2-page max-w-[20ch] text-balance">
                What is the Functional Fourth Trimester Circle?
              </h2>
              <p className="mt-6 max-w-[60ch] text-[1.0625rem] leading-[1.75] lg:mt-8">
                The Functional Fourth Trimester Circle is a Facebook group for new parents, started in November 2026. It is part of
                the Functional Fourth Trimester community, alongside the podcast and weekly Live sessions.
              </p>
            </div>
            <div id="live" aria-labelledby="live-title" className="scroll-mt-28 md:border-l md:border-line md:pl-10 lg:pl-16">
              <h2 id="live-title" className="t-h2-page max-w-[22ch] text-balance">
                Functional Fourth Trimester Live: weekly postpartum sessions
              </h2>
              <p className="mt-6 max-w-[60ch] text-[1.0625rem] leading-[1.75] lg:mt-8">
                Live sessions run every Wednesday, 11:00 to 11:30 AM Mountain Time.{" "}
                <a href="#waitlist" className="tlink text-heading">
                  Join the waitlist
                </a>{" "}
                to hear how to take part.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section id="why" aria-labelledby="why-title" className="scroll-mt-28 border-t border-line py-14 lg:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <h2 id="why-title" className="t-h2-page max-w-[20ch] text-balance">
              Why online postpartum support helps when you feel alone
            </h2>
            <div className="max-w-[60ch] space-y-4 text-[1.0625rem] leading-[1.75]">
              <p>
                Doing it all alone doesn&apos;t make you a superhero. Asking for help does. The community is a place to ask, be heard,
                and get real answers, so you don&apos;t have to work it all out alone.
              </p>
              <p>
                The community offers education and peer support. It is not therapy, medical care or an emergency service. If you
                are in crisis, please don&apos;t wait for a session.
              </p>
            </div>
          </div>
        </Container>
      </section>
      <HelpBox className="pt-0" />
      <ClosingBand />
    </>
  );
}

import type { Metadata } from "next";
import PageIntro from "@/components/page/PageIntro";
import { Container, HelpBox, Section } from "@/components/page/Blocks";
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
        <a href="#waitlist" className="btn btn-on-navy">
          Join the waitlist
        </a>
      </PageIntro>

      <Section id="circle" title="What is the Functional Fourth Trimester Circle?">
        <p className="max-w-[60ch] text-[1.0625rem] leading-[1.75]">
          The Functional Fourth Trimester Circle is a Facebook group for new parents, started in November 2026. It is part of
          the Functional Fourth Trimester community, alongside the podcast and weekly Live sessions.
        </p>
      </Section>

      <Section id="live" title="Functional Fourth Trimester Live: weekly postpartum sessions" className="border-t border-line">
        <p className="max-w-[60ch] text-[1.0625rem] leading-[1.75]">
          Live sessions run every Wednesday, 11:00 to 11:30 AM Mountain Time. Join the waitlist to hear how to take part.
        </p>
      </Section>

      <Section id="why" title="Why online postpartum support helps when you feel alone" className="border-t border-line">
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
      </Section>
      <HelpBox className="pt-0" />

      <section id="waitlist" aria-labelledby="waitlist-title" className="scroll-mt-28 py-14 lg:py-20">
        <Container>
          <div className="echo echo-static max-w-[52rem] rounded-frame-card">
            <div className="rounded-frame-card border border-line bg-surface p-6 [--ring-gap:var(--surface)] sm:p-10">
              <h2 id="waitlist-title" className="t-h2-band max-w-[24ch]">
                Join the waitlist
              </h2>
              <p className="mt-3 text-muted">
                Add your email and you&apos;ll be the first to know when the community opens. No health questions, ever.
              </p>
              <div className="mt-8">
                <SignupForm source="community-page" />
              </div>
            </div>
          </div>
        </Container>
      </section>
      <ClosingBand />
    </>
  );
}

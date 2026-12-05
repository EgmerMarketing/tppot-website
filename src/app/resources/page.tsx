import type { Metadata } from "next";
import { Phone } from "lucide-react";
import PageIntro from "@/components/page/PageIntro";
import { ArrowLink, Section } from "@/components/page/Blocks";
import { ClosingBand, HandoutCards, SignupPanel } from "@/components/page/Shared";
import { handouts } from "@/content/handouts";
import { helpLines } from "@/lib/helplines";

export const metadata: Metadata = {
  title: "Free Postpartum Handouts and Checklists for New Parents",
  description:
    "Free handouts from occupational therapist Melissa O'Neal on wake windows, split nights, short naps, moving to a crib, tummy time and more.",
  alternates: { canonical: "/resources" },
};

/*
  Handout files have not been sent yet, so covers do not link to downloads.
  The postpartum plan template and Who to Call list are new and still need
  writing. Safety resources are never behind an email form.
*/
export default function ResourcesPage() {
  const forParents = handouts.filter((h) => h.audience === "parents");
  const forFamily = handouts.filter((h) => h.audience === "family");
  return (
    <>
      <PageIntro
        title="Free Postpartum Plans, Checklists and Handouts for New Parents"
        wide
        crumbs={[{ name: "Resources", href: "/resources" }]}
        lead="Print them, save them to your phone, or share them with whoever is helping you. Take what fits your family and leave the rest."
        disclaimer
      >
        <a href="#signup" className="btn btn-on-navy">
          Tell me when they&apos;re ready
        </a>
      </PageIntro>

      <Section
        id="handouts"
        title="Free handouts for sleep, feeding and daily life"
        intro="Melissa's handouts are being prepared for download. Sign up below and you'll hear when they're ready."
      >
        <HandoutCards items={forParents} />
      </Section>

      <Section id="family" title="Handouts for dads, partners and grandparents" className="pt-0 lg:pt-0">
        <HandoutCards items={forFamily} />
        <ArrowLink href="/topics/dads-and-partners" className="mt-6">
          Help for dads, partners and grandparents
        </ArrowLink>
      </Section>

      <Section
        id="safety"
        title="Postpartum safety and crisis resources"
        intro="Free, with no email required. A parent in trouble should never have to sign up first."
        className="border-t border-line"
      >
        <ul className="grid max-w-[64rem] gap-6 md:grid-cols-3">
          {helpLines.map((line) => (
            <li key={line.name} className="flex flex-col border-t-[1.5px] border-heading pt-5">
              <h3 className="font-sans text-[1.0625rem] font-bold leading-snug text-heading">{line.name}</h3>
              <p className="mt-2 text-muted">{line.detail}</p>
              <a href={line.href} className="btn btn-primary mt-5 w-fit">
                <Phone aria-hidden="true" strokeWidth={1.75} className="size-[18px]" />
                {line.action}
              </a>
            </li>
          ))}
        </ul>
        <ArrowLink href="/need-help-now" className="mt-8">
          Urgent warning signs and more support
        </ArrowLink>
      </Section>

      <SignupPanel
        title="Where should we send your handouts?"
        lead="Leave your email and you'll hear when the handouts are ready to download. No health questions, ever."
        source="resources"
        submitLabel="Send me the handouts"
      />
      <ClosingBand />
    </>
  );
}

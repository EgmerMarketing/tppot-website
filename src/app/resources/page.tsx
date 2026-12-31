import type { Metadata } from "next";
import { Phone } from "lucide-react";
import PageIntro from "@/components/page/PageIntro";
import { ArrowLink, Section } from "@/components/page/Blocks";
import { ClosingBand, HandoutCards, SignupPanel } from "@/components/page/Shared";
import { handouts } from "@/content/handouts";
import { familyHandouts } from "@/content/family-handouts";
import { helpLines } from "@/lib/helplines";

export const metadata: Metadata = {
  title: "Free Postpartum Handouts and Checklists for New Parents",
  description:
    "Free handouts from occupational therapist Melissa O'Neal on safe sleep, sleep rhythms, wake windows, naps, split nights, night weaning, starting solids, iron rich foods, tummy time, travel, postpartum recovery, pelvic floor therapy, feelings after birth and more.",
  alternates: { canonical: "/resources" },
};

/*
  Safety resources are never behind an email form.
*/
export default function ResourcesPage() {
  // Each handout gets one card: guides for family and friends go in their own section.
  const forParents = familyHandouts.filter((h) => h.audience === "parents");
  const forFamily = familyHandouts.filter((h) => h.audience === "family");
  return (
    <>
      <PageIntro
        title="Free Postpartum Plans, Checklists and Handouts for New Parents"
        wide
        crumbs={[{ name: "Resources", href: "/resources" }]}
        lead="Print them, save them to your phone, or share them with whoever is helping you. Take what fits your family and leave the rest."
        disclaimer
      >
        <a href="#for-families" className="btn btn-on-navy">
          Browse free handouts
        </a>
      </PageIntro>

      <Section
        id="for-families"
        title="For Families"
        intro="Free printable guides from Melissa on safe sleep, sleep rhythms, wake windows, naps, split nights, night weaning, starting solids, tummy time, travel, the first 12 weeks, your body and feelings after birth, and printable plans for your recovery. Each one is a free PDF to download, print or save to your phone, and some can also be read right here on the site."
      >
        <HandoutCards items={forParents} />
      </Section>

      {handouts.length > 0 && (
        <Section
          id="handouts"
          title="More handouts on the way"
          intro="These handouts are being prepared. Sign up below to hear when new ones are added."
          className="pt-0 lg:pt-0"
        >
          <HandoutCards items={handouts} />
        </Section>
      )}

      <Section id="family" title="For Families: handouts for dads, partners and grandparents" className="pt-0 lg:pt-0">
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
        <ul className="grid max-w-[64rem] items-stretch gap-6 md:grid-cols-3">
          {helpLines.map((line) => (
            <li key={line.name} className="flex h-full flex-col border-t-[1.5px] border-heading pt-5">
              <h3 className="font-sans text-[1.0625rem] font-bold leading-snug text-heading">{line.name}</h3>
              <p className="mt-2 pb-5 text-muted">{line.detail}</p>
              <a href={line.href} className="btn btn-primary mt-auto w-fit self-start">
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
        title="Get notified when new handouts are added"
        lead="Leave your email and you'll hear when new guides are ready to download. No health questions, ever."
        source="resources"
        submitLabel="Send me new handouts"
      />
      <ClosingBand />
    </>
  );
}

import type { Metadata } from "next";
import { Phone } from "lucide-react";
import PageIntro from "@/components/page/PageIntro";
import { Container, List, Section } from "@/components/page/Blocks";
import { ClosingBand } from "@/components/page/Shared";
import { helpLines, psiHelpLine } from "@/lib/helplines";

export const metadata: Metadata = {
  title: "Need Help Now? Postpartum Crisis Lines and Warning Signs",
  description:
    "Postpartum help lines and urgent warning signs: call or text 988, the National Maternal Mental Health Hotline 1-833-TLC-MAMA, or 911 in an emergency.",
  alternates: { canonical: "/need-help-now" },
};

/*
  Copy from Melissa's copy doc (Nov 4, 2026). Warning signs checked word for
  word against CDC's Hear Her page on Dec 4, 2026. PSI checked on
  postpartum.net the same day. No email form on this page, by design: the
  footer signup is suppressed here too. A licensed perinatal clinician
  reviews this page before launch, and every number is test called.
*/
const warningSigns = [
  "Headache that won't go away or gets worse over time",
  "Dizziness or fainting",
  "Changes in your vision",
  "Fever of 100.4°F or higher",
  "Extreme swelling of your hands or face",
  "Thoughts about harming yourself or your baby",
  "Trouble breathing",
  "Chest pain or fast beating heart",
  "Severe nausea and throwing up",
  "Severe belly pain that doesn't go away",
  "Baby's movement stopping or slowing during pregnancy",
  "Vaginal bleeding or fluid leaking during pregnancy",
  "Vaginal bleeding or discharge after pregnancy",
  "Severe swelling, redness or pain of your leg or arm",
  "Overwhelming tiredness",
];

export default function NeedHelpNowPage() {
  return (
    <>
      <PageIntro
        title={
          <>
            Need Help Now?{" "}
            <br />
            {/* Keep the two named phrases intact when they fit; allow wrap if they do not. */}
            <span className="inline-block max-w-full">Crisis Lines</span>
            {" and "}
            <span className="inline-block max-w-full">Warning Signs</span>
          </>
        }
        headingClassName="max-w-full text-wrap"
        crumbs={[{ name: "Need Help Now", href: "/need-help-now" }]}
        lead={
          <>
            <p>
              If you or your baby are in danger, call 911. If you have thoughts of harming yourself or your baby, call or text
              988, or call 911.
            </p>
            <p className="mt-4">You are not a bad parent for having scary thoughts, and help is available.</p>
          </>
        }
      >
        <ul className="grid max-w-[64rem] items-stretch gap-3 md:grid-cols-3">
          {helpLines.map((line) => (
            <li key={line.name} className="flex flex-col rounded-frame-card bg-surface p-6 text-ink">
              <p className="font-sans font-bold leading-snug text-heading">{line.name}</p>
              <p className="mt-2 pb-5 text-[0.98rem] text-muted">{line.detail}</p>
              <a href={line.href} className="btn btn-primary mt-auto w-fit self-start [--ring-gap:var(--surface)]">
                <Phone aria-hidden="true" strokeWidth={1.75} className="size-[18px]" />
                {line.action}
              </a>
            </li>
          ))}
        </ul>
      </PageIntro>

      <Section
        id="warning-signs"
        title="Urgent maternal warning signs: get medical care right away"
        tone="tinted"
        intro="These are CDC's urgent maternal warning signs, for pregnancy and the year after. Tell whoever helps you that you are pregnant or were pregnant in the last year."
      >
        <ul className="grid max-w-[64rem] gap-x-10 border-t border-line sm:grid-cols-2">
          {warningSigns.map((sign) => (
            <li key={sign} className="border-b border-line py-4 text-[1.0625rem] leading-snug">
              {sign}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[60ch] text-muted">
          This list doesn&apos;t cover everything. If something doesn&apos;t feel right, contact your provider.
        </p>
      </Section>

      <Section id="baby-blues-or-more" title="Baby blues or something more? Signs it's time to get help" className="border-t border-line">
        <div className="max-w-[62ch] space-y-4 text-[1.0625rem] leading-[1.75]">
          <p>
            Up to 4 in 5 people have the baby blues. They usually start 2 to 3 days after birth and last up to 2 weeks.
          </p>
          <p>
            Feelings that are severe, or that last longer than 2 weeks, may be postpartum depression or anxiety. Please tell
            your provider. Postpartum depression and anxiety are common and treatable, and asking for help takes courage.
          </p>
        </div>
      </Section>

      <Section id="asking-for-help" title="How to ask for help with postpartum depression or anxiety" className="border-t border-line"
        tone="tinted">
        <div className="max-w-[62ch] space-y-4 text-[1.0625rem] leading-[1.75]">
          <p>
            Doing it all alone doesn&apos;t make you a superhero. Asking for help does. The question isn&apos;t whether you
            should be able to handle this by yourself. It&apos;s this: what support do I need right now?
          </p>
          <p>When you reach out, tell whoever helps you that you are pregnant or were pregnant in the last year.</p>
        </div>
      </Section>

      <Section id="talk-to-someone" title="Talk to someone" className="border-t border-line">
        <div className="max-w-[64rem] overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left">
            <caption className="sr-only">Support lines, how to reach them, and when</caption>
            <thead>
              <tr className="border-b-[1.5px] border-heading font-sans text-[0.9375rem] text-heading">
                <th scope="col" className="py-3 pr-6">Who</th>
                <th scope="col" className="py-3 pr-6">How</th>
                <th scope="col" className="py-3">When</th>
              </tr>
            </thead>
            <tbody className="align-top text-[1rem] leading-relaxed">
              <tr className="border-b border-line">
                <th scope="row" className="py-4 pr-6 font-sans font-bold text-heading">988 Suicide and Crisis Lifeline</th>
                <td className="py-4 pr-6">
                  Call or text <a href="tel:988" className="tlink text-heading">988</a>
                </td>
                <td className="py-4">Any time</td>
              </tr>
              <tr className="border-b border-line">
                <th scope="row" className="py-4 pr-6 font-sans font-bold text-heading">National Maternal Mental Health Hotline</th>
                <td className="py-4 pr-6">
                  Call or text <a href="tel:18338526262" className="tlink text-heading">1-833-852-6262</a> (1-833-TLC-MAMA). TTY:
                  dial 711, then the number.
                </td>
                <td className="py-4">Any time. A support line, not a crisis line.</td>
              </tr>
              <tr className="border-b border-line">
                <th scope="row" className="py-4 pr-6 font-sans font-bold text-heading">{psiHelpLine.name}</th>
                <td className="py-4 pr-6">
                  Call <a href={psiHelpLine.callHref} className="tlink text-heading">{psiHelpLine.call}</a>. {psiHelpLine.text}
                </td>
                <td className="py-4">
                  {psiHelpLine.hours} {psiHelpLine.note}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="dads-and-partners" title="Help for dads and partners" className="border-t border-line"
        tone="tinted">
        <div className="max-w-[62ch] space-y-4 text-[1.0625rem] leading-[1.75]">
          <p>
            About 1 in 10 dads experience depression or anxiety during pregnancy or the first year after birth. In dads it can
            look like irritability, anger or pulling away. You deserve support too.
          </p>
        </div>
        <div className="mt-6">
          <List
            items={[
              "If she says something doesn't feel right, listen and help her get care.",
              "If the crying is too much, put your baby down in a safe place like the crib, step away to calm down, and get help. Never shake a baby.",
            ]}
          />
        </div>
      </Section>

      <Container className="pb-4">
        <p className="max-w-[60ch] font-sans text-[0.875rem] text-muted">
          The Postpartum OT shares educational information. It isn&apos;t medical or professional advice.
        </p>
      </Container>
      <ClosingBand showHelp={false} />
    </>
  );
}

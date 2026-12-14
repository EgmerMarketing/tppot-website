import type { Metadata } from "next";
import PageIntro from "@/components/page/PageIntro";
import { ArrowLink, Capsule, LinkCards, Section } from "@/components/page/Blocks";
import { ClosingBand, EpisodeList, SignupPanel } from "@/components/page/Shared";
import { getEpisodes } from "@/lib/podcast";
import { topics } from "@/content/topics";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "What Is Postpartum Occupational Therapy? How an OT Helps After Birth",
  description:
    "What a postpartum occupational therapist does: help with sleep, feeding, routines and the everyday tasks that feel hard after a baby, for moms and dads.",
  alternates: { canonical: "/what-is-postpartum-occupational-therapy" },
};

/*
  The plan's other sections (OT vs pelvic floor physical therapy, how to find
  a postpartum OT, insurance) wait on Melissa's wording and are not shown.
*/
export default async function WhatIsOTPage() {
  const episodes = (await getEpisodes()).filter((e) => /rethinking daily life|postpartum gap/i.test(e.title));
  return (
    <>
      <PageIntro
        title="What Is Postpartum Occupational Therapy? How an OT Helps After Birth"
        wide
        crumbs={[{ name: "What Is Postpartum OT?", href: "/what-is-postpartum-occupational-therapy" }]}
        disclaimer
      />
      <Capsule>
        Occupational therapy helps people do the everyday things they want and need to do. After a baby, that means the
        tasks that suddenly feel hard: sleep, feeding, routines, caring for yourself and finding your footing in a new role.
        A postpartum OT looks at the task, the space and the people, then helps you find a way that fits your family.
      </Capsule>

      <Section
        id="what-ot-does"
        title="What does an occupational therapist do for postpartum moms and dads?"
        intro="For new parents, occupational therapy includes sleep, roles and routines, mental health, play, and connection. Three of the places an OT often starts:"
      >
        <dl className="grid max-w-[64rem] gap-8 md:grid-cols-3">
          {[
            ["Sleep", "A plan that fits your baby and your family."],
            ["Feeding", "Breastfeeding, pumping and bottles, and how they fit into real life."],
            ["Roles and routines", "Who you are now, and how your days can work."],
          ].map(([term, def]) => (
            <div key={term} className="border-t-[1.5px] border-heading pt-5">
              <dt className="t-h3">{term}</dt>
              <dd className="mt-2 text-muted">{def}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="topics" title="Postpartum topics an OT can help with" className="pt-0 lg:pt-0">
        <LinkCards items={topics.map((t) => ({ href: `/topics/${t.slug}`, title: t.name, body: t.card }))} />
      </Section>

      {episodes.length > 0 && (
        <Section id="episodes" title="Hear more on Functional Fourth Trimester" className="pt-0 lg:pt-0">
          <EpisodeList episodes={episodes} />
          <ArrowLink href="/podcast" className="mt-6">
            All episodes
          </ArrowLink>
        </Section>
      )}

      <SignupPanel source="what-is-ot" />
      <ClosingBand />
    </>
  );
}

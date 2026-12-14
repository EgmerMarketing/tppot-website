import type { Metadata } from "next";
import PageIntro from "@/components/page/PageIntro";
import { Capsule, LinkCards, Section } from "@/components/page/Blocks";
import { ClosingBand, SignupPanel } from "@/components/page/Shared";
import { topics } from "@/content/topics";

export const metadata: Metadata = {
  title: "Postpartum Topics for New Parents",
  description:
    "Postpartum help for new parents on recovery, sleep, feeding, daily routines, mental load and support for dads and partners, from an occupational therapist.",
  alternates: { canonical: "/topics" },
};

export default function TopicsPage() {
  return (
    <>
      <PageIntro
        title="Postpartum Topics for New Parents: Recovery, Sleep, Feeding and Daily Life"
        wide
        crumbs={[{ name: "Topics", href: "/topics" }]}
        lead="Each topic brings together Melissa's practical answers, podcast episodes and handouts in one place. Start with the one that is weighing on you today."
        disclaimer
      />
      <Capsule>
        Melissa O&apos;Neal, OTR/L, looks at the everyday tasks of life with a new baby: sleep, feeding, healing, routines and
        who you are now. Pick a topic for short, honest answers, signs it&apos;s time to call your provider, and related
        episodes and handouts.
      </Capsule>
      <Section id="all-topics" title="Postpartum help for the things that feel hardest right now">
        <LinkCards items={topics.map((t) => ({ href: `/topics/${t.slug}`, title: t.name, body: t.card }))} />
      </Section>
      <SignupPanel source="topics" />
      <ClosingBand />
    </>
  );
}

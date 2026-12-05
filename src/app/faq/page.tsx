import type { Metadata } from "next";
import PageIntro from "@/components/page/PageIntro";
import { ArrowLink, QuestionList, Section } from "@/components/page/Blocks";
import { ClosingBand, SignupPanel } from "@/components/page/Shared";
import { homeQuestions } from "@/components/home/Questions";

export const metadata: Metadata = {
  title: "Postpartum Questions New Parents Ask Most",
  description:
    "Short, honest answers to common postpartum questions: the fourth trimester, baby blues, short naps, wake windows, dads and postpartum depression.",
  alternates: { canonical: "/faq" },
};

/* Answers from Melissa's copy doc (Nov 4, 2026); the first five match the
   home page. "Do you offer one on one support?" waits on Melissa. */
const more = [
  {
    q: "What is a wake window?",
    a: "It is the stretch of time your baby is awake between sleeps. Use wake windows as a guide, and watch your baby more than the clock.",
  },
  {
    q: "Is this medical advice?",
    a: "No. Melissa offers support, not medical advice. Please talk with your doctor about physical or mental health concerns. If you or your baby are in danger, call 911.",
  },
];

export default function FaqPage() {
  const items = [...homeQuestions, ...more];
  return (
    <>
      <PageIntro
        title="Postpartum Questions New Parents Ask Most"
        crumbs={[{ name: "FAQ", href: "/faq" }]}
        lead="Short, honest answers. Each one is a starting point, not a substitute for your own provider."
        disclaimer
      />
      <Section id="answers" title="Answers from an occupational therapist">
        <QuestionList items={items.map((item) => ({ q: item.q, a: <p>{item.a}</p> }))} />
        <ArrowLink href="/topics" className="mt-8">
          Find more by topic
        </ArrowLink>
      </Section>
      <SignupPanel source="faq" />
      <ClosingBand />
    </>
  );
}

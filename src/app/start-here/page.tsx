import type { Metadata } from "next";
import PageIntro from "@/components/page/PageIntro";
import { ArrowDown } from "lucide-react";
import { ArrowLink, List, Section } from "@/components/page/Blocks";
import { ClosingBand, EpisodeList, SignupPanel } from "@/components/page/Shared";
import { getEpisodes } from "@/lib/podcast";
import { episodesForTopic } from "@/lib/episode-topics";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "The Fourth Trimester, Stage by Stage: What to Expect and What Helps",
  description:
    "Postpartum help by stage: planning in pregnancy, the first 12 weeks, 3 to 12 months, going back to work, and support for partners and grandparents.",
  alternates: { canonical: "/start-here" },
};

/*
  Stage copy from Melissa's copy doc (Nov 4, 2026). The plan's split of the
  first 12 weeks into weeks 0 to 6 and 6 to 12 waits on Melissa's wording,
  so the first 12 weeks stay one section here.
*/
const stages = [
  {
    id: "pregnant",
    title: "Before baby arrives: plan for the weeks after birth",
    now: "There is a lot of care during pregnancy, and it can fall away quickly after birth. Planning for those weeks now takes pressure off later.",
    start: ["Who will help with meals and nights", "A list of your people"],
    note: "Ask your provider when your postpartum checkup will be, and who to call between visits.",
  },
  {
    id: "first-12-weeks",
    title: "The first 12 weeks postpartum: what to expect and what helps",
    now: "This is often called the fourth trimester. Your body, emotions, relationships and sense of self are all changing at once.",
    start: ["Safe sleep", "Your baby's feeding cues", "One protected stretch of sleep for each adult"],
    note: "The baby blues usually start 2 to 3 days after birth and last up to 2 weeks. Feelings that are severe or last longer deserve support, so please tell your provider.",
    link: { href: "/topics/postpartum-sleep", label: "Postpartum sleep deprivation" },
  },
  {
    id: "3-to-12-months",
    title: "Months 3 to 12: finding your new normal",
    now: "Sleep changes as your baby develops. Your baby isn't failing, and neither are you, if your day looks different from a sample schedule.",
    start: ["Wake windows, as a guide and not a rule", "Split nights", "Tummy time ideas", "A simple one week log"],
    note: "Ask your pediatrician about anything that worries you, including waking every hour.",
    link: { href: "/topics/newborn-daily-routine", label: "Newborn daily routine" },
  },
  {
    id: "back-to-work",
    title: "Going back to work after a baby",
    now: "Many parents feel a mix of relief, guilt, grief and worry. All of it can be true at once.",
    start: ["Your rights at work", "A pumping plan", "A practice run of your first morning"],
    note: "Starting bottles and building a small milk supply a few weeks ahead can make the first days easier.",
    link: { href: "/topics/feeding-routines", label: "Feeding routines and pumping" },
  },
  {
    id: "partners",
    title: "Fourth trimester help for dads and partners",
    now: "You are not a helper. You are a parent, and what you do in these weeks matters for your baby, your partner and you.",
    start: ["Nights", "Visitors", "Meals", "Learning the urgent warning signs"],
    note: "About 1 in 10 dads experience depression or anxiety during pregnancy or the first year after birth. You deserve support too.",
    link: { href: "/topics/dads-and-partners", label: "Help for dads and partners" },
  },
  {
    id: "grandparents",
    title: "For grandparents and caregivers",
    now: "New parents usually need practical help more than advice.",
    start: ["Specific offers, such as bringing dinner on a certain night", "Holding the baby during a shower"],
    note: "Safe sleep guidance has changed over the years, so check the current guidance before you babysit.",
    link: { href: "/topics/dads-and-partners", label: "How grandparents can really help" },
  },
];

export default async function StartHerePage() {
  const episodes = await getEpisodes();
  const sleep = episodesForTopic(episodes, "postpartum-sleep", 2);
  const daily = episodesForTopic(episodes, "newborn-daily-routine", 2);

  return (
    <>
      <PageIntro
        title="The Fourth Trimester, Stage by Stage: What to Expect and What Helps"
        wide
        crumbs={[{ name: "Start Here", href: "/start-here" }]}
        lead="You don't have to read everything. Pick your stage, and take the one or two things that help this week."
        disclaimer
      >
        <nav aria-label="Stages on this page">
          <ul className="grid max-w-[64rem] gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {stages.map((s) => (
              <li key={s.id} className="flex">
                <a
                  href={`#${s.id}`}
                  className="stage-pill group/pill inline-flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-full border border-white/35 bg-white/10 px-4 py-2 font-sans text-sm font-semibold leading-snug text-white transition-colors hover:border-white hover:bg-white hover:text-[#0a3660] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8fd0ce]"
                >
                  <span>{s.title.split(":")[0]}</span>
                  <ArrowDown
                    aria-hidden="true"
                    strokeWidth={2}
                    className="size-4 shrink-0 transition-transform duration-200 group-hover/pill:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover/pill:translate-y-0"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      <Section id="fourth-trimester" title="What is the fourth trimester?" tone="tinted">
        <p className="capsule max-w-[60ch] font-serif text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] leading-[1.6] text-heading">
          The fourth trimester is the first 12 weeks after birth. Your body, your emotions, your relationships and your sense
          of self are all changing, often at the same time. Many parents find these weeks harder than they expected, and that
          is a normal response to a very big change.
        </p>
      </Section>

      {stages.map((stage) => (
        <Section
          key={stage.id}
          id={stage.id}
          title={
            stage.id === "pregnant" ? (
              <>
                Before baby arrives:
                <br />{" "}
                plan for the weeks after birth
              </>
            ) : (
              stage.title
            )
          }
          className="border-t border-line"
          tone={stages.indexOf(stage) % 2 === 0 ? "default" : "tinted"}
        >
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="font-sans text-[1rem] font-bold text-heading">What matters now</h3>
              <p className="mt-3 max-w-[58ch] text-[1.0625rem] leading-[1.75]">{stage.now}</p>
              <h3 className="mt-8 font-sans text-[1rem] font-bold text-heading">Start with</h3>
              <div className="mt-3">
                <List items={stage.start} />
              </div>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <p className="rounded-frame-card border border-line bg-surface p-6 text-[1.0625rem] leading-[1.7] text-ink">{stage.note}</p>
              {stage.link && (
                <ArrowLink href={stage.link.href} className="mt-5">
                  {stage.link.label}
                </ArrowLink>
              )}
            </div>
          </div>
        </Section>
      ))}

      {(sleep.length > 0 || daily.length > 0) && (
        <Section id="episodes" title="Functional Fourth Trimester episodes for these first months" className="border-t border-line">
          <EpisodeList episodes={[...sleep, ...daily]} />
          <ArrowLink href="/podcast" className="mt-6">
            All episodes
          </ArrowLink>
        </Section>
      )}

      <SignupPanel source="start-here" title="Support for the stage you are in" lead="Get Melissa's free handouts and new podcast episodes in your inbox. No health questions, ever." />
      <ClosingBand />
    </>
  );
}

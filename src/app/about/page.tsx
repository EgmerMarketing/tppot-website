import type { Metadata } from "next";
import PageIntro from "@/components/page/PageIntro";
import FramedPhoto from "@/components/page/FramedPhoto";
import { melissaPhotos } from "@/lib/photos";
import { ArrowLink, Container, List, Section } from "@/components/page/Blocks";
import { ClosingBand, SignupPanel } from "@/components/page/Shared";

export const metadata: Metadata = {
  title: "Melissa O'Neal, OTR/L: Postpartum Occupational Therapist",
  description:
    "Meet Melissa O'Neal, OTR/L, the occupational therapist behind The Postpartum OT and host of the Functional Fourth Trimester podcast.",
  alternates: { canonical: "/about" },
};

/*
  Third person, confirmed facts only: OTR/L and host of the podcast. Her
  story, years of practice, licenses, other credentials, the Ability Village
  role and the Lauren tribute all wait on Melissa's approval. Photos are the
  ones already published on her live site (Tyler, Dec 15, 2026).
*/
export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="Melissa O'Neal, OTR/L: The Postpartum Occupational Therapist Behind The Postpartum OT"
        wide
        crumbs={[{ name: "About", href: "/about" }]}
      />

      <Container className="pt-14 lg:pt-20">
        <div className="grid items-start gap-12 md:grid-cols-12 md:gap-10">
          <div className="echo echo-static w-full max-w-[17rem] rounded-[0_40px_0_40px] md:col-span-4">
            <FramedPhoto
              photo={melissaPhotos.headshot}
              aspect="aspect-[4/5]"
              rounded="rounded-[0_40px_0_40px]"
              sizes="(min-width: 768px) 17rem, 100vw"
              position="50% 30%"
              priority
            />
          </div>
          <div className="md:col-span-8">
            <p className="capsule max-w-[56ch] font-serif text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] leading-[1.6] text-heading">
              Melissa O&apos;Neal is an occupational therapist and a mom. Her focus is daily life after birth: the routines,
              roles and small tasks that suddenly feel hard, for moms, dads and everyone helping at home.
            </p>
          </div>
        </div>
      </Container>

      <Section id="why" title="Why Melissa O'Neal focuses on daily life after birth">
        <div className="grid items-start gap-10 md:grid-cols-12">
        <div className="max-w-[62ch] space-y-4 text-[1.0625rem] leading-[1.75] md:col-span-7">
          <p>
            Occupational therapy helps people do what they want and need to do. When Melissa entered OT school, she realized
            that supporting new families fit within occupational therapy. For new parents, that includes sleep, roles and
            routines, mental health, play, and connection.
          </p>
          <p>
            She can&apos;t promise the early weeks will be easy. She wants every parent to feel held, cared for, and not
            alone. Stress, overwhelm and anxiety are okay to feel, and you deserve a plan that works for your family.
          </p>
        </div>
        <FramedPhoto
          photo={melissaPhotos.overlook}
          aspect="aspect-[4/5]"
          sizes="(min-width: 768px) 20rem, 100vw"
          className="w-full max-w-[20rem] md:col-span-4 md:col-start-9"
        />
        </div>
      </Section>

      <Section id="credentials" title="Credentials" className="border-t border-line">
        <List items={["OTR/L, occupational therapist", "Host of the Functional Fourth Trimester podcast"]} />
      </Section>

      <Section id="podcast" title="Host of the Functional Fourth Trimester podcast" className="border-t border-line">
        <p className="max-w-[60ch] text-[1.0625rem] leading-[1.75]">
          Honest conversations about life after a baby, with parents and experts, about the real stuff: sleep, feeding, going
          back to work and births that didn&apos;t go as planned.
        </p>
        <ArrowLink href="/podcast" className="mt-6">
          Listen to the podcast
        </ArrowLink>
      </Section>

      <Container>
        <p className="max-w-[60ch] font-sans text-[0.9375rem] text-muted">
          Melissa offers support, not medical advice. Please talk with your doctor about physical or mental health concerns.
        </p>
      </Container>
      <SignupPanel source="about" />
      <ClosingBand />
    </>
  );
}

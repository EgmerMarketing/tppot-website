import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/page/PageIntro";
import FramedPhoto from "@/components/page/FramedPhoto";
import { melissaPhotos } from "@/lib/photos";
import { Container } from "@/components/page/Blocks";
import { ClosingBand } from "@/components/page/Shared";
import ContactForm from "@/components/site/ContactForm";

export const metadata: Metadata = {
  title: "Contact Melissa at The Postpartum OT",
  description: "Get in touch with Melissa O'Neal, OTR/L, at The Postpartum OT: parents, caregivers, professionals and media.",
  alternates: { canonical: "/contact" },
};

type Props = { searchParams: Promise<{ as?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const as = (await searchParams).as;
  const audience = as === "professional" || as === "parent" || as === "media" ? as : "";
  return (
    <>
      <PageIntro
        title="Contact Melissa at The Postpartum OT"
        crumbs={[{ name: "Contact", href: "/contact" }]}
        lead="What can Melissa help you with? Send a note and she'll reply by email."
      />
      <Container className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <section aria-labelledby="form-title" className="lg:col-span-7">
            <h2 id="form-title" className="t-h2-band">
              Send a message
            </h2>
            <div className="mt-8">
              <ContactForm defaultAudience={audience} />
            </div>
          </section>
          <aside aria-labelledby="urgent-title" className="lg:col-span-4 lg:col-start-9">
            <div className="rounded-frame-card bg-chip p-6 sm:p-8">
              <h2 id="urgent-title" className="font-sans text-[1.0625rem] font-bold text-heading">
                This form isn&apos;t monitored for emergencies
              </h2>
              <p className="mt-3 text-ink">
                If you need help now, call or text{" "}
                <a href="tel:988" className="tlink text-heading">
                  988
                </a>
                , or call{" "}
                <a href="tel:911" className="tlink text-heading">
                  911
                </a>{" "}
                in an emergency.
              </p>
              <Link href="/need-help-now" className="tlink mt-4 inline-flex min-h-11 items-center text-heading">
                Need help now
              </Link>
            </div>
            <FramedPhoto
              photo={melissaPhotos.beach}
              aspect="aspect-[4/5]"
              sizes="(min-width: 1024px) 22rem, 100vw"
              className="mt-8 w-full max-w-[22rem] max-lg:hidden"
            />
          </aside>
        </div>
      </Container>
      <ClosingBand showHelp={false} />
    </>
  );
}

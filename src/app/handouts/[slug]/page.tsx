import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/site/Link";
import { Download, FileText } from "lucide-react";
import PageIntro from "@/components/page/PageIntro";
import { Container } from "@/components/page/Blocks";
import { ClosingBand } from "@/components/page/Shared";
import CompanionCard from "@/components/topic/CompanionCard";
import CompanionRailLayout from "@/components/topic/CompanionRailLayout";
import { familyHandouts } from "@/content/family-handouts";
import { getHandoutPage, handoutPagePath, handoutPages, handoutSections } from "@/content/handout-pages";
import { getTopic } from "@/content/topics";
import { absoluteUrl, articleSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

// Only the handouts below exist; any other slug is a 404. PDFs in
// public/handouts/ are static files and are served before this route.
export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return handoutPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getHandoutPage((await params).slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.subtitle,
    alternates: { canonical: handoutPagePath(page.slug) },
  };
}

function DownloadButton({ href, title, className }: { href: string; title: string; className?: string }) {
  return (
    <a
      href={href}
      download
      // .btn is nowrap with a fixed height; let long titles wrap and grow.
      className={cn("btn h-auto min-h-[52px] max-w-full whitespace-normal py-3 leading-tight", className)}
    >
      <Download aria-hidden="true" strokeWidth={2} className="size-[18px] shrink-0" />
      <span className="min-w-0">Download the {title} handout (PDF)</span>
    </a>
  );
}

export default async function HandoutPage({ params }: Props) {
  const page = getHandoutPage((await params).slug);
  if (!page) notFound();
  const path = handoutPagePath(page.slug);
  const handout = familyHandouts.find((h) => h.page === path);
  if (!handout) throw new Error(`handout-pages: no family-handouts entry for ${path}`);
  const { html, items } = handoutSections(page);
  const topics = handout.topics.map(getTopic).filter((t) => t !== undefined);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleSchema({
              headline: page.title,
              description: page.subtitle,
              datePublished: page.published,
              dateModified: page.published,
              url: absoluteUrl(path),
            }),
          ),
        }}
      />
      <PageIntro
        eyebrow="For Families: Complimentary Handout"
        title={page.title}
        wide
        crumbs={[
          { name: "Resources", href: "/resources" },
          { name: handout.title, href: path },
        ]}
        lead={page.subtitle}
        disclaimer
      >
        <DownloadButton href={handout.href} title={handout.title} className="btn-on-navy" />
      </PageIntro>

      <Container className="pt-12 lg:pt-16">
        <CompanionRailLayout
          items={items}
          jumpLabel="Jump to a section"
          railLabel="Handout navigation and download"
          jumpHeadingLevel={2}
          // The text after the last jump target already outlasts the rail.
          readingClassName="pb-0!"
          companion={
            <CompanionCard
              as="section"
              headingLevel={2}
              titleId="handout-companion-title"
              badge={<FileText aria-hidden="true" strokeWidth={1.75} className="size-5 text-[#0a3660]" />}
              kicker={handout.title}
              title="Printable handout"
              description="Download the free PDF to print or save to your phone."
            >
              <DownloadButton href={handout.href} title={handout.title} className="btn-primary topic-qa-companion-btn" />
              {topics.map((topic) => (
                <Link key={topic.slug} className="topic-qa-secondary-link" href={`/topics/${topic.slug}`}>
                  {topic.name}
                </Link>
              ))}
              <Link className="topic-qa-secondary-link" href="/resources">
                All free handouts
              </Link>
            </CompanionCard>
          }
        >
          <article aria-labelledby="page-title">
            <div className="prose handout-body" dangerouslySetInnerHTML={{ __html: html }} />
          </article>
        </CompanionRailLayout>
      </Container>
      <ClosingBand />
    </>
  );
}

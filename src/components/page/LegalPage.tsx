import PageIntro from "@/components/page/PageIntro";
import { Container } from "@/components/page/Blocks";
import { ClosingBand } from "@/components/page/Shared";
import { cn } from "@/lib/utils";

/* Shared shell for the legal pages. Leave `updated` out when the text carries its own effective date. */
export default function LegalPage({
  title,
  crumb,
  href,
  updated,
  children,
}: {
  title: string;
  crumb: string;
  href: string;
  updated?: string;
  children: React.ReactNode;
}) {
  const date =
    updated && new Date(`${updated}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  return (
    <>
      <PageIntro title={title} wide crumbs={[{ name: crumb, href }]} />
      <Container className="py-14 lg:py-20">
        {date && (
          <p className="font-sans text-[0.9375rem] text-muted">
            Last updated <time dateTime={updated}>{date}</time>
          </p>
        )}
        <div className={cn("prose", date && "mt-8")}>{children}</div>
      </Container>
      <ClosingBand showHelp={false} />
    </>
  );
}

import Link from "@/components/site/Link";
import PageIntro from "@/components/page/PageIntro";
import { ArrowLink, Container } from "@/components/page/Blocks";
import { ClosingBand } from "@/components/page/Shared";

export default function NotFound() {
  return (
    <>
      <PageIntro title="We couldn't find that page" lead="It may have moved when the site was updated. These are good places to start." />
      <Container className="py-14 lg:py-20">
        <ul className="flex flex-col gap-1">
          <li><ArrowLink href="/start-here">Start here</ArrowLink></li>
          <li><ArrowLink href="/topics">Postpartum topics</ArrowLink></li>
          <li><ArrowLink href="/podcast">The podcast</ArrowLink></li>
          <li><ArrowLink href="/need-help-now">Need help now</ArrowLink></li>
        </ul>
        <p className="mt-8 text-muted">
          Or go back to the <Link href="/" className="tlink text-heading">home page</Link>.
        </p>
      </Container>
      <ClosingBand showHelp={false} />
    </>
  );
}

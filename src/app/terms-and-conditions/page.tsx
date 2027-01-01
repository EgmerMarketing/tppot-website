import type { Metadata } from "next";
import Link from "@/components/site/Link";
import LegalPage from "@/components/page/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using thepostpartumot.com.",
  alternates: { canonical: "/terms-and-conditions" },
};

/* Approved by Tyler, Dec 5, 2026. No venue, refund or
   guarantee terms on purpose; nothing is sold on the site today. */
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" crumb="Terms" href="/terms-and-conditions" updated="2026-12-04">
      <p>
        thepostpartumot.com is run by Postpartum OT LLC. By using the site, you agree to these terms.
      </p>
      <h2>Educational information only</h2>
      <p>
        Everything on this site, in the podcast and in the handouts is educational information. It isn&apos;t medical or
        professional advice. Read the full <Link href="/disclaimer">disclaimer</Link>.
      </p>
      <h2>Using the content</h2>
      <p>
        You are welcome to read, print and share the site and handouts for your own family&apos;s use. The words, handouts,
        logo and podcast belong to Postpartum OT LLC, so please don&apos;t copy or sell them without permission.
      </p>
      <h2>Links to other sites</h2>
      <p>The site links to other websites and services. We don&apos;t control them and aren&apos;t responsible for their content.</p>
      <h2>Questions</h2>
      <p>
        Email <a href="mailto:hello@thepostpartumot.com">hello@thepostpartumot.com</a> or use the{" "}
        <Link href="/contact">contact form</Link>.
      </p>
    </LegalPage>
  );
}

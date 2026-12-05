import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/page/LegalPage";

export const metadata: Metadata = {
  title: "Disclaimer: Educational Information, Not Medical Advice",
  description: "The Postpartum OT shares educational information. It isn't medical or professional advice.",
  alternates: { canonical: "/disclaimer" },
};

/* Draft: needs Tyler's yes before it goes to the client or live. */
export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer: Educational Information, Not Medical Advice" crumb="Disclaimer" href="/disclaimer" updated="2026-12-04">
      <p>
        The Postpartum OT shares educational information. It isn&apos;t medical or professional advice, and it doesn&apos;t
        replace care from your own doctor, midwife, pediatrician or mental health provider.
      </p>
      <p>
        Melissa offers support, not medical advice. Please talk with your doctor about physical or mental health concerns.
        Reading this site, listening to the podcast or joining the community does not create a patient or client
        relationship.
      </p>
      <h2>If you need help now</h2>
      <p>
        If you or your baby are in danger, call 911. In crisis, call or text 988. The{" "}
        <Link href="/need-help-now">Need Help Now</Link> page lists urgent warning signs and support lines.
      </p>
      <h2>Guests and outside links</h2>
      <p>
        Podcast guests and linked websites share their own views and information. Check anything you read or hear with your
        own provider before acting on it.
      </p>
    </LegalPage>
  );
}

import type { Metadata } from "next";
import Link from "@/components/site/Link";
import LegalPage from "@/components/page/LegalPage";

export const metadata: Metadata = {
  title: "Accessibility Statement for The Postpartum OT",
  description: "How thepostpartumot.com is built and tested for accessibility, and how to report a problem.",
  alternates: { canonical: "/accessibility-disclaimer" },
};

/* The testing paragraph describes the automated and browser checks run on
   Dec 4, 2026 before client review. Update it after any manual screen
   reader pass or later audit. */
export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility Statement for The Postpartum OT" crumb="Accessibility" href="/accessibility-disclaimer" updated="2026-12-04">
      <p>
        Every family should be able to use this site, including parents with disabilities and parents reading one handed at
        3 AM. The site is built with the goal of meeting the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.
      </p>
      <h2>What we do</h2>
      <ul>
        <li>One clear page title (H1) on every page, with headings in order below it</li>
        <li>Text and buttons in colors with strong contrast, in light and dark mode</li>
        <li>Zoom is never blocked, and pages reflow on small screens without sideways scrolling</li>
        <li>Everything works with a keyboard, with a visible focus outline</li>
        <li>Motion is kept small and turns off when your device asks for reduced motion</li>
        <li>Forms have visible labels and never ask for health information</li>
      </ul>
      <h2>How the site is tested</h2>
      <p>
        On December 4, 2026, every page was checked with the axe automated accessibility tests and reviewed in Chrome and
        Safari engines, at phone and desktop widths, in light and dark mode. Automated tests can&apos;t catch everything, so
        we also welcome reports from people who use the site.
      </p>
      <h2>Tell us about a problem</h2>
      <p>
        If something doesn&apos;t work for you, please tell us through the <Link href="/contact">contact page</Link> or at{" "}
        <a href="mailto:hello@thepostpartumot.com">hello@thepostpartumot.com</a>, and we&apos;ll work on a fix.
      </p>
    </LegalPage>
  );
}

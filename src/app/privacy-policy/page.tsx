import type { Metadata } from "next";
import Link from "@/components/site/Link";
import LegalPage from "@/components/page/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What The Postpartum OT collects through its forms, how it is used, and how to ask for it to be deleted.",
  alternates: { canonical: "/privacy-policy" },
};

/*
  Written from what the code does on Dec 4, 2026: the signup and
  contact forms email the inbox through an email delivery service; no
  analytics, ad pixels or cookies are set; the theme choice is kept in the
  browser's local storage. Update this page when an email list tool, GA4 or
  the consent banner is added. Approved by Tyler, Dec 5, 2026.
  Updated Dec 20, 2026: email signups now go to Melissa's umails.app list
  (double opt-in) instead of being emailed to her inbox.
  Updated Dec 20, 2026: the contact form is now Melissa's uforms.app form,
  embedded on the contact page, instead of the site's own form.
*/
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" crumb="Privacy" href="/privacy-policy" updated="2026-12-20">
      <p>
        This policy explains what The Postpartum OT (Postpartum OT LLC) collects through thepostpartumot.com and what happens
        to it.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Email signup:</strong> your email address and your first name if you give it.
        </li>
        <li>
          <strong>Contact form:</strong> your name, email address, the option you chose under &quot;I am a&quot; if you
          pick one, your message, and your agreement to be contacted about your request.
        </li>
      </ul>
      <p>The forms never ask for health information. Please don&apos;t include health details in a message.</p>
      <h2>How it is used</h2>
      <p>
        Email signups are sent to Melissa&apos;s email list, which is managed with umails.app. We use a double opt-in, so
        you will get an email asking you to confirm your address before you receive her updates. The contact form on our
        contact page is provided by uforms.app and loads from uforms.app inside that page. When you send it, your
        message is stored in Melissa&apos;s uforms.app account so she can read it and reply to you by email. Your information
        is not sold or shared for advertising.
      </p>
      <h2>Cookies and tracking</h2>
      <p>
        This site uses optional Google Analytics (GA4) to understand which articles and handouts are most helpful. Analytics
        cookies stay off by default until you accept them in our cookie banner, and they stay off if your browser sends a
        Global Privacy Control signal. You can change or withdraw your choice at any time using the Cookie settings button in
        the footer. We do not use advertising pixels. If you switch to dark mode, that choice is saved in your own browser so
        the site remembers it. Our hosting provider keeps standard server logs, such as IP addresses, to run and protect the
        site.
      </p>
      <p>
        Podcast audio plays from the podcast&apos;s hosting service when you press play, and links to Apple Podcasts or
        Spotify take you to those services, which have their own privacy policies.
      </p>
      <h2>Your choices</h2>
      <p>
        You can unsubscribe from emails at any time. To see, correct or delete what you have sent us, email{" "}
        <a href="mailto:hello@thepostpartumot.com">hello@thepostpartumot.com</a> or use the{" "}
        <Link href="/contact">contact form</Link>.
      </p>
      <h2>Children</h2>
      <p>This site is for adults. We don&apos;t knowingly collect information from children.</p>
      <h2>Changes</h2>
      <p>If this policy changes, the date at the top of this page changes with it.</p>
    </LegalPage>
  );
}

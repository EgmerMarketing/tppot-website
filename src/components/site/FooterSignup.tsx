"use client";

import { usePathname } from "next/navigation";
import SignupForm from "@/components/site/SignupForm";
import { withSlash } from "@/lib/routes";

/* The Need Help Now page carries no email form, so the footer signup steps
   aside there. On pages that already have a signup form in the main content,
   CSS (globals.css, .footer-signup) swaps the footer form for a short line so
   the same form never shows twice on one page. The homepage is the
   exception: it shows the footer form so the left column balances the nav. */
export default function FooterSignup() {
  const pathname = withSlash(usePathname());
  // The homepage keeps the footer form so the left column balances the nav.
  const swap = pathname !== "/";
  if (pathname === "/need-help-now/") {
    return (
      <section aria-labelledby="footer-signup">
        <h2 id="footer-signup" className="t-h2-band max-w-[22ch]">
          You don&apos;t have to do this alone.
        </h2>
        <p className="mt-4 max-w-[46ch] text-on-navy-muted">
          In crisis, call or text 988. In an emergency, call 911.
        </p>
      </section>
    );
  }
  return (
    <>
      <section aria-labelledby="footer-signup" className={swap ? "footer-signup" : undefined}>
        <h2 id="footer-signup" className="t-h2-band max-w-[22ch]">
          Get new episodes, free handouts and the community launch date.
        </h2>
        <div className="mt-8 max-w-xl">
          <SignupForm source="footer" submitLabel="Sign me up" tone="navy" />
        </div>
      </section>
      <section aria-labelledby="footer-signup-alt" className={swap ? "footer-signup-alt" : "hidden"}>
        <h2 id="footer-signup-alt" className="t-h2-band max-w-[22ch]">
          You don&apos;t have to do this alone.
        </h2>
        <p className="mt-4 max-w-[46ch] text-on-navy-muted">
          Use the signup form on this page for new episodes, free handouts and the community launch date.
        </p>
      </section>
    </>
  );
}

"use client";

import { usePathname } from "next/navigation";
import SignupForm from "@/components/site/SignupForm";

/* The Need Help Now page carries no email form, so the footer signup steps
   aside there. */
export default function FooterSignup() {
  const pathname = usePathname();
  if (pathname === "/need-help-now") {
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
    <section aria-labelledby="footer-signup">
      <h2 id="footer-signup" className="t-h2-band max-w-[22ch]">
        Get new episodes, free handouts and the community launch date.
      </h2>
      <div className="mt-8 max-w-xl">
        <SignupForm source="footer" submitLabel="Sign me up" tone="navy" />
      </div>
    </section>
  );
}

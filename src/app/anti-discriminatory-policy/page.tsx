import type { Metadata } from "next";
import LegalPage from "@/components/page/LegalPage";

export const metadata: Metadata = {
  title: "Anti-Discriminatory Policy",
  description:
    "The Postpartum OT complies with applicable Federal civil rights laws. Read our anti-discriminatory policy and how to file a grievance or complaint.",
  alternates: { canonical: "/anti-discriminatory-policy" },
};

/* Ported word for word from the old WordPress page, except the added
   "Email:" line. Don't edit the wording without approval from the site owners. */
export default function AntiDiscriminatoryPolicyPage() {
  return (
    <LegalPage title="Anti-Discriminatory Policy" crumb="Anti-Discriminatory Policy" href="/anti-discriminatory-policy">
      <p>The use of &quot;we, us, our, and company&quot; refers to The Postpartum OT.</p>
      <p>Effective: December 18, 2026</p>
      <p>
        The Postpartum OT complies with applicable Federal civil rights laws and does not discriminate on the basis of race,
        color, national origin, age, disability, sexual orientation, or sex. This office does not exclude people or treat them
        differently because of race, color, national origin, age, disability, sexual orientation, or sex.
      </p>
      <h2>This Office:</h2>
      <ul>
        <li>
          Provides free aids and services to people with disabilities to communicate effectively with us, which may include:
          <ul className="mt-2">
            <li>Qualified sign language interpreters</li>
            <li>Written information in other formats (large print, audio, accessible electronic formats, other formats)</li>
          </ul>
        </li>
        <li>
          Provides free language services to people whose primary language is not English, which may include:
          <ul className="mt-2">
            <li>Qualified interpreters</li>
            <li>Translation services</li>
            <li>Information written in other languages</li>
          </ul>
        </li>
      </ul>
      <p>If you need these services, contact us at the address, phone number, or email address provided below.</p>
      <p>
        <span className="me-1">Email:</span>{" "}
        <a
          href="mailto:hello@thepostpartumot.com"
          className="inline-flex min-h-11 items-center wrap-anywhere focus-visible:outline-offset-2"
        >
          hello@thepostpartumot.com
        </a>
      </p>
      <p>
        If you believe that this office has failed to provide these services or discriminated in another way on the basis of
        race, color, national origin, age, disability, or sex, you can file a grievance with us at the address, phone number, or
        email address provided on this website under the &quot;Contact&quot; tab.
      </p>
      <p>
        You can file a grievance in person, by mail, or by email. If you need help filing a grievance, we are available to help
        you.
      </p>
      <p>
        You can also file a civil rights complaint with the U.S. Department of Health and Human Services, Office for Civil
        Rights, electronically through the Office for Civil Rights Complaint Portal, available at:{" "}
        <a href="https://ocrportal.hhs.gov/ocr/portal/lobby.jsf" target="_blank" rel="noopener noreferrer" className="wrap-anywhere">
          https://ocrportal.hhs.gov/ocr/portal/lobby.jsf
        </a>
        , or by mail or phone at:
      </p>
      <p>
        U.S. Department of Health and Human Services
        <br />
        200 Independence Avenue, SW
        <br />
        Room 509F, HHH Building
        <br />
        Washington, D.C. 20201
        <br />
        1-800-368-1019, 800-537-7697 (TDD)
      </p>
      <p>
        Complaint forms are available at:{" "}
        <a href="http://www.hhs.gov/ocr/office/file/index.html" target="_blank" rel="noopener noreferrer" className="wrap-anywhere">
          http://www.hhs.gov/ocr/office/file/index.html
        </a>
      </p>
    </LegalPage>
  );
}

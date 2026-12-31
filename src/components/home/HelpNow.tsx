import Link from "@/components/site/Link";
import { ArrowRight, Phone } from "lucide-react";
import { helpLines } from "@/lib/helplines";

/* Sits inside the teal help band; all text #061726. Lines live in
   lib/helplines.ts. */
const lines = helpLines;

export default function HelpNow() {
  return (
    <section aria-labelledby="help-title">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="help-title" className="t-h2-band">
          If you need help right now
        </h2>
        <Link href="/need-help-now" className="tlink arrow-link inline-flex min-h-11 items-center gap-2">
          Warning signs and more support
          <ArrowRight aria-hidden="true" strokeWidth={2} className="size-4" />
        </Link>
      </div>
      <ul className="mt-10 grid items-stretch gap-8 md:grid-cols-[1fr_1.4fr_1fr] md:gap-10">
        {lines.map((line) => (
          <li key={line.name} className="help-line flex h-full flex-col border-t-[1.5px] border-[rgb(6_23_38/0.28)] pt-6">
            <h3 className="font-sans text-[1.125rem] font-bold leading-[1.3]">{line.name}</h3>
            <p className="mt-2 pb-5">{line.detail}</p>
            <a href={line.href} className="btn btn-on-teal mt-auto w-fit">
              <Phone aria-hidden="true" strokeWidth={1.75} className="size-[18px]" />
              {line.action}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

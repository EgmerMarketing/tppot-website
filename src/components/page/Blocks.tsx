import Link from "@/components/site/Link";
import { ArrowRight, Phone } from "lucide-react";
import { helpLines } from "@/lib/helplines";
import { cn } from "@/lib/utils";

/* Shared building blocks for inner pages. Type and color only: no icon
   chips, no shadows, no hover lifts. */

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-10", className)}>{children}</div>;
}

/** A page section with a keyword-bearing H2 and a left-aligned reading column. */
export function Section({
  id,
  title,
  intro,
  children,
  className,
  tone = "default",
}: {
  id: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  /** "tinted" gives the section a full-width mist teal surface so neighbouring sections read as separate. */
  tone?: "default" | "tinted";
}) {
  return (
    <section
      id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-28 py-14 lg:py-20", tone === "tinted" && "section-tinted border-t border-line", className)}
    >
      <Container>
        <h2 id={`${id}-title`} className="t-h2-page max-w-[24ch] text-balance">
          {title}
        </h2>
        {intro && <div className="t-lead mt-5 max-w-[60ch] text-muted">{intro}</div>}
        {children && <div className="mt-10">{children}</div>}
      </Container>
    </section>
  );
}

/** Answer-first capsule: 40 to 60 words, real text, a teal rule on the left. */
export function Capsule({ children }: { children: React.ReactNode }) {
  return (
    <Container className="pt-14 lg:pt-20">
      <p className="capsule max-w-[60ch] font-serif text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] leading-[1.6] text-heading">
        {children}
      </p>
    </Container>
  );
}

/** Question entries ruled like the home FAQ: an H3 and its answer. */
export function QuestionList({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  return (
    <div className="max-w-[48rem] border-b border-line">
      {items.map((item) => (
        <article key={item.q} className="border-t border-line py-8 sm:py-10">
          <h3 className="font-serif text-[clamp(1.375rem,1.15rem+0.8vw,1.875rem)] leading-[1.22] tracking-[-0.01em]">{item.q}</h3>
          <div className="mt-4 max-w-[62ch] space-y-4 text-[1.0625rem] leading-[1.75] text-ink">{item.a}</div>
        </article>
      ))}
    </div>
  );
}

/** Plain bulleted list in the reading column. */
export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="max-w-[62ch] space-y-3">
      {items.map((item, i) => (
        <li key={i} className="relative pl-6 text-[1.0625rem] leading-[1.7]">
          {/* Solid round bullet, decorative only, aligned to the first line. */}
          <span aria-hidden="true" className="absolute left-0.5 top-[0.7em] size-2 rounded-full bg-accent-display" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * Help box for safety topics, placed in the first screen. The three
 * verified lines as call buttons. Styled like the Brand Teal help band
 * (#469695, #061726 text) used on the homepage and in the closing band, with
 * the three call buttons aligned on one baseline on desktop.
 */
export function HelpBox({ className }: { className?: string }) {
  return (
    <Container className={cn("pt-10", className)}>
      <aside
        aria-labelledby="helpbox-title"
        className="help-box rounded-frame-card bg-teal p-6 text-on-teal [--focus:#061726] [--link-underline:#061726] [--ring-gap:#469695] sm:p-8 lg:p-10"
      >
        <h2 id="helpbox-title" className="font-sans text-[1.25rem] font-bold text-on-teal">
          Need help right now?
        </h2>
        <ul className="mt-6 grid items-stretch gap-8 md:grid-cols-[1fr_1.4fr_1fr] md:gap-10">
          {helpLines.map((line) => (
            <li key={line.name} className="flex h-full flex-col border-t-[1.5px] border-[rgb(6_23_38/0.25)] pt-5">
              <p className="font-sans text-[1.0625rem] font-bold leading-snug text-on-teal">{line.name}</p>
              <p className="mt-2 pb-5 text-[1rem] leading-relaxed text-on-teal">{line.detail}</p>
              <a href={line.href} className="btn btn-on-teal mt-auto w-fit">
                <Phone aria-hidden="true" strokeWidth={1.75} className="size-[18px]" />
                {line.action}
              </a>
            </li>
          ))}
        </ul>
        <Link href="/need-help-now" className="tlink mt-8 inline-flex min-h-11 items-center text-on-teal">
          Warning signs and more support
        </Link>
      </aside>
    </Container>
  );
}

/** Byline and date line under topic pages and posts. */
export function Byline({ updated, label = "Updated" }: { updated: string; label?: string }) {
  const date = new Date(`${updated}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
  return (
    <p className="font-sans text-[0.9375rem] text-muted">
      By{" "}
      <Link href="/about" className="tlink text-heading">
        Melissa O&apos;Neal, OTR/L
      </Link>
      . {label} <time dateTime={updated}>{date}</time>.
    </p>
  );
}

export function ArrowLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("tlink arrow-link inline-flex min-h-11 items-center gap-2 text-heading", className)}>
      {children}
      <ArrowRight aria-hidden="true" strokeWidth={2} className="size-4" />
    </Link>
  );
}

/** Ruled cards in a grid, used for stage lists, topic links and offers. */
export function LinkCards({
  items,
  columns = 3,
}: {
  items: { href: string; title: string; body: string }[];
  columns?: 2 | 3;
}) {
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-2", columns === 3 && "lg:grid-cols-3")}>
      {items.map((item) => (
        <li key={item.href} className="echo rounded-frame-card">
          <Link href={item.href} className="group flex h-full flex-col justify-between gap-8 rounded-frame-card border border-line bg-surface p-7">
            <h3 className="t-h3 underline decoration-transparent decoration-[1.5px] underline-offset-[6px] transition-[text-decoration-color] duration-300 group-hover:decoration-current">
              {item.title}
            </h3>
            <p className="text-[1rem] leading-relaxed text-muted">{item.body}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

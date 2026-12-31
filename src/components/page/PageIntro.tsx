import Link from "next/link";
import { BASE_URL, breadcrumbSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

export type Crumb = { name: string; href: string };

/*
  Navy intro band for every inner page, in the same logo-frame shape as the
  home hero. It tucks under the floating header card. Breadcrumbs sit above
  the H1 and also go out as BreadcrumbList schema. No motion on inner pages.
*/
export default function PageIntro({
  eyebrow,
  title,
  lead,
  crumbs = [],
  disclaimer = false,
  children,
  wide = false,
  headingClassName,
}: {
  /** Short label above the H1. */
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  crumbs?: Crumb[];
  disclaimer?: boolean;
  children?: React.ReactNode;
  wide?: boolean;
  headingClassName?: string;
}) {
  const trail = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section
      aria-labelledby="page-title"
      className="hero-band band band-navy band-upper isolate -mt-(--header-h) py-0! animate-none!"
    >
      {crumbs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              breadcrumbSchema(trail.map((c) => ({ name: c.name, url: `${BASE_URL}${c.href === "/" ? "" : c.href}` }))),
            ),
          }}
        />
      )}
      <div className="mx-auto max-w-[84rem] px-4 pb-12 pt-[calc(var(--header-h)+1.75rem)] sm:px-6 lg:px-10 lg:pb-16 lg:pt-[calc(var(--header-h)+2.5rem)]">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-[0.875rem] text-on-navy-muted">
              {trail.map((crumb, i) => {
                const last = i === trail.length - 1;
                return (
                  <li key={crumb.href} className="flex items-center gap-2">
                    {last ? (
                      <span aria-current="page" className="text-on-navy">
                        {crumb.name}
                      </span>
                    ) : (
                      <Link href={crumb.href} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-on-navy hover:underline">
                        {crumb.name}
                      </Link>
                    )}
                    {!last && <span aria-hidden="true">/</span>}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="mb-3 font-sans text-[1rem] font-bold text-on-navy-accent">{eyebrow}</p>}
        <h1 id="page-title" className={cn("t-h1-page", wide ? "max-w-[28ch]" : "max-w-[20ch]", headingClassName)}>
          {title}
        </h1>
        {lead && <div className="t-lead mt-5 max-w-[58ch] text-on-navy-muted">{lead}</div>}
        {children && <div className="mt-6">{children}</div>}
        {disclaimer && (
          <p className="mt-6 max-w-[60ch] font-sans text-[0.875rem] text-on-navy-muted">
            Educational information, not medical or professional advice. In crisis? Call or text{" "}
            <a href="tel:988" className="tlink text-on-navy">
              988
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}

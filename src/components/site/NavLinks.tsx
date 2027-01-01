"use client";

import Link from "@/components/site/Link";
import { usePathname } from "next/navigation";
import TopicsMenu from "@/components/site/TopicsMenu";
import { mainNav } from "@/lib/nav";
import { withSlash } from "@/lib/routes";

export default function NavLinks() {
  const pathname = withSlash(usePathname());
  return (
    <ul className="flex items-center gap-7">
      {mainNav.map((item) => {
        const current = pathname.startsWith(withSlash(item.href));
        if (item.href === "/topics") return <TopicsMenu key={item.href} />;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className="nav-link inline-flex min-h-11 items-center font-sans text-[0.9375rem] tracking-[0.005em] text-ink transition-colors duration-200 hover:text-heading aria-[current=page]:font-bold aria-[current=page]:text-heading"
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

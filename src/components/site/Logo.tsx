"use client";

import Link from "@/components/site/Link";
import { usePathname } from "next/navigation";

/**
 * Brand guide lockups (page 8), extracted from Melissa's style guide PDF.
 * Light surfaces get the navy and teal lockup; dark surfaces get white and teal.
 * The link carries the accessible name, so both images are decorative.
 * The logo always links home. When already on the home page, it scrolls
 * smoothly back to the top (instantly when the visitor prefers reduced motion).
 */
export default function Logo({ variant = "auto", className = "" }: { variant?: "auto" | "on-dark"; className?: string }) {
  const pathname = usePathname();

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname !== "/") return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (window.location.hash) window.history.replaceState(null, "", "/");
  }

  return (
    <Link
      href="/"
      aria-label="The Postpartum OT, home"
      onClick={handleClick}
      className={`logo-link inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-sm ${className}`}
    >
      {variant === "auto" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/brand/logo-lockup-navy-teal.png"
          alt=""
          width={967}
          height={236}
          fetchPriority="high"
          className="logo-on-light block h-[var(--logo-h)] w-auto"
        />
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/logo-lockup-white-teal.png"
        alt=""
        width={1316}
        height={321}
        loading="eager"
        className={`${(variant === "auto" ? "logo-on-dark" : "block")} h-[var(--logo-h)] w-auto`}
      />
    </Link>
  );
}

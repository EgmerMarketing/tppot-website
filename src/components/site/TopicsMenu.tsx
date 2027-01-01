"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "@/components/site/Link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { topicNav } from "@/lib/nav";
import { withSlash } from "@/lib/routes";

/**
 * Desktop Topics split control: the "Topics" link goes to /topics, and a
 * separate chevron button toggles the submenu (WAI-ARIA disclosure pattern).
 * Enter or Space on the chevron toggles, Escape closes and returns focus to
 * the chevron, and the panel closes when focus or a pointer click leaves it.
 */
export default function TopicsMenu() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const pathname = withSlash(usePathname());
  const current = pathname.startsWith("/topics/");

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const linkClass =
    "flex min-h-11 cursor-pointer items-center rounded-[0_10px_0_10px] px-3 py-2 font-sans text-[0.9375rem] leading-snug text-ink transition-colors hover:bg-chip hover:text-heading aria-[current=page]:bg-chip aria-[current=page]:font-bold aria-[current=page]:text-heading";

  return (
    <li
      ref={wrapRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <div className="flex items-center">
        <Link
          href="/topics"
          onClick={() => setOpen(false)}
          aria-current={current ? "page" : undefined}
          className="nav-link inline-flex min-h-11 items-center font-sans text-[0.9375rem] tracking-[0.005em] text-ink transition-colors duration-200 hover:text-heading aria-[current=page]:font-bold aria-[current=page]:text-heading"
        >
          Topics
        </Link>
        <button
          ref={buttonRef}
          type="button"
          aria-label="Topics menu"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 ml-0.5 inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-ink transition-colors duration-200 hover:text-heading"
        >
          <ChevronDown
            aria-hidden="true"
            strokeWidth={2}
            className={`size-4 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          />
        </button>
      </div>
      <div
        id={panelId}
        hidden={!open}
        className="absolute left-1/2 top-full z-50 mt-3 w-[19rem] max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-[0_18px_0_18px] border border-line bg-surface p-2 shadow-[0_18px_40px_-18px_rgb(10_54_96/0.45)]"
      >
        <ul className="grid gap-0.5">
          {topicNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={pathname === withSlash(item.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

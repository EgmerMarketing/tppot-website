"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { topicNav } from "@/lib/nav";

/**
 * Desktop Topics disclosure (WAI-ARIA disclosure navigation pattern).
 * Enter or Space toggles, Escape closes and returns focus to the button,
 * and the panel closes when focus or a pointer click leaves it.
 */
export default function TopicsMenu() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const pathname = usePathname();
  const current = pathname === "/topics" || pathname.startsWith("/topics/");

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
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="nav-link inline-flex min-h-11 cursor-pointer items-center gap-1 font-sans text-[0.9375rem] tracking-[0.005em] text-ink transition-colors duration-200 hover:text-heading aria-[current=page]:font-bold aria-[current=page]:text-heading"
        aria-current={current ? "page" : undefined}
      >
        Topics
        <ChevronDown
          aria-hidden="true"
          strokeWidth={2}
          className={`size-4 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>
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
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-line pt-1">
            <Link
              href="/topics"
              aria-current={pathname === "/topics" ? "page" : undefined}
              onClick={() => setOpen(false)}
              className={`${linkClass} font-bold text-heading`}
            >
              All topics
            </Link>
          </li>
        </ul>
      </div>
    </li>
  );
}

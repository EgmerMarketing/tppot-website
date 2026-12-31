"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/site/Link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import Logo from "@/components/site/Logo";
import { footerNav, helpHref, mainNav, topicNav } from "@/lib/nav";
import { withSlash } from "@/lib/routes";

/**
 * Small-screen menu on the native dialog element (focus trap, Escape to close
 * and inert page content for free). Sits on brand navy in both themes.
 */
export default function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = withSlash(usePathname());

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="grid size-11 place-items-center text-heading"
      >
        <span className="sr-only">Open menu</span>
        <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
          <span className="h-[1.5px] w-full rounded-full bg-current" />
          <span className="h-[1.5px] w-3/4 self-end rounded-full bg-current" />
        </span>
      </button>

      <dialog
        id="mobile-menu"
        ref={dialogRef}
        aria-label="Menu"
        onClose={close}
        className="mobile-menu band-navy m-0 h-dvh max-h-none w-full max-w-none p-0 text-on-navy"
      >
        <div className="mx-auto flex min-h-full max-w-xl flex-col px-6 pb-10 pt-4">
          <div className="flex items-center justify-between">
            <Logo variant="on-dark" className="[--logo-h:36px]" />
            <button
              type="button"
              onClick={close}
              className="relative grid size-11 place-items-center text-on-navy"
            >
              <span className="sr-only">Close menu</span>
              <span aria-hidden="true" className="absolute h-[1.5px] w-5 rotate-45 rounded-full bg-current" />
              <span aria-hidden="true" className="absolute h-[1.5px] w-5 -rotate-45 rounded-full bg-current" />
            </button>
          </div>

          <nav aria-label="Main" className="mt-8">
            <ul className="flex flex-col">
              {mainNav.map((item, i) => (
                <li
                  key={item.href}
                  className="menu-item border-b border-white/12 first:border-t"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={pathname === withSlash(item.href) ? "page" : undefined}
                    className="block py-3.5 font-sans text-[1.75rem] font-bold leading-[1.2] text-on-navy aria-[current=page]:underline aria-[current=page]:decoration-on-navy-accent aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8"
                  >
                    {item.label}
                  </Link>
                  {item.href === "/topics" && (
                    <ul aria-label="Topic pages" className="mb-3 ml-1 grid gap-0.5 border-l-[1.5px] border-on-navy-accent/60 pl-4">
                      {topicNav.map((topic) => (
                        <li key={topic.href}>
                          <Link
                            href={topic.href}
                            onClick={close}
                            aria-current={pathname === withSlash(topic.href) ? "page" : undefined}
                            className="flex min-h-11 cursor-pointer items-center py-1.5 font-sans text-[1.0625rem] leading-snug text-on-navy-muted hover:text-on-navy aria-[current=page]:font-bold aria-[current=page]:text-on-navy"
                          >
                            {topic.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link
                          href="/topics"
                          onClick={close}
                          className="flex min-h-11 cursor-pointer items-center py-1.5 font-sans text-[1.0625rem] font-bold leading-snug text-on-navy underline decoration-on-navy-accent underline-offset-4"
                        >
                          All topics
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <Link href={helpHref} onClick={close} className="btn btn-on-navy mt-8 w-full">
            <Phone aria-hidden="true" strokeWidth={1.75} className="size-[18px]" />
            Need help now?
          </Link>

          <ul className="mt-auto grid grid-cols-2 gap-x-4 gap-y-1 pt-10">
            {footerNav.slice(0, 4).map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="inline-flex min-h-11 items-center font-sans text-[0.9375rem] text-on-navy-muted hover:text-on-navy"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </div>
  );
}

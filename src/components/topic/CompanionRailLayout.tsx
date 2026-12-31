"use client";

import { useEffect, useRef, useState } from "react";
import BotanicalSprig from "@/components/topic/BotanicalSprig";
import { cn } from "@/lib/utils";

export type JumpItem = { id: string; label: string };

/* Jump targets land near 208px because html scroll-padding (6rem) adds to
   the target's scroll-margin (112px). Activate an item once its top
   reaches that landing line. */
const ACTIVATE_AT = 220;

function activeItemId(ids: string[]): string {
  let current = ids[0] ?? "";
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= ACTIVATE_AT) current = id;
  }
  return current;
}

function JumpList({
  items,
  activeId,
  onJump,
}: {
  items: JumpItem[];
  activeId: string;
  onJump?: (id: string) => void;
}) {
  return (
    <ul className="topic-qa-toc-list">
      {items.map((item) => {
        const current = item.id === activeId;
        return (
          <li key={item.id}>
            <a
              className="topic-qa-toc-link"
              href={`#${item.id}`}
              aria-current={current ? "location" : undefined}
              aria-label={`Jump to ${item.label}`}
              onClick={() => onJump?.(item.id)}
            >
              <span>{item.label}</span>
              <span aria-hidden="true">›</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Direction 1 layout: a reading column with a sticky right companion rail from
 * 1024px up, and one column with a collapsible jump list below that. Used by
 * topic Q&A sections and handout pages.
 */
export default function CompanionRailLayout({
  items,
  jumpLabel,
  railLabel,
  jumpHeadingLevel = 3,
  intro,
  companion,
  children,
  readingClassName,
}: {
  /** Jump links. Each id must exist in `children`. */
  items: JumpItem[];
  jumpLabel: string;
  railLabel: string;
  jumpHeadingLevel?: 2 | 3;
  /** Shown above the mobile jump list. */
  intro?: React.ReactNode;
  /** Card under the jump list in the rail. */
  companion: React.ReactNode;
  children: React.ReactNode;
  readingClassName?: string;
}) {
  const H = jumpHeadingLevel === 2 ? "h2" : "h3";
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const itemKey = items.map((item) => item.id).join("|");

  useEffect(() => {
    const ids = itemKey.split("|").filter(Boolean);
    const targets = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const update = () => setActiveId(activeItemId(ids));
    const observer = new IntersectionObserver(update, {
      rootMargin: "-112px 0px -40% 0px",
      threshold: [0, 0.25, 0.5, 1],
    });

    targets.forEach((target) => observer.observe(target));
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [itemKey]);

  function handleJump(id: string) {
    setActiveId(id);
    detailsRef.current?.removeAttribute("open");
  }

  return (
    <div className="topic-qa-layout">
      <div className={cn("topic-qa-reading", readingClassName)}>
        {intro}
        <details ref={detailsRef} className="topic-qa-mobile-toc">
          <summary>
            <span>{jumpLabel}</span>
            <span className="topic-qa-mobile-toc-icon" aria-hidden="true">
              +
            </span>
          </summary>
          <nav aria-label={jumpLabel} className="topic-qa-mobile-toc-inner">
            <JumpList items={items} activeId={activeId} onJump={handleJump} />
          </nav>
        </details>

        {children}
      </div>

      <aside className="topic-qa-rail" aria-label={railLabel}>
        <nav className="topic-qa-toc-card" aria-label={jumpLabel}>
          <H className="topic-qa-toc-heading">
            <BotanicalSprig />
            <span>{jumpLabel}</span>
          </H>
          <JumpList items={items} activeId={activeId} onJump={handleJump} />
        </nav>
        {companion}
      </aside>
    </div>
  );
}

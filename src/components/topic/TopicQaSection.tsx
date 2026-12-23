"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/page/Blocks";
import BotanicalSprig from "@/components/topic/BotanicalSprig";
import TopicCompanionCard from "@/components/topic/TopicCompanionCard";
import type { TopicCompanion, TopicQaItem } from "@/lib/topic-qa";

function JumpList({
  items,
  activeId,
  onJump,
}: {
  items: TopicQaItem[];
  activeId: string;
  onJump?: () => void;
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
              aria-label={`Jump to ${item.q}`}
              onClick={onJump}
            >
              <span>{item.q}</span>
              <span aria-hidden="true">›</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function TopicQaSection({
  title,
  items,
  companion,
}: {
  title: string;
  items: TopicQaItem[];
  companion: TopicCompanion;
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const itemKey = items.map((item) => item.id).join("|");

  useEffect(() => {
    const ids = itemKey.split("|").filter(Boolean);
    const articles = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (articles.length === 0) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        if (visible.size === 0) return;
        const next = [...visible.entries()].sort((a, b) => a[1] - b[1])[0]?.[0];
        if (next) setActiveId(next);
      },
      { rootMargin: "-112px 0px -45% 0px", threshold: [0, 0.2, 0.5, 1] },
    );

    articles.forEach((article) => observer.observe(article));
    return () => observer.disconnect();
  }, [itemKey]);

  function closeMobileToc() {
    detailsRef.current?.removeAttribute("open");
  }

  return (
    <section id="questions" aria-labelledby="questions-title" className="topic-qa-section scroll-mt-28 py-14 lg:py-20">
      <Container>
        <div className="topic-qa-layout">
          <div className="topic-qa-reading">
            <h2 id="questions-title" className="t-h2-page max-w-[24ch] text-balance">
              {title}
            </h2>
            <div className="topic-qa-botanical" aria-hidden="true">
              <BotanicalSprig />
            </div>

            <details ref={detailsRef} className="topic-qa-mobile-toc">
              <summary>
                <span>Jump to a question</span>
                <span className="topic-qa-mobile-toc-icon" aria-hidden="true">
                  +
                </span>
              </summary>
              <nav aria-label="Jump to a question" className="topic-qa-mobile-toc-inner">
                <JumpList items={items} activeId={activeId} onJump={closeMobileToc} />
              </nav>
            </details>

            {items.map((item) => (
              <article key={item.id} id={item.id} className="topic-qa-item">
                <h3 className="topic-qa-title">{item.q}</h3>
                <div className="topic-qa-body">
                  {item.a.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <aside className="topic-qa-rail" aria-label="Topic navigation and companion resources">
            <nav className="topic-qa-toc-card" aria-label="Jump to a question">
              <h3 className="topic-qa-toc-heading">
                <BotanicalSprig />
                <span>Jump to a question</span>
              </h3>
              <JumpList items={items} activeId={activeId} />
            </nav>
            <TopicCompanionCard companion={companion} />
          </aside>
        </div>
      </Container>
    </section>
  );
}

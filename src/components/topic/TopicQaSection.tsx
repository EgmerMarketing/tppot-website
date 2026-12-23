"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/page/Blocks";
import BotanicalSprig from "@/components/topic/BotanicalSprig";
import TopicCompanionCard from "@/components/topic/TopicCompanionCard";
import type { TopicCompanion, TopicQaItem } from "@/lib/topic-qa";

/* Jump targets land near 208px because html scroll-padding (6rem) adds to
   the article scroll-margin (112px). Activate a question once its top
   reaches that landing line. */
const ACTIVATE_AT = 220;

function activeQuestionId(ids: string[]): string {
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
  items: TopicQaItem[];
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
              aria-label={`Jump to ${item.q}`}
              onClick={() => onJump?.(item.id)}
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

    const update = () => setActiveId(activeQuestionId(ids));
    const observer = new IntersectionObserver(update, {
      rootMargin: "-112px 0px -40% 0px",
      threshold: [0, 0.25, 0.5, 1],
    });

    articles.forEach((article) => observer.observe(article));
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
                <JumpList items={items} activeId={activeId} onJump={handleJump} />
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
              <JumpList items={items} activeId={activeId} onJump={handleJump} />
            </nav>
            <TopicCompanionCard companion={companion} />
          </aside>
        </div>
      </Container>
    </section>
  );
}

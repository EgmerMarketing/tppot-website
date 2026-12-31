import Link from "next/link";
import type { TopicCompanion } from "@/lib/topic-qa";

export default function TopicCompanionCard({ companion }: { companion: TopicCompanion }) {
  return (
    <aside className="topic-qa-companion" aria-labelledby="topic-companion-title">
      <div className="topic-qa-companion-top">
        <span className="topic-qa-mw-badge">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/mothered-world-icon.svg" alt="" width={32} height={32} />
        </span>
        <div>
          <p className="topic-qa-companion-kicker">Mothered World Podcast</p>
          <h3 id="topic-companion-title" className="topic-qa-companion-title">
            Prefer to listen while feeding?
          </h3>
        </div>
      </div>
      <p className="topic-qa-companion-copy">{companion.description}</p>
      <div className="topic-qa-companion-actions">
        <a className="btn btn-primary topic-qa-companion-btn" href={companion.listenHref}>
          {companion.listenLabel}
        </a>
        {companion.handoutPageHref && companion.handoutPageLabel ? (
          <Link className="topic-qa-secondary-link" href={companion.handoutPageHref}>
            {companion.handoutPageLabel}
          </Link>
        ) : null}
        {companion.handoutHref && companion.handoutLabel ? (
          <a className="topic-qa-secondary-link" href={companion.handoutHref} download>
            {companion.handoutLabel}
          </a>
        ) : null}
      </div>
    </aside>
  );
}

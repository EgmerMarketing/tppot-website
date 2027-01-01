import Link from "@/components/site/Link";
import CompanionCard from "@/components/topic/CompanionCard";
import type { TopicCompanion } from "@/lib/topic-qa";

export default function TopicCompanionCard({ companion }: { companion: TopicCompanion }) {
  return (
    <CompanionCard
      titleId="topic-companion-title"
      badge={
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/mothered-world-icon.svg" alt="" width={32} height={32} />
      }
      kicker="Mothered World Podcast"
      title="Prefer to listen while feeding?"
      description={companion.description}
    >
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
    </CompanionCard>
  );
}

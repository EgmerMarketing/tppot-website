/**
 * Mist teal card at the foot of the companion rail. Use `as="section"` when the
 * card sits inside the rail's own <aside>, so complementary landmarks do not nest.
 */
export default function CompanionCard({
  as: Tag = "aside",
  headingLevel = 3,
  titleId,
  badge,
  kicker,
  title,
  description,
  children,
}: {
  as?: "aside" | "section";
  headingLevel?: 2 | 3;
  titleId: string;
  /** Small decorative icon. */
  badge: React.ReactNode;
  kicker: string;
  title: string;
  description: string;
  /** Buttons and links. */
  children: React.ReactNode;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <Tag className="topic-qa-companion" aria-labelledby={titleId}>
      <div className="topic-qa-companion-top">
        <span className="topic-qa-mw-badge">{badge}</span>
        <div>
          <p className="topic-qa-companion-kicker">{kicker}</p>
          <H id={titleId} className="topic-qa-companion-title">
            {title}
          </H>
        </div>
      </div>
      <p className="topic-qa-companion-copy">{description}</p>
      <div className="topic-qa-companion-actions">{children}</div>
    </Tag>
  );
}

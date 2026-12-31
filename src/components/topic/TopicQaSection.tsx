import { Container } from "@/components/page/Blocks";
import BotanicalSprig from "@/components/topic/BotanicalSprig";
import CompanionRailLayout from "@/components/topic/CompanionRailLayout";
import TopicCompanionCard from "@/components/topic/TopicCompanionCard";
import type { TopicCompanion, TopicQaItem } from "@/lib/topic-qa";

export default function TopicQaSection({
  title,
  items,
  companion,
}: {
  title: string;
  items: TopicQaItem[];
  companion: TopicCompanion;
}) {
  return (
    <section id="questions" aria-labelledby="questions-title" className="topic-qa-section scroll-mt-28 py-14 lg:py-20">
      <Container>
        <CompanionRailLayout
          items={items.map((item) => ({ id: item.id, label: item.q }))}
          jumpLabel="Jump to a question"
          railLabel="Topic navigation and companion resources"
          intro={
            <>
              <h2 id="questions-title" className="t-h2-page max-w-[24ch] text-balance">
                {title}
              </h2>
              <div className="topic-qa-botanical" aria-hidden="true">
                <BotanicalSprig />
              </div>
            </>
          }
          companion={<TopicCompanionCard companion={companion} />}
        >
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
        </CompanionRailLayout>
      </Container>
    </section>
  );
}

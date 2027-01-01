import { familyHandoutsFor } from "@/content/family-handouts";

/*
  Melissa's coming-soon handouts. Entries stay here without an href until their
  PDFs are ready, then move to src/content/family-handouts.ts. None are pending.
*/
export type Handout = {
  title: string;
  topic: string;
  blurb: string;
  /** Topic page slugs this handout belongs to. */
  topics: string[];
  audience: "parents" | "family";
  /** Hosted PDF path under /handouts/ when available for direct download. */
  href?: string;
  /** Web page version (/handouts/<slug>). When set, it is the primary link and the PDF is the second one. */
  page?: string;
  /** Card anchor id (/resources/#id). Set on For Families handouts. */
  id?: string;
};

export const handouts: Handout[] = [];

/** Topic page handouts: downloadable For Families guides first, then coming soon. */
export function handoutsFor(topic: string): Handout[] {
  return [...familyHandoutsFor(topic), ...handouts.filter((h) => h.topics.includes(topic))];
}

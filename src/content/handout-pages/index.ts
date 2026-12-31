import { headingAnchorId } from "@/lib/topic-qa";
import { conversationStarters } from "./conversation-starters";
import { shortNaps } from "./short-naps";
import { travelingWithABaby } from "./traveling-with-a-baby";
import { tummyTimeDoesntHaveToHappenOnTheFloor } from "./tummy-time-doesnt-have-to-happen-on-the-floor";

/*
  Handouts published as web pages at /handouts/<slug>. The wording and heading
  structure come from Melissa's accessible HTML files. Each page needs a
  matching entry in family-handouts.ts (its `page` path), which supplies the
  card title and the PDF. Content is bundled, so nothing is read from disk.
*/
export type HandoutPage = {
  slug: string;
  /** Full handout title, used as the page H1. */
  title: string;
  subtitle: string;
  /** Year and month from the handout's version line. */
  published: string;
  /** Trusted, approved body HTML. Starts at H2; styled by .handout-body. */
  html: string;
};

export const handoutPages: HandoutPage[] = [
  shortNaps,
  tummyTimeDoesntHaveToHappenOnTheFloor,
  travelingWithABaby,
  conversationStarters,
];

export const handoutPagePath = (slug: string) => `/handouts/${slug}`;

export function getHandoutPage(slug: string): HandoutPage | undefined {
  return handoutPages.find((p) => p.slug === slug);
}

/**
 * Body HTML with an id on each section heading (plain H2s, not box titles),
 * plus the matching jump links. The wording is untouched.
 */
export function handoutSections(page: HandoutPage): { html: string; items: { id: string; label: string }[] } {
  const used = new Set<string>();
  const items: { id: string; label: string }[] = [];
  const html = page.html.replace(/<h2>([^<]+)<\/h2>/g, (_, label: string) => {
    const id = headingAnchorId(label, used);
    items.push({ id, label });
    return `<h2 id="${id}">${label}</h2>`;
  });
  return { html, items };
}

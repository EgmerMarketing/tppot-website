import { postPath } from "@/lib/routes";
import { BASE_URL, PODCAST, absoluteUrl } from "@/lib/schema";
import { topics } from "@/content/topics";
import { blogPosts } from "@/content/blog";
import { isParentPost } from "@/content/blog/audience";
import { handouts } from "@/content/handouts";
import { familyHandouts } from "@/content/family-handouts";

/*
  llms.txt (llmstxt.org): a short Markdown guide for AI assistants.
  Built from the same content the site renders, so titles and URLs stay accurate.
  Only facts published on the site go here.
*/

const link = (title: string, path: string, note?: string) =>
  `- [${title}](${path.startsWith("http") ? path : absoluteUrl(path)})${note ? `: ${note}` : ""}`;

export function GET() {
  const availableHandouts = [...familyHandouts, ...handouts].filter((h) => h.href);
  const parentPosts = blogPosts.filter((p) => isParentPost(p.slug));
  const professionalPosts = blogPosts.filter((p) => !isParentPost(p.slug));

  const content = [
    "# The Postpartum OT",
    "",
    "> Postpartum support for new moms and dads from an occupational therapist, Melissa O'Neal, OTR/L.",
    "",
    "The Postpartum OT (Postpartum OT LLC) helps new parents with daily life after a baby: sleep, feeding, recovery, routines, mental load and support for dads and partners. It also hosts the Functional Fourth Trimester podcast.",
    "",
    "## Important",
    "",
    "The Postpartum OT shares educational information. It is not medical or professional advice. In crisis, call or text 988; in an emergency, call 911.",
    "",
    "## Key pages",
    "",
    link("Home", "/"),
    link("Start here, by stage", "/start-here", "before baby arrives, the first 12 weeks, months 3 to 12, going back to work, dads and partners, grandparents and caregivers"),
    link("What is postpartum occupational therapy", "/what-is-postpartum-occupational-therapy"),
    link("About Melissa O'Neal, OTR/L", "/about"),
    link("Topics", "/topics"),
    link("Podcast: Functional Fourth Trimester", "/podcast"),
    link("Free handouts and resources", "/resources"),
    link("Community: Functional Fourth Trimester Circle", "/community"),
    link("Blog", "/blog"),
    link("FAQ", "/faq"),
    link("Need help now", "/need-help-now", "crisis lines and warning signs"),
    link("For healthcare professionals", "/services"),
    link("Contact", "/contact"),
    "",
    "## Topics",
    "",
    ...topics.map((t) => link(t.name, `/topics/${t.slug}`, t.description)),
    "",
    "## Podcast",
    "",
    "Functional Fourth Trimester: honest conversations about life after a baby, hosted by Melissa O'Neal, OTR/L. Available on Apple Podcasts and Spotify.",
    "",
    link("All episodes on The Postpartum OT", "/podcast"),
    link("Apple Podcasts", PODCAST.apple),
    link("Spotify", PODCAST.spotify),
    link("RSS feed", PODCAST.feed),
    "",
    "## Free handouts",
    "",
    ...availableHandouts.flatMap((h) => [
      ...(h.page ? [link(h.title, h.page, h.blurb)] : []),
      link(`${h.title} (PDF)`, h.href!, h.blurb),
    ]),
    link("All handouts", "/resources"),
    "",
    "## Blog posts for parents",
    "",
    ...parentPosts.map((p) => link(p.title, postPath(p.slug))),
    "",
    "## Articles for healthcare professionals",
    "",
    ...professionalPosts.map((p) => link(p.title, postPath(p.slug))),
    "",
    "## Site information",
    "",
    link("Privacy Policy", "/privacy-policy"),
    link("Terms of Use", "/terms-and-conditions"),
    link("Disclaimer", "/disclaimer"),
    link("Accessibility", "/accessibility-disclaimer"),
    link("Sitemap", "/sitemap.xml"),
    "",
    "## Contact",
    "",
    "- Email: hello@thepostpartumot.com",
    link("Contact page", "/contact"),
    `- Website: ${BASE_URL}`,
    "",
  ].join("\n");

  return new Response(content, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

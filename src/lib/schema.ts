import { withSlash } from "./routes";

/**
 * Structured data. Only confirmed facts go here: Melissa's OTR/L is the one
 * credential confirmed in the family-first plan (Nov 22, 2026). Years of
 * experience, community size, CDRAC, CBS, PCES and the Ability Village role stay
 * out until Melissa confirms them.
 */

/**
 * Site origin for canonicals, Open Graph, sitemap, robots.txt, llms.txt and
 * JSON-LD. Read at build time; NEXT_PUBLIC_ keeps it usable in client components.
 */
export const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://thepostpartumot.com").replace(/\/+$/, "");

/** Absolute URL of a page, in the same trailing-slash form the site serves. */
export const absoluteUrl = (path: string) => `${BASE_URL}${withSlash(path)}`;

export const PODCAST = {
  name: "Functional Fourth Trimester",
  feed: "https://api.riverside.com/hosting/bAWbeIns.rss",
  apple: "https://podcasts.apple.com/us/podcast/functional-fourth-trimester/id1881077069",
  spotify: "https://open.spotify.com/show/0yuF6uerJGVWdhgysa7Ug3",
};

/** Profiles linked from the live WordPress site (crawled Dec 15, 2026). */
export const SOCIAL = [
  { label: "Instagram", href: "https://www.instagram.com/thepostpartumot/" },
  { label: "Facebook group", href: "https://www.facebook.com/groups/1967522367025806" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UCiP8zC0g3LBP4qAmsLiQ6aw" },
];

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${BASE_URL}/#organization`,
    name: "The Postpartum OT",
    legalName: "Postpartum OT LLC",
    url: BASE_URL,
    founder: { "@id": `${BASE_URL}/#melissa-oneal` },
    description:
      "Postpartum support for new moms and dads from an occupational therapist: sleep, feeding, recovery, routines and daily life after a baby.",
    email: "hello@thepostpartumot.com",
    areaServed: "US",
    sameAs: [PODCAST.apple, PODCAST.spotify, ...SOCIAL.map((s) => s.href)],
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${BASE_URL}/#melissa-oneal`,
    name: "Melissa O'Neal",
    honorificSuffix: "OTR/L",
    jobTitle: "Occupational Therapist",
    knowsAbout: [
      "Postpartum support",
      "Occupational therapy",
      "Fourth trimester",
      "Newborn daily routines",
      "Infant sleep",
      "Feeding routines",
    ],
    worksFor: { "@id": `${BASE_URL}/#organization` },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    name: "The Postpartum OT",
    url: BASE_URL,
    inLanguage: "en-US",
    publisher: { "@id": `${BASE_URL}/#organization` },
  };
}

export function podcastSeriesSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    "@id": `${BASE_URL}/#podcast`,
    name: PODCAST.name,
    url: absoluteUrl("/podcast"),
    webFeed: PODCAST.feed,
    description:
      "Honest conversations about life after a baby, with occupational therapist Melissa O'Neal, OTR/L, and guests.",
    author: { "@id": `${BASE_URL}/#melissa-oneal` },
    publisher: { "@id": `${BASE_URL}/#organization` },
    sameAs: [PODCAST.apple, PODCAST.spotify, ...SOCIAL.map((s) => s.href)],
  };
}

/** Same anchor ids the /podcast page uses for each episode in its Latest episodes list. */
export const episodeAnchor = (id: string) => `episode-${id.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;

/**
 * Episodes of Functional Fourth Trimester, built only from the live RSS feed
 * fields the page already shows. Each episode links to its anchor on /podcast.
 */
export function podcastEpisodeSchemas(
  episodes: {
    id: string;
    title: string;
    number: number | null;
    date: string;
    minutes: number | null;
    summary: string;
    audio: string | null;
  }[],
) {
  return episodes.map((e) => ({
    "@context": "https://schema.org",
    "@type": "PodcastEpisode",
    "@id": absoluteUrl(`/podcast#${episodeAnchor(e.id)}`),
    url: absoluteUrl(`/podcast#${episodeAnchor(e.id)}`),
    name: e.title,
    ...(e.number !== null ? { episodeNumber: e.number } : {}),
    datePublished: e.date,
    ...(e.summary ? { description: e.summary } : {}),
    ...(e.minutes !== null ? { timeRequired: `PT${e.minutes}M` } : {}),
    ...(e.audio ? { associatedMedia: { "@type": "MediaObject", contentUrl: e.audio } } : {}),
    partOfSeries: { "@id": `${BASE_URL}/#podcast` },
  }));
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    mainEntityOfPage: opts.url,
    ...(opts.image ? { image: opts.image } : {}),
    author: { "@id": `${BASE_URL}/#melissa-oneal` },
    publisher: { "@id": `${BASE_URL}/#organization` },
  };
}

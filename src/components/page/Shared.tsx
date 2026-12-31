import Link from "next/link";
import { ArrowRight, BookOpen, Download } from "lucide-react";
import HelpNow from "@/components/home/HelpNow";
import SignupForm from "@/components/site/SignupForm";
import EpisodePlayer from "@/components/site/EpisodePlayer";
import { type Episode, formatEpisodeDate } from "@/lib/podcast";
import { handouts, type Handout } from "@/content/handouts";
import { familyHandoutAnchor, familyPairsFor } from "@/content/family-handouts";
import { Container } from "@/components/page/Blocks";
import { cn } from "@/lib/utils";

/*
  Teal help band that closes every page. The navy footer is band-lower and
  slides under it, so every page must end with this (or another band-upper).
*/
export function ClosingBand({ showHelp = true }: { showHelp?: boolean }) {
  if (!showHelp) {
    /*
      Pages without the help section (Need Help Now, contact, legal,
      professionals, not found) get a compact horizontal strip instead of a
      tall band with one short line. The navy footer slides under this band,
      and the strip paints above it, so the row is centered in the visible teal.
    */
    return (
      <div className="closing-strip-wrap mt-auto pt-14 lg:pt-20">
        <div className="band band-teal band-upper closing-strip">
          <Container className="sm:pr-32! lg:pr-36!">
            <div className="flex flex-col gap-x-8 gap-y-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-sans text-[1.0625rem] font-bold">Healthcare professional?</p>
              <Link
                href="/for-professionals"
                className="tlink arrow-link inline-flex min-h-11 w-fit items-center gap-2 font-sans"
              >
                Find postpartum OT resources
                <ArrowRight aria-hidden="true" strokeWidth={2} className="size-4" />
              </Link>
            </div>
          </Container>
        </div>
      </div>
    );
  }
  return (
    <div className="band band-teal band-upper mt-14 lg:mt-20">
      <Container>
        <HelpNow />
        <p className="mt-14 border-t border-[rgb(6_23_38/0.25)] pt-6 font-sans text-[1rem]">
          Healthcare professional?{" "}
          <Link href="/for-professionals" className="tlink">
            Find postpartum OT resources
          </Link>
          .
        </p>
      </Container>
    </div>
  );
}

/** The signup card on a light page, framed with the static echo line. */
export function SignupPanel({
  id = "signup",
  title = "Get new episodes, free handouts and the community launch date",
  lead = "Just your email. No health questions, ever.",
  source,
  submitLabel = "Sign me up",
}: {
  id?: string;
  title?: string;
  lead?: string;
  source: string;
  submitLabel?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 py-14 lg:py-20">
      <Container>
        <div className="echo echo-static max-w-[52rem] rounded-frame-card [--echo-color:var(--echo)]">
          <div className="rounded-frame-card border border-line bg-surface p-6 [--ring-gap:var(--surface)] sm:p-10">
            <h2 id={`${id}-title`} className="t-h2-band max-w-[26ch]">
              {title}
            </h2>
            <p className="mt-3 text-muted">{lead}</p>
            <div className="mt-8">
              <SignupForm source={source} submitLabel={submitLabel} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Ruled episode list on a light page. */
export function EpisodeList({ episodes, headingLevel = 3 }: { episodes: Episode[]; headingLevel?: 3 | 4 }) {
  const H = headingLevel === 3 ? "h3" : "h4";
  if (episodes.length === 0) {
    return (
      <p className="max-w-[60ch] text-muted">
        Episodes are loading slowly right now. You can listen on Apple Podcasts or Spotify in the meantime.
      </p>
    );
  }
  return (
    <ol className="border-t border-line">
      {episodes.map((episode) => (
        <li key={episode.id} className="border-b border-line">
          <article className="grid gap-5 py-8 md:grid-cols-[6rem_1fr_auto] md:items-center md:gap-10">
            <p aria-hidden="true" className="font-serif text-[2.75rem] italic leading-none text-accent-display">
              {episode.number ?? "New"}
            </p>
            <div>
              <H className="t-h3">
                {episode.number ? <span className="sr-only">Episode {episode.number}: </span> : null}
                {episode.title}
              </H>
              <p className="mt-2 font-sans text-[0.875rem] tabular-nums text-muted">
                {formatEpisodeDate(episode.date)}
                {episode.minutes ? `, ${episode.minutes} minutes` : ""}
              </p>
              <p className="mt-3 line-clamp-3 max-w-[68ch] text-muted">{episode.summary}</p>
            </div>
            {episode.audio && <EpisodePlayer src={episode.audio} title={episode.title} size="lg" />}
          </article>
        </li>
      ))}
    </ol>
  );
}

const tones = ["navy", "teal", "surface"] as const;

/**
 * Typographic handout covers. Handouts with an href render an accessible PDF
 * download link; when they also have a web page, the page is the main button. For Families handouts (with an id) get a /resources anchor and
 * a "Pairs well with" list of links to their paired cards.
 */
export function HandoutCards({ items = handouts, headingLevel = 3 }: { items?: Handout[]; headingLevel?: 3 | 4 }) {
  const H = headingLevel === 3 ? "h3" : "h4";
  const hasPairs = items.some((h) => h.id && familyPairsFor(h.id).length > 0);
  return (
    <ul
      className={cn(
        "grid gap-3 sm:grid-cols-2",
        hasPairs ? "lg:grid-cols-3" : items.length === 5 ? "lg:grid-cols-3 xl:grid-cols-5" : "lg:grid-cols-4",
      )}
    >
      {items.map((handout, i) => {
        const tone = tones[i % tones.length];
        const sub = tone === "navy" ? "text-on-navy-muted" : tone === "teal" ? "text-on-teal" : "text-muted";
        // .btn is nowrap with a fixed 52px height; let the white-card button wrap and grow at 200% text.
        const buttonClass = cn(
          "mt-auto inline-flex min-h-11 w-fit max-w-full items-center gap-2 self-start rounded-full px-4 py-2 font-sans text-[0.9375rem] font-bold transition-colors @max-[200px]:flex-col @max-[200px]:gap-1 @max-[200px]:px-2 @max-[200px]:text-center",
          tone === "navy" && "bg-white text-[#0a3660] hover:bg-[#e6f0f0] [--ring-gap:var(--band-navy)]",
          tone === "teal" && "bg-[#061726] text-white hover:bg-[#0b2238] [--ring-gap:var(--band-teal)]",
          tone === "surface" &&
            "btn btn-primary h-auto min-h-[52px] max-w-full whitespace-normal py-2 text-center leading-tight [--ring-gap:var(--surface)] @max-[200px]:flex-col @max-[200px]:gap-1 @max-[200px]:px-2",
        );
        const linkClass = cn(
          "tlink inline-flex min-h-11 items-center py-1 text-[0.9375rem] leading-snug",
          tone === "navy" && "text-on-navy",
          tone === "teal" && "text-on-teal",
          tone === "surface" && "text-heading",
        );
        const pairs = handout.id ? familyPairsFor(handout.id) : [];
        return (
          <li
            key={handout.title}
            id={handout.id}
            className={cn(
              "@container relative flex min-h-[16rem] min-w-0 scroll-mt-28 flex-col rounded-frame-card p-6 @max-[200px]:p-3",
              // Focus ring and link underline colors that read on each card tone.
              tone === "navy" && "bg-navy text-on-navy [--focus:#ffffff] [--link-underline:#8fd0ce] dark:border dark:border-white/8",
              tone === "teal" && "bg-teal text-on-teal [--focus:#061726] [--link-underline:#061726]",
              tone === "surface" && "border border-line bg-surface text-heading",
            )}
          >
            <span className={cn("mt-8 font-sans text-[0.875rem]", sub)}>{handout.topic}</span>
            <H className={cn("t-h3 mt-auto pt-4", tone === "navy" && "text-on-navy", tone === "teal" && "text-on-teal")}>{handout.title}</H>
            <p className={cn("mb-5 mt-3 text-[0.98rem] leading-snug", sub)}>{handout.blurb}</p>
            {handout.page && handout.href ? (
              <>
                <Link href={handout.page} className={buttonClass}>
                  <BookOpen aria-hidden="true" strokeWidth={2} className="size-4 shrink-0" />
                  <span className="min-w-0">
                    Read the handout<span className="sr-only">: {handout.title}</span>
                  </span>
                </Link>
                <a href={handout.href} download className={cn(linkClass, "mt-3 gap-2 self-start")}>
                  <Download aria-hidden="true" strokeWidth={2} className="size-4 shrink-0" />
                  <span className="min-w-0">Download the {handout.title} handout (PDF)</span>
                </a>
              </>
            ) : handout.href ? (
              <a href={handout.href} download className={buttonClass}>
                <Download aria-hidden="true" strokeWidth={2} className="size-4 shrink-0" />
                <span className="min-w-0">
                  Download guide (PDF)<span className="sr-only">: {handout.title}</span>
                </span>
              </a>
            ) : (
              <span className={cn("mt-auto inline-block pt-5 font-sans text-[0.875rem]", sub)}>
                Coming soon
              </span>
            )}
            {pairs.length > 0 && (
              <div
                className={cn(
                  "mt-6 border-t pt-4",
                  tone === "navy" ? "border-white/20" : tone === "teal" ? "border-[rgb(6_23_38/0.25)]" : "border-line",
                )}
              >
                <p id={`${handout.id}-pairs`} className={cn("font-sans text-[0.875rem]", sub)}>
                  Pairs well with:
                </p>
                <ul aria-labelledby={`${handout.id}-pairs`} className="mt-1">
                  {pairs.map((pair) => (
                    <li key={pair.id}>
                      <a
                        href={familyHandoutAnchor(pair.id)}
                        className={linkClass}
                      >
                        {pair.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

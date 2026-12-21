"use client";

import { useId, useRef, useState } from "react";
import EpisodePlayer from "@/components/site/EpisodePlayer";
import { cn } from "@/lib/utils";

export type GuideEpisode = {
  id: string;
  anchor: string;
  title: string;
  number: number | null;
  date: string;
  minutes: number | null;
  excerpt: string;
  audio: string | null;
};

export type GuideTopic = {
  id: string;
  label: string;
  cue: string;
  moreNoun: readonly [string, string];
  episodes: GuideEpisode[];
};

/*
  Direction A listening guide for "Postpartum podcast episodes by topic".
  Desktop (lg and up): a left rail of topic buttons and a right pane for the
  selected topic. Below lg: a one-at-a-time accordion.
  Every topic panel and every episode link is rendered on the server. Until
  the small inline script below marks the guide as enhanced, and whenever
  JavaScript is off, all topics show expanded as plain headed lists.
  Rows: the newest episode is the featured "Start with this episode" pick.
  After it, desktop shows up to 4 rows and mobile up to 3, and the rest sit
  behind a "Show N more ..." button. Hidden rows stay in the HTML.
*/

const guideCss = [
  ".topic-guide .guide-desktop-only{display:none}",
  ".topic-guide .guide-mobile-only{display:block}",
  ".topic-guide .guide-fallback-heading{display:block}",
  ".topic-guide:not([data-enhanced]) .guide-desktop-only,.topic-guide:not([data-enhanced]) .guide-mobile-only,.topic-guide:not([data-enhanced]) .guide-more{display:none!important}",
  ".topic-guide:not([data-enhanced]) .guide-panel{display:block!important}",
  ".topic-guide[data-enhanced] .guide-fallback-heading{display:none}",
  "@media (min-width:64rem){",
  ".topic-guide .guide-desktop-only{display:block}",
  ".topic-guide .guide-mobile-only{display:none!important}",
  ".topic-guide[data-enhanced]{display:grid;grid-template-columns:minmax(0,21.25rem) minmax(0,1fr);column-gap:3.5rem;align-items:start}",
  ".topic-guide[data-enhanced] .guide-rail{grid-column:1;grid-row:1/span 12}",
  ".topic-guide[data-enhanced] .guide-topic{display:contents}",
  ".topic-guide[data-enhanced] .guide-panel{grid-column:2;grid-row:1/span 12}",
  ".topic-guide[data-enhanced] .guide-panel[data-selected='false']{display:none}",
  ".topic-guide[data-enhanced] .guide-row-desktop-extra[data-expanded='false']{display:none}",
  ".topic-guide[data-enhanced] .guide-more[data-extra-desktop='false']{display:none}",
  "}",
  "@media (max-width:63.999rem){",
  ".topic-guide[data-enhanced] .guide-rail{display:none}",
  ".topic-guide[data-enhanced] .guide-panel[data-open='false']{display:none}",
  ".topic-guide[data-enhanced] .guide-row-mobile-extra[data-expanded='false']{display:none}",
  ".topic-guide[data-enhanced] .guide-more[data-extra-mobile='false']{display:none}",
  "}",
].join("");

const enhanceScript =
  '(function(){var s=document.currentScript;var g=s&&s.parentElement;if(g)g.setAttribute("data-enhanced","");})();';

function countLabel(n: number) {
  return n + " " + (n === 1 ? "episode" : "episodes");
}

function metaParts(e: GuideEpisode) {
  const parts = [e.number ? "Episode " + e.number : "New episode", e.date];
  if (e.minutes) parts.push(e.minutes + " minutes");
  return parts.join(", ");
}

function shortMeta(e: GuideEpisode) {
  return [e.number ? "Episode " + e.number : "New episode", e.minutes ? e.minutes + " min" : null]
    .filter(Boolean)
    .join(", ");
}

function Chevron({ up }: { up: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mr-1.5 size-3.5 shrink-0 border-b-[1.75px] border-r-[1.75px] border-heading",
        up ? "translate-y-[3px] -rotate-[135deg]" : "-translate-y-[3px] rotate-45",
      )}
    />
  );
}

function TopicPanel({
  topic,
  selected,
  open,
  expanded,
  onToggleMore,
  panelId,
  headingId,
}: {
  topic: GuideTopic;
  selected: boolean;
  open: boolean;
  expanded: boolean;
  onToggleMore: () => void;
  panelId: string;
  headingId: string;
}) {
  const [featured, ...rest] = topic.episodes;
  const extraDesktop = rest.length > 4;
  const extraMobile = rest.length > 3;
  const hiddenDesktop = Math.max(0, rest.length - 4);
  const hiddenMobile = Math.max(0, rest.length - 3);
  const noun = (n: number) => topic.moreNoun[n === 1 ? 0 : 1];

  return (
    <div
      id={panelId}
      role="region"
      aria-labelledby={headingId}
      data-selected={selected ? "true" : "false"}
      data-open={open ? "true" : "false"}
      className="guide-panel pb-6 pt-1 lg:pb-0 lg:pt-0"
    >
      <div className="guide-desktop-only border-t-[1.5px] border-heading pt-4">
        <div className="flex items-baseline justify-between gap-6">
          <h3 id={headingId} className="t-h3 lg:text-[1.875rem]">
            {topic.label}
          </h3>
          <span className="shrink-0 font-sans text-[0.9375rem] tabular-nums text-muted">{countLabel(topic.episodes.length)}</span>
        </div>
      </div>
      <h3 className="guide-fallback-heading t-h3 mt-8 border-t-[1.5px] border-heading pt-4">{topic.label}</h3>
      <p className="mt-2.5 max-w-[60ch] italic text-ink lg:mt-3 lg:text-[1.125rem]">{topic.cue}</p>

      {featured && (
        <article className="rounded-frame-card mt-5 border border-line bg-surface p-5 sm:p-6 lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-6 lg:px-7">
          <p aria-hidden="true" className="hidden font-serif text-[3.25rem] italic leading-none text-accent-display lg:block">
            {featured.number ?? "New"}
          </p>
          <div className="min-w-0">
            <p className="font-sans text-[0.9375rem] font-bold text-heading">Start with this episode</p>
            <div className="mt-2 flex items-start gap-3.5 lg:block">
              <p aria-hidden="true" className="font-serif text-[2.375rem] italic leading-none text-accent-display lg:hidden">
                {featured.number ?? "New"}
              </p>
              <h4 className="font-serif text-[1.1875rem] leading-[1.3] text-heading lg:text-[1.4375rem]">
                <a href={"#" + featured.anchor} className="underline decoration-transparent underline-offset-4 hover:decoration-current">
                  {featured.number ? <span className="sr-only">Episode {featured.number}: </span> : null}
                  {featured.title}
                </a>
              </h4>
            </div>
            <p className="mt-2 font-sans text-[0.875rem] tabular-nums text-muted">{metaParts(featured)}</p>
            {featured.excerpt && (
              <p className="mt-2 line-clamp-2 max-w-[62ch] text-[1rem] leading-relaxed text-muted">{featured.excerpt}</p>
            )}
            <a href={"#" + featured.anchor} className="tlink mt-1 inline-flex min-h-11 items-center text-[0.9375rem] text-heading">
              Go to this episode in the full list
            </a>
          </div>
          {featured.audio && <EpisodePlayer src={featured.audio} title={featured.title} size="lg" className="mt-3 lg:mt-0" />}
        </article>
      )}

      {rest.length > 0 && (
        <>
          <p className="mt-7 font-sans text-[0.9375rem] font-bold text-muted">More in this topic, newest first</p>
          <ol className="mt-1.5 border-t border-line">
            {rest.map((e, i) => (
              <li
                key={e.id}
                data-expanded={expanded ? "true" : "false"}
                className={cn(
                  "grid grid-cols-[1.875rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-line py-3.5 lg:grid-cols-[2.75rem_minmax(0,1fr)_auto] lg:gap-5 lg:py-4",
                  i >= 3 && "guide-row-mobile-extra",
                  i >= 4 && "guide-row-desktop-extra",
                )}
              >
                <span aria-hidden="true" className="font-serif text-[1.25rem] italic tabular-nums text-muted lg:text-[1.375rem]">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h4 className="font-serif text-[1.0625rem] leading-[1.35] text-heading lg:text-[1.1875rem]">
                    <a
                      href={"#" + e.anchor}
                      className="inline-flex min-h-11 items-center underline decoration-transparent underline-offset-4 hover:decoration-current"
                    >
                      {e.number ? <span className="sr-only">Episode {e.number}: </span> : null}
                      {e.title}
                    </a>
                  </h4>
                  <p className="font-sans text-[0.875rem] tabular-nums text-muted">
                    <span className="lg:hidden">{shortMeta(e)}</span>
                    <span className="hidden lg:inline">{metaParts(e)}</span>
                  </p>
                </div>
                {e.audio && <EpisodePlayer src={e.audio} title={e.title} className="[&>p]:sr-only lg:[&>p]:not-sr-only" />}
              </li>
            ))}
          </ol>
          {(extraDesktop || extraMobile) && (
            <p
              className="guide-more mt-3"
              data-extra-desktop={extraDesktop ? "true" : "false"}
              data-extra-mobile={extraMobile ? "true" : "false"}
            >
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={onToggleMore}
                className="tlink inline-flex min-h-11 cursor-pointer items-center text-[0.9375rem] text-heading"
              >
                {expanded ? (
                  "Show fewer episodes"
                ) : (
                  <>
                    <span className="lg:hidden">
                      Show {hiddenMobile} more {noun(hiddenMobile)}
                    </span>
                    <span className="hidden lg:inline">
                      Show {hiddenDesktop} more {noun(hiddenDesktop)}
                    </span>
                  </>
                )}
              </button>
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default function TopicListeningGuide({ topics }: { topics: GuideTopic[] }) {
  const baseId = useId();
  const [selected, setSelected] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [announcement, setAnnouncement] = useState("");
  const railRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function selectTopic(i: number) {
    setSelected(i);
    const t = topics[i];
    setAnnouncement(t.label + ", " + countLabel(t.episodes.length));
  }

  function onRailKey(event: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    const last = topics.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowDown") next = i === last ? 0 : i + 1;
    else if (event.key === "ArrowUp") next = i === 0 ? last : i - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    railRefs.current[next]?.focus();
    selectTopic(next);
  }

  return (
    <div className="topic-guide border-t-[1.5px] border-heading lg:border-t-0">
      <style dangerouslySetInnerHTML={{ __html: guideCss }} />
      <script dangerouslySetInnerHTML={{ __html: enhanceScript }} />

      <nav aria-label="Podcast topics" className="guide-rail guide-desktop-only">
        <p className="border-b-[1.5px] border-heading pb-2.5 pl-[18px] font-sans text-[0.9375rem] font-bold text-muted">Topics</p>
        <ul>
          {topics.map((t, i) => {
            const isSelected = i === selected;
            return (
              <li key={t.id} className="border-b border-line">
                <button
                  ref={(el) => {
                    railRefs.current[i] = el;
                  }}
                  type="button"
                  aria-current={isSelected ? "true" : undefined}
                  aria-controls={baseId + "-panel-" + t.id}
                  onClick={() => selectTopic(i)}
                  onKeyDown={(e) => onRailKey(e, i)}
                  className={cn(
                    "flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 py-2 pl-[18px] pr-4 text-left",
                    isSelected && "bg-chip shadow-[inset_3px_0_0_var(--heading)]",
                  )}
                >
                  <span className={cn("font-serif text-[1.3125rem] leading-snug text-heading", isSelected && "font-bold")}>{t.label}</span>
                  <span className="font-sans text-[0.9375rem] tabular-nums text-muted">
                    {t.episodes.length}
                    <span className="sr-only"> {t.episodes.length === 1 ? "episode" : "episodes"}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 pl-[18px] font-sans text-[0.875rem] text-muted">Numbers show how many episodes each topic has.</p>
      </nav>

      {topics.map((t, i) => {
        const panelId = baseId + "-panel-" + t.id;
        const mobileBtnId = baseId + "-acc-" + t.id;
        const headingId = baseId + "-heading-" + t.id;
        const isOpen = openMobile === i;
        return (
          <div key={t.id} className="guide-topic border-b border-line lg:border-b-0">
            <h3 className="guide-mobile-only">
              <button
                type="button"
                id={mobileBtnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenMobile(isOpen ? null : i)}
                className={cn(
                  "flex min-h-[64px] w-full cursor-pointer items-center gap-3 px-1 py-2.5 text-left",
                  isOpen && "bg-chip pl-3.5 shadow-[inset_3px_0_0_var(--heading)]",
                )}
              >
                <span className={cn("flex-1 font-serif text-[1.3125rem] leading-snug text-heading", isOpen && "font-bold")}>{t.label}</span>
                <span className="shrink-0 font-sans text-[0.9375rem] tabular-nums text-muted">{countLabel(t.episodes.length)}</span>
                <Chevron up={isOpen} />
              </button>
            </h3>
            <TopicPanel
              topic={t}
              selected={i === selected}
              open={isOpen}
              expanded={!!expanded[t.id]}
              onToggleMore={() => setExpanded((prev) => ({ ...prev, [t.id]: !prev[t.id] }))}
              panelId={panelId}
              headingId={headingId}
            />
          </div>
        );
      })}

      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}

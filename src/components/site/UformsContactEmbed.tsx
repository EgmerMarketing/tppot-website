"use client";

import { useEffect, useRef } from "react";

/** Melissa's published uforms.app "Contact us" form. */
export const UFORMS_ORIGIN = "https://uforms.app";
export const UFORMS_SLUG = "8sukhky5";
export const UFORMS_FORM_URL = `${UFORMS_ORIGIN}/f/${UFORMS_SLUG}`;
/** Same URL uforms' own embed.js builds for inline embeds. */
const UFORMS_EMBED_URL = `${UFORMS_FORM_URL}?embed=1`;
const MIN_HEIGHT = 320;

/**
 * Embeds the uforms Contact us form in an iframe, mirroring what
 * https://uforms.app/embed.js does (iframe with ?embed=1, resize on the
 * "uforms:height" postMessage, scroll on "uforms:reveal"), but rendered by React
 * so it works on client side navigation, where embed.js never re-runs its scan.
 * The iframe always carries a descriptive title (WCAG 4.1.2 / 2.4.1).
 */
export default function UformsContactEmbed() {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    function onMessage(event: MessageEvent) {
      if (event.origin !== UFORMS_ORIGIN || !frame || event.source !== frame.contentWindow) return;
      const data: unknown = event.data;
      if (typeof data !== "object" || data === null) return;
      const { type, height, top } = data as { type?: unknown; height?: unknown; top?: unknown };

      if (type === "uforms:height" && typeof height === "number" && Number.isFinite(height)) {
        frame.style.height = `${Math.max(MIN_HEIGHT, Math.ceil(height) + 4)}px`;
      }

      if (type === "uforms:reveal" && typeof top === "number" && Number.isFinite(top)) {
        const y = frame.getBoundingClientRect().top + top;
        if (y < 0 || y > window.innerHeight - 80) {
          const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({ top: window.scrollY + y - 16, behavior: reduce ? "auto" : "smooth" });
        }
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <div className="min-w-0">
      <div className="min-w-0 overflow-hidden rounded-frame-card border border-[#d9e1e8] bg-white p-2 text-[#13202B] sm:p-4">
        <iframe
          ref={frameRef}
          src={UFORMS_EMBED_URL}
          title="Contact Melissa at The Postpartum OT"
          loading="lazy"
          allow="clipboard-write"
          data-uforms-frame={UFORMS_SLUG}
          className="block min-h-[320px] w-full max-w-full border-0 bg-white"
          style={{ colorScheme: "light" }}
        />
      </div>
      <noscript>
        <p className="mt-4 text-ink">
          The contact form needs JavaScript. You can{" "}
          <a href={UFORMS_FORM_URL} className="tlink text-heading">
            open the contact form on uforms.app
          </a>{" "}
          or email{" "}
          <a href="mailto:hello@thepostpartumot.com" className="tlink text-heading">
            hello@thepostpartumot.com
          </a>
          .
        </p>
      </noscript>
      <p className="mt-4 text-[0.95rem] text-muted">
        Having trouble with the form?{" "}
        <a href={UFORMS_FORM_URL} target="_blank" rel="noopener noreferrer" className="tlink text-heading">
          Open the contact form in a new tab
          <span className="sr-only"> (opens uforms.app)</span>
        </a>{" "}
        or email{" "}
        <a href="mailto:hello@thepostpartumot.com" className="tlink text-heading">
          hello@thepostpartumot.com
        </a>
        .
      </p>
    </div>
  );
}

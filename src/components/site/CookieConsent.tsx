"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/site/Link";
import {
  globalPrivacyControl,
  needsAnswer,
  onConsentChange,
  readChoice,
  saveChoices,
  type Choice,
} from "@/lib/consent";

const PURPOSES = ["analytics"] as const;

/** Footer "Cookie settings" button that reopens this panel. */
export const COOKIE_SETTINGS_BUTTON_ID = "cookie-settings-button";

/** Lets long labels wrap instead of pushing past the viewport at large text sizes. */
const WRAP = "max-w-full min-w-0 whitespace-normal break-words text-center";
const SECONDARY_BTN =
  "inline-flex min-h-11 items-center justify-center rounded-frame border border-heading bg-surface px-5 font-sans text-[0.9375rem] font-bold text-heading transition-colors hover:bg-chip";

function footerSettingsButton(): HTMLElement | null {
  return document.getElementById(COOKIE_SETTINGS_BUTTON_ID);
}

function focusMain() {
  const main = document.getElementById("main");
  if (!main) return;
  if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
  main.focus({ preventScroll: true });
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [settingsOnly, setSettingsOnly] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  /** Element that opened Cookie settings from outside the banner (footer button). */
  const triggerRef = useRef<HTMLElement | null>(null);
  /** Where focus should go once the panel has closed. */
  const restoreRef = useRef<"trigger" | "main" | null>(null);

  useEffect(() => {
    let alive = true;
    const refresh = () => {
      if (!alive) return;
      setGpc(globalPrivacyControl());
      setVisible(needsAnswer([...PURPOSES]));
    };
    refresh();
    const off = onConsentChange(refresh);
    const open = () => {
      const active = document.activeElement;
      triggerRef.current =
        active instanceof HTMLElement && active !== document.body && !panelRef.current?.contains(active)
          ? active
          : footerSettingsButton();
      setGpc(globalPrivacyControl());
      setAnalytics(readChoice("analytics") === "granted");
      setSettingsOnly(!needsAnswer([...PURPOSES]));
      setSettingsOpen(true);
      setVisible(true);
    };
    window.addEventListener("open-cookie-settings", open);
    return () => {
      alive = false;
      off();
      window.removeEventListener("open-cookie-settings", open);
    };
  }, []);

  useEffect(() => {
    if (visible) {
      panelRef.current?.focus();
      return;
    }
    const restore = restoreRef.current;
    if (!restore) return;
    restoreRef.current = null;
    const frame = requestAnimationFrame(() => {
      if (restore === "trigger") {
        const trigger = triggerRef.current;
        const target = trigger && trigger.isConnected ? trigger : footerSettingsButton();
        if (target) target.focus();
        else focusMain();
      } else {
        focusMain();
      }
      triggerRef.current = null;
    });
    return () => cancelAnimationFrame(frame);
  }, [visible, settingsOpen]);

  // Keep keyboard focus from being hidden behind the fixed panel (WCAG 2.4.11).
  useEffect(() => {
    const panel = panelRef.current;
    if (!visible || !panel) return;
    const root = document.documentElement;
    const body = document.body;
    const apply = () => {
      const height = Math.ceil(panel.getBoundingClientRect().height);
      root.style.scrollPaddingBottom = `${height + 16}px`;
      body.style.paddingBottom = `${height}px`;
    };
    apply();
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(apply) : null;
    observer?.observe(panel);
    window.addEventListener("resize", apply);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", apply);
      root.style.scrollPaddingBottom = "";
      body.style.paddingBottom = "";
    };
  }, [visible, settingsOpen]);

  // Escape closes the Cookie settings view: back to the banner on a first visit,
  // or closed with focus returned to the footer trigger when reopened later.
  useEffect(() => {
    if (!visible || !settingsOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (settingsOnly) {
        restoreRef.current = "trigger";
        setVisible(false);
        setSettingsOpen(false);
        setSettingsOnly(false);
      } else {
        setSettingsOpen(false);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [visible, settingsOpen, settingsOnly]);

  if (!visible) return null;

  const save = (choice: Choice) => {
    saveChoices({ analytics: choice });
    restoreRef.current = triggerRef.current ? "trigger" : "main";
    setVisible(false);
    setSettingsOnly(false);
    setSettingsOpen(false);
  };

  const closeSettings = () => {
    restoreRef.current = "trigger";
    setVisible(false);
    setSettingsOpen(false);
    setSettingsOnly(false);
  };

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[70] max-h-[100dvh] overflow-y-auto overscroll-contain border-t-2 border-heading bg-surface text-ink shadow-2xl [--ring-gap:var(--surface)]"
    >
      <div className="mx-auto max-w-[84rem] px-4 py-5 sm:px-6 lg:px-10">
        {settingsOpen ? (
          <div className="max-w-2xl">
            <h2 className="font-sans text-[1.25rem] font-bold break-words text-heading">Cookie settings</h2>
            {gpc && (
              <p className="mt-2 font-sans text-[0.9375rem] leading-relaxed text-muted">
                Your browser&apos;s privacy signal (Global Privacy Control) is turned on, so optional analytics stay off.
              </p>
            )}
            <div className="mt-4 divide-y divide-line border-y border-line">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4">
                <div className="min-w-0 max-w-full break-words">
                  <p className="font-sans text-[0.9375rem] font-bold text-heading">Necessary</p>
                  <p className="mt-1 font-sans text-[0.875rem] text-muted">
                    Required for the site to work, including saving your theme and cookie choice.
                  </p>
                </div>
                <span className="max-w-full min-w-0 break-words font-sans text-[0.875rem] font-bold text-muted">Always on</span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4">
                <div className="min-w-0 max-w-full break-words">
                  <p id="analytics-toggle-label" className="font-sans text-[0.9375rem] font-bold text-heading">
                    Analytics
                  </p>
                  <p id="analytics-toggle-desc" className="mt-1 font-sans text-[0.875rem] text-muted">
                    Uses Google Analytics to help us see which articles and handouts are most helpful.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={gpc ? false : analytics}
                  aria-labelledby="analytics-toggle-label"
                  aria-describedby="analytics-toggle-desc"
                  disabled={gpc}
                  onClick={() => setAnalytics((prev) => !prev)}
                  className={`inline-flex min-h-11 min-w-[4.5rem] items-center justify-center rounded-full border-2 border-heading px-3 font-sans text-[0.875rem] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${WRAP}`}
                  style={
                    !gpc && analytics
                      ? { backgroundColor: "var(--btn-bg)", color: "var(--btn-fg)", borderColor: "var(--btn-bg)" }
                      : { backgroundColor: "var(--surface)", color: "var(--heading)" }
                  }
                >
                  {!gpc && analytics ? "On" : "Off"}
                </button>
              </div>
            </div>
            <p className="mt-3 font-sans text-[0.875rem] text-muted">
              Read our{" "}
              <Link href="/privacy-policy" className="tlink inline-flex min-h-11 items-center text-heading">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                className={`btn btn-primary !h-auto min-h-11 py-2 ${WRAP}`}
                onClick={() => save(analytics ? "granted" : "denied")}
              >
                Save my choices
              </button>
              {settingsOnly ? (
                <button type="button" className={`${SECONDARY_BTN} ${WRAP}`} onClick={closeSettings}>
                  Close
                </button>
              ) : (
                <button type="button" className={`${SECONDARY_BTN} ${WRAP}`} onClick={() => setSettingsOpen(false)}>
                  Back
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl min-w-0 break-words font-sans text-[0.9375rem] leading-relaxed text-muted">
              We use optional Google Analytics cookies to see which articles and handouts help families most. Analytics stay off unless you accept, and you can change your choice anytime. Read our{" "}
              <Link href="/privacy-policy" className="tlink text-heading">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="flex max-w-full flex-wrap items-center gap-3">
              <button
                type="button"
                className={`btn btn-primary !h-auto min-h-11 py-2 ${WRAP}`}
                onClick={() => save("granted")}
              >
                Accept analytics
              </button>
              <button type="button" className={`${SECONDARY_BTN} ${WRAP}`} onClick={() => save("denied")}>
                Reject analytics
              </button>
              <button
                type="button"
                className={`inline-flex min-h-11 items-center justify-center px-3 font-sans text-[0.9375rem] font-bold text-heading underline decoration-1 underline-offset-4 transition-colors hover:text-muted ${WRAP}`}
                onClick={() => {
                  setAnalytics(readChoice("analytics") === "granted");
                  setSettingsOnly(false);
                  setSettingsOpen(true);
                }}
              >
                Cookie settings
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

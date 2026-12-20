"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  globalPrivacyControl,
  needsAnswer,
  onConsentChange,
  readChoice,
  saveChoices,
  type Choice,
} from "@/lib/consent";

const PURPOSES = ["analytics"] as const;

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [settingsOnly, setSettingsOnly] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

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
    if (visible) panelRef.current?.focus();
  }, [visible, settingsOpen]);

  if (!visible) return null;

  const save = (choice: Choice) => {
    saveChoices({ analytics: choice });
    setVisible(false);
    setSettingsOnly(false);
    setSettingsOpen(false);
  };

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[70] border-t-2 border-heading bg-surface text-ink shadow-2xl [--ring-gap:var(--surface)]"
    >
      <div className="mx-auto max-w-[84rem] px-4 py-5 sm:px-6 lg:px-10">
        {settingsOpen ? (
          <div className="max-w-2xl">
            <h2 className="font-sans text-[1.25rem] font-bold text-heading">Cookie settings</h2>
            {gpc && (
              <p className="mt-2 font-sans text-[0.9375rem] leading-relaxed text-muted">
                Your browser&apos;s privacy signal (Global Privacy Control) is turned on, so optional analytics stay off.
              </p>
            )}
            <div className="mt-4 divide-y divide-line border-y border-line">
              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="font-sans text-[0.9375rem] font-bold text-heading">Necessary</p>
                  <p className="mt-1 font-sans text-[0.875rem] text-muted">
                    Required for the site to work, including saving your theme and cookie choice.
                  </p>
                </div>
                <span className="shrink-0 font-sans text-[0.875rem] font-bold text-muted">Always on</span>
              </div>
              <div className="flex items-center justify-between gap-4 py-4">
                <div>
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
                  className="inline-flex min-h-11 min-w-[4.5rem] shrink-0 items-center justify-center rounded-full border-2 border-heading px-3 font-sans text-[0.875rem] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60"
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
              <Link href="/privacy" className="tlink inline-flex min-h-11 items-center text-heading">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                className="btn btn-primary min-h-11"
                onClick={() => save(analytics ? "granted" : "denied")}
              >
                Save my choices
              </button>
              {settingsOnly ? (
                <button
                  type="button"
                  className="inline-flex min-h-11 items-center justify-center rounded-frame border border-heading bg-surface px-5 font-sans text-[0.9375rem] font-bold text-heading transition-colors hover:bg-chip"
                  onClick={() => {
                    setVisible(false);
                    setSettingsOpen(false);
                    setSettingsOnly(false);
                  }}
                >
                  Close
                </button>
              ) : (
                <button
                  type="button"
                  className="inline-flex min-h-11 items-center justify-center rounded-frame border border-heading bg-surface px-5 font-sans text-[0.9375rem] font-bold text-heading transition-colors hover:bg-chip"
                  onClick={() => setSettingsOpen(false)}
                >
                  Back
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-2xl font-sans text-[0.9375rem] leading-relaxed text-muted">
              We use optional Google Analytics cookies to see which articles and handouts help families most. Analytics stay off unless you accept, and you can change your choice anytime. Read our{" "}
              <Link href="/privacy" className="tlink text-heading">
                Privacy Policy
              </Link>
              .
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                className="btn btn-primary min-h-11"
                onClick={() => save("granted")}
              >
                Accept analytics
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 items-center justify-center rounded-frame border border-heading bg-surface px-5 font-sans text-[0.9375rem] font-bold text-heading transition-colors hover:bg-chip"
                onClick={() => save("denied")}
              >
                Reject analytics
              </button>
              <button
                type="button"
                className="inline-flex min-h-11 items-center justify-center px-3 font-sans text-[0.9375rem] font-bold text-heading underline decoration-1 underline-offset-4 transition-colors hover:text-muted"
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

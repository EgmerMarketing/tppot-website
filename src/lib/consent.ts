export type Purpose = "analytics" | "advertising";
export type Choice = "granted" | "denied";

const PURPOSES = {
  analytics: ["analytics_storage"],
  advertising: ["ad_storage", "ad_user_data", "ad_personalization"],
} satisfies Record<Purpose, string[]>;

const MAX_AGE_DAYS: Record<Choice, number> = { denied: 183, granted: 365 };
const DAY_MS = 86_400_000;
const CHANGE_EVENT = "consent-change";
const unsaved: Partial<Record<Purpose, Choice>> = {};

function isPurpose(purpose: string): purpose is Purpose {
  return Object.prototype.hasOwnProperty.call(PURPOSES, purpose);
}

function keyOf(purpose: Purpose): string {
  return `cookie_consent_${purpose}`;
}

function gtag(...args: unknown[]) {
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.(...args);
}

function storedAnswer(purpose: Purpose): { choice: Choice; stale: boolean } | null {
  const pending = unsaved[purpose];
  if (pending) return { choice: pending, stale: false };
  try {
    const saved = JSON.parse(localStorage.getItem(keyOf(purpose)) ?? "null");
    const choice = saved?.choice;
    if ((choice !== "granted" && choice !== "denied") || typeof saved.at !== "number") return null;
    return { choice, stale: Date.now() - saved.at >= MAX_AGE_DAYS[choice as Choice] * DAY_MS };
  } catch {
    return null;
  }
}

function storedChoice(purpose: Purpose): Choice | null {
  const answer = storedAnswer(purpose);
  return answer && !(answer.stale && answer.choice === "granted") ? answer.choice : null;
}

export function globalPrivacyControl(): boolean {
  return (
    typeof navigator !== "undefined" &&
    (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true
  );
}

export function readChoice(purpose: Purpose): Choice | null {
  return globalPrivacyControl() ? "denied" : storedChoice(purpose);
}

/** Strict opt-in for every visitor: only an unexpired saved "granted" choice allows tracking. */
export function canTrack(purpose: Purpose): boolean {
  if (purpose === "advertising") return false;
  return readChoice(purpose) === "granted";
}

export function applySignals(purpose: Purpose, choice: Choice) {
  if (!isPurpose(purpose)) return;
  if (globalPrivacyControl()) choice = "denied";
  if (purpose === "advertising") choice = "denied";
  gtag(
    "consent",
    "update",
    Object.fromEntries(PURPOSES[purpose].map((signal) => [signal, choice])),
  );
}

function restoreChoices(purposes: Purpose[]) {
  for (const purpose of purposes) {
    const choice = readChoice(purpose);
    applySignals(purpose, choice ?? "denied");
  }
}

export function saveChoices(choices: Partial<Record<Purpose, Choice>>) {
  for (const [purpose, choice] of Object.entries(choices) as [Purpose, Choice][]) {
    if (!isPurpose(purpose)) continue;
    try {
      localStorage.setItem(keyOf(purpose), JSON.stringify({ choice, at: Date.now() }));
      delete unsaved[purpose];
    } catch {
      unsaved[purpose] = choice;
    }
    applySignals(purpose, readChoice(purpose) ?? choice);
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Strict opt-in everywhere: every fresh visit without a valid saved choice is asked. */
export function needsAnswer(purposes: Purpose[]): boolean {
  return (
    !globalPrivacyControl() && purposes.some((purpose) => storedAnswer(purpose)?.stale ?? true)
  );
}

export function onConsentChange(listener: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    const changed = (Object.keys(PURPOSES) as Purpose[]).filter(
      (purpose) => event.key === null || keyOf(purpose) === event.key,
    );
    if (changed.length === 0) return;
    for (const purpose of changed) delete unsaved[purpose];
    restoreChoices(changed);
    listener();
  };
  window.addEventListener(CHANGE_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}

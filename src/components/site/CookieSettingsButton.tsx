"use client";

import { COOKIE_SETTINGS_BUTTON_ID } from "@/components/site/CookieConsent";

export default function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      id={COOKIE_SETTINGS_BUTTON_ID}
      onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
      className={`${className ?? ""} !min-h-[44px]`.trim()}
    >
      Cookie settings
    </button>
  );
}

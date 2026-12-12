"use client";

import { setConsent } from "@/lib/consent";

/** Footer control that reopens the cookie notice so the choice can be changed. */
export function CookieSettings() {
  return (
    <button type="button" onClick={() => setConsent(null)} className="flex min-h-11 items-center transition-colors hover:text-accent-light">
      Cookie settings
    </button>
  );
}

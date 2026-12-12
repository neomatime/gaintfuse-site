"use client";

import { useSyncExternalStore } from "react";

/**
 * The visitor's choice about third-party content (the Google map). It is kept on this device only,
 * in localStorage, and is never sent anywhere. The website itself sets no analytics or advertising
 * cookies. "unknown" is also what the server renders, so nothing shows until the browser has read it.
 */
export type Consent = "unknown" | "none" | "accepted" | "declined";

const KEY = "gf-consent";
const EVENT = "gf-consent-change";

function read(): Consent {
  try {
    const value = window.localStorage.getItem(KEY);
    return value === "accepted" || value === "declined" ? value : "none";
  } catch {
    return "none";
  }
}

const subscribe = (notify: () => void) => {
  window.addEventListener(EVENT, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(EVENT, notify);
    window.removeEventListener("storage", notify);
  };
};

export const useConsent = (): Consent => useSyncExternalStore(subscribe, read, () => "unknown");

export function setConsent(value: "accepted" | "declined" | null) {
  try {
    if (value === null) window.localStorage.removeItem(KEY);
    else window.localStorage.setItem(KEY, value);
  } catch {
    /* Storage can be blocked; the choice then lasts only until the page changes. */
  }
  window.dispatchEvent(new Event(EVENT));
}

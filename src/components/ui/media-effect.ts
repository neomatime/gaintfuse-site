import type { CSSProperties } from "react";

const effects = ["wipe-right", "rise", "iris", "wipe-left", "zoom", "drop"] as const;

/**
 * Picks the scroll effect for a picture frame (styles in globals.css). The choice looks random but
 * is stable between server and browser: neighbours in a row always differ, and each starts a
 * little after the one before it.
 */
export function mediaEffect(seed: string, index = 0): { "data-media": (typeof effects)[number]; style: CSSProperties } {
  const start = [...seed].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
  return { "data-media": effects[(start + index) % effects.length], style: { "--media-shift": `${(index % 4) * 4}%` } as CSSProperties };
}

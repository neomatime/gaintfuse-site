"use client";

import { MapPin } from "lucide-react";
import { setConsent, useConsent } from "@/lib/consent";

/** Google's map, loaded only after the visitor has accepted third-party content. */
export function MapEmbed({ title, src, directions }: { title: string; src: string; directions: string }) {
  const consent = useConsent();
  if (consent === "accepted") {
    return (
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        className="map-frame h-full min-h-96 w-full border-0 bg-divider"
      />
    );
  }
  return (
    <div className="map-frame grid min-h-96 place-items-center bg-divider p-8 text-center">
      <div className="max-w-sm">
        <MapPin aria-hidden="true" className="mx-auto size-7 text-accent" strokeWidth={1.5} />
        <p className="mt-4 text-sm text-ink">The map is provided by Google, which may set cookies. It loads only with your permission.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={() => setConsent("accepted")} className="min-h-11 bg-teal-950 px-5 text-xs font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-accent">
            Load the map
          </button>
          <a href={directions} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center border border-teal-950 px-5 text-xs font-semibold tracking-[0.1em] text-teal-950 uppercase transition-colors hover:bg-teal-950 hover:text-white">
            Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}

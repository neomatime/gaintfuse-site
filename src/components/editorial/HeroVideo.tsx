"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Silent looping film over the still poster. The poster is the first thing painted, so loading
 * stays fast; the film fades in once it is actually playing. It is skipped for visitors who
 * prefer reduced motion, who have asked to save data, and on small screens.
 */
export function HeroVideo({ src }: { src: string }) {
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wide = window.matchMedia("(min-width: 48rem)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const decide = () => setEnabled(!reduced.matches && wide.matches && !saveData);
    decide();
    reduced.addEventListener("change", decide);
    wide.addEventListener("change", decide);
    return () => {
      reduced.removeEventListener("change", decide);
      wide.removeEventListener("change", decide);
    };
  }, []);

  if (!enabled) return null;
  return (
    <video
      ref={video}
      className="absolute inset-0 size-full object-cover transition-opacity duration-[2000ms] ease-out"
      style={{ opacity: playing ? 1 : 0, objectPosition: "50% 60%" }}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
    />
  );
}

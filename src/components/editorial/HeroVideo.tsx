"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Silent looping film over the still poster. The poster is the first thing painted, so loading
 * stays fast and it is the film's first frame; the film takes over as soon as it is playing, from
 * the start, including when the visitor comes back to the page. It is skipped for visitors who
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

  useEffect(() => {
    if (!enabled) return;
    const restart = () => {
      const film = video.current;
      if (!film) return;
      film.currentTime = 0;
      film.play().catch(() => {});
    };
    restart();
    window.addEventListener("pageshow", restart);
    return () => window.removeEventListener("pageshow", restart);
  }, [enabled]);

  if (!enabled) return null;
  return (
    <video
      ref={video}
      className="absolute inset-0 size-full object-cover transition-opacity duration-300 ease-out"
      style={{ opacity: playing ? 1 : 0, objectPosition: "50% 0%" }}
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

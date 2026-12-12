"use client";

import { ArrowDown, ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

/** One button that scrolls to the bottom while you are near the top, and back to the top once you have scrolled down. */
export function ScrollButton() {
  const [state, setState] = useState<"hidden" | "down" | "up">("hidden");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max < window.innerHeight * 0.5) return setState("hidden");
      setState(window.scrollY > Math.min(300, max / 2) ? "up" : "down");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  if (state === "hidden") return null;
  const up = state === "up";
  const go = () => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: up ? 0 : document.documentElement.scrollHeight, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <button
      type="button"
      onClick={go}
      aria-label={up ? "Scroll to the top of the page" : "Scroll to the bottom of the page"}
      className="scroll-button fixed right-4 bottom-24 z-40 grid size-11 place-items-center border border-white/25 bg-teal-950/90 text-white shadow-lg backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-light hover:bg-accent-light hover:text-teal-950 sm:right-6 sm:bottom-28"
    >
      {up ? <ArrowUp aria-hidden="true" className="size-5" /> : <ArrowDown aria-hidden="true" className="size-5" />}
    </button>
  );
}

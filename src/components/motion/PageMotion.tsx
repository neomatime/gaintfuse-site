"use client";

import { usePathname } from "next/navigation";
import { useEffect, ViewTransition, type ReactNode } from "react";

/** Route change: the old page lifts away, the new one rises in (SIGNAL's page motion). */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition key={pathname} enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

const STAGGER_MS = 90;

function countUp(element: HTMLElement) {
  const final = element.textContent ?? "";
  const match = /^(\d+(?:\.(\d+))?)(.*)$/.exec(final);
  if (!match) return;
  const [, number, decimals = "", suffix] = match;
  const started = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - started) / 1600);
    // Zero-padded values such as "01" keep their width while counting.
    const value = (Number(number) * (1 - (1 - t) ** 4)).toFixed(decimals.length).padStart(number.length, number.startsWith("0") ? "0" : "");
    element.textContent = t < 1 ? value + suffix : final;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/**
 * Reveals [data-reveal] elements and the children of [data-stagger] as they scroll into view,
 * once. Content is only hidden by this script, so it is always visible without JavaScript,
 * with reduced motion, and above the fold.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  // Sections that pin under the header need its real height, which changes with the screen.
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    if (!header) return;
    const set = () => document.documentElement.style.setProperty("--header-h", `${header.offsetHeight}px`);
    set();
    const observer = new ResizeObserver(set);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = new Map<HTMLElement, number>();
    // Pages marked data-steady (Insights) keep everything still: no reveals, no counting.
    const live = (el: Element) => !el.closest("[data-steady]");
    // Sections that slide over the home hero arrive complete rather than fading in as they rise.
    const reveals = (el: Element) => live(el) && !el.closest(".home-cover");
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => reveals(el) && targets.set(el, 0));
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((parent) => {
      if (!reveals(parent)) return;
      Array.from(parent.children).forEach((child, i) => targets.set(child as HTMLElement, Math.min(i, 6) * STAGGER_MS));
    });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          el.style.transitionDelay = `${targets.get(el) ?? 0}ms`;
          el.dataset.motion = "in";
          // Hand transitions back to the element's own hover styles once revealed.
          setTimeout(() => {
            delete el.dataset.motion;
            el.style.transitionDelay = "";
          }, 1800);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    // Every figure counts up the first time it is actually seen, including above the fold.
    const counters = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          counters.unobserve(entry.target);
          countUp(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-count]").forEach((el) => live(el) && counters.observe(el));

    // Card pictures are uncovered once their top has been scrolled into the upper two thirds of the window.
    const covers = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          covers.unobserve(entry.target);
          (entry.target as HTMLElement).dataset.open = "";
        }
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    document.querySelectorAll("[data-cover], [data-draw]").forEach((el) => covers.observe(el));

    targets.forEach((_, el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.dataset.motion = "out";
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      counters.disconnect();
      covers.disconnect();
      targets.forEach((_, el) => delete el.dataset.motion);
    };
  }, [pathname]);

  return null;
}

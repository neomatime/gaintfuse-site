"use client";

import { Pause, Play } from "lucide-react";
import { useState } from "react";
import Link from "@/components/ui/SiteLink";

type Item = { label?: string; text: string; href: string; mobileOnly?: boolean };

function Items({ items, hidden = false }: { items: Item[]; hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.href + item.text} className={`flex items-center${item.mobileOnly ? " md:hidden" : ""}`}>
          <Link href={item.href} tabIndex={hidden ? -1 : undefined} className="flex min-h-10 items-center gap-2 whitespace-nowrap transition-colors hover:text-accent-light">
            {item.label && <span className="font-semibold tracking-[0.08em] text-white/60 uppercase">{item.label}</span>}
            <span>{item.text}</span>
          </Link>
          <span aria-hidden="true" className="mx-8 size-1 rotate-45 bg-white/40" />
        </li>
      ))}
    </ul>
  );
}

/**
 * Slow scrolling highlights beside the positioning line. It pauses on hover or focus, has its own
 * pause button (WCAG 2.2.2), and is replaced by the static line for reduced motion. The second copy
 * only continues the loop: it is hidden from assistive technology and skipped by the keyboard.
 */
export function AnnouncementTicker({ items }: { items: Item[] }) {
  const [paused, setPaused] = useState(false);
  if (items.length === 0) return null;
  return (
    <div className="ticker flex min-w-0 flex-1 items-center gap-3" role="region" aria-label="Firm highlights" data-paused={paused}>
      <div className="ticker-viewport min-w-0 flex-1 overflow-hidden">
        <div className="ticker-track">
          <Items items={items} />
          <Items items={items} hidden />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? "Resume scrolling highlights" : "Pause scrolling highlights"}
        className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-white/70 transition-colors hover:text-white"
      >
        {paused ? <Play aria-hidden="true" className="size-3.5" /> : <Pause aria-hidden="true" className="size-3.5" />}
      </button>
    </div>
  );
}

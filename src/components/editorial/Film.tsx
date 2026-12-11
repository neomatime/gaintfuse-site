"use client";

import { Play, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { art } from "@/components/ui/art";
import type { ArtKey } from "@/content/types";

/**
 * A screening room for one film. The page shows a letterboxed still with a viewfinder frame; the
 * bars part on hover and the film opens full screen from the play ring. Nothing is requested from
 * YouTube until the visitor presses play, and the privacy-enhanced domain is used, so the page
 * itself stays free of third-party requests.
 */
export function Film({ videoId, eyebrow, heading, art: key, note }: { videoId: string; eyebrow?: string; heading: string; art: ArtKey; note?: string }) {
  const [playing, setPlaying] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const image = art[key];

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (playing && !node.open) node.showModal();
  }, [playing]);

  const close = () => {
    dialog.current?.close();
    setPlaying(false);
    opener.current?.focus();
  };

  return (
    <div className="site-container section-pad">
      <div className="mb-8 max-w-[40rem]">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 className="heading">{heading}</h2>
      </div>

      <button
        ref={opener}
        type="button"
        className="film-stage group on-dark relative block w-full cursor-pointer overflow-clip bg-teal-950 text-left text-white"
        aria-haspopup="dialog"
        onClick={() => setPlaying(true)}
      >
        <Image src={image.src} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="film-still object-cover" style={{ objectPosition: image.position }} />
        <span aria-hidden="true" className="absolute inset-0 bg-teal-950/55 transition-colors duration-700 group-hover:bg-teal-950/30" />
        <span aria-hidden="true" className="film-bar film-bar-top" />
        <span aria-hidden="true" className="film-bar film-bar-bottom" />
        <span aria-hidden="true" className="film-corner film-corner-tl left-5 top-5 border-t border-l" />
        <span aria-hidden="true" className="film-corner film-corner-tr right-5 top-5 border-t border-r" />
        <span aria-hidden="true" className="film-corner film-corner-bl bottom-5 left-5 border-b border-l" />
        <span aria-hidden="true" className="film-corner film-corner-br right-5 bottom-5 border-r border-b" />

        <span className="absolute inset-0 grid place-items-center">
          <span className="film-play grid size-24 place-items-center rounded-full border border-white/70 bg-teal-950/40 backdrop-blur-sm">
            <Play aria-hidden="true" className="ml-1 size-8 fill-current" strokeWidth={1.5} />
          </span>
        </span>

        <span className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-6 sm:inset-x-10 sm:bottom-9">
          <span className="eyebrow text-accent-light">Watch the film</span>
          <span className="hidden text-xs tracking-[0.2em] text-white/70 uppercase sm:block">Opens in a full-screen player</span>
        </span>
      </button>
      {note && <p className="mt-4 max-w-[44rem] text-sm text-muted">{note}</p>}

      <dialog
        ref={dialog}
        aria-label={`${heading} (film)`}
        className="film-dialog on-dark m-0 h-dvh max-h-dvh w-dvw max-w-none bg-black p-0 text-white"
        onClose={() => setPlaying(false)}
        onClick={(event) => event.target === dialog.current && close()}
      >
        <button type="button" className="absolute top-5 right-5 z-10 grid size-12 cursor-pointer place-items-center rounded-full border border-white/40 bg-black/50 transition-colors hover:border-ember hover:text-ember" aria-label="Close film" onClick={close}>
          <X aria-hidden="true" className="size-6" strokeWidth={1.5} />
        </button>
        <div className="grid h-full place-items-center px-4 py-16 sm:px-12">
          {playing && (
            <iframe
              className="aspect-video max-h-full w-full max-w-[min(100%,calc((100dvh-8rem)*16/9))]"
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={`${heading} (YouTube)`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </div>
      </dialog>
    </div>
  );
}

"use client";

import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { art } from "@/components/ui/art";
import { accessChoices, type MenuSection } from "@/content/navigation";

type Props = { logo: ReactNode; sections: MenuSection[]; contact: boolean; accessUrl: string | null; search: boolean };

const within = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

const onScroll = (changed: () => void) => {
  window.addEventListener("scroll", changed, { passive: true });
  return () => window.removeEventListener("scroll", changed);
};

/**
 * Sign-in is never part of this website. The investor choices appear only when a client-confirmed provider
 * address is configured, and each one leaves the site for it (noting the investor type).
 */
function AccessLink({ url, type, className, onClick, children }: { url: string; type: string; className: string; onClick?: () => void; children: ReactNode }) {
  const target = new URL(url);
  target.searchParams.set("type", type);
  return <a href={target.href} rel="noopener noreferrer" className={className} onClick={onClick}>{children}</a>;
}

export function Header({ logo, sections, contact, accessUrl, search }: Props) {
  const access = accessUrl !== null;
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const openedAt = useRef(0);
  // On the home page the bar is see-through over the film until you scroll or open a menu.
  const scrolled = useSyncExternalStore(onScroll, () => window.scrollY > 8, () => false);
  const home = pathname === "/";

  const show = useCallback((id: string | null) => {
    window.clearTimeout(timer.current);
    openedAt.current = performance.now();
    setOpen(id);
  }, []);

  const hover = (event: React.PointerEvent, id: string | null, delay: number) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(id), delay);
  };

  // Close menus when the route changes (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
  }
  useEffect(() => {
    drawer.current?.close();
    window.clearTimeout(timer.current);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      show(null);
      header.current?.querySelector<HTMLButtonElement>(`[data-trigger="${open}"]`)?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) show(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, show]);

  // Hover may have just opened the panel; a click straight after must not close it again.
  const toggle = (id: string, at: number, byKeyboard = false) => {
    const closing = open === id && at - openedAt.current > 350;
    show(closing ? null : id);
    // A keyboard user who opens a menu lands on its first link, not on the rest of the bar.
    if (byKeyboard && !closing) {
      window.setTimeout(() => header.current?.querySelector<HTMLElement>(`#menu-${id} a`)?.focus(), 60);
    }
  };

  const navLink = "relative flex h-full items-center text-[0.75rem] font-semibold tracking-[0.06em] whitespace-nowrap text-white/90 uppercase transition-[color,opacity] hover:text-white";
  const underline = (active: boolean) =>
    `after:absolute after:top-4 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-accent-light after:shadow-[0_0_10px_2px_rgb(55_197_198/0.7)] after:transition-all after:duration-500 ${active ? "after:scale-100 after:opacity-100" : "after:scale-0 after:opacity-0 hover:after:scale-100 hover:after:opacity-70"}`;

  return (
    <header
      ref={header}
      data-home={home || undefined}
      data-over={(home && !scrolled && !open) || undefined}
      className="on-dark relative border-b border-white/10 bg-teal-900 text-white"
      onPointerLeave={(event) => hover(event, null, 220)}
      onBlur={(event) => {
        if (event.relatedTarget && !header.current?.contains(event.relatedTarget as Node)) show(null);
      }}
    >
      <div className="mx-auto flex h-18 max-w-(--container-max) items-center justify-between gap-6 px-5 nav:h-22 nav:gap-4 nav:px-6 2xl:gap-6 2xl:px-14">
        {logo}

        <nav aria-label="Main" className="hidden h-full nav:block">
          <ul className="flex h-full items-stretch gap-2 2xl:gap-7">
            {sections.map((section) => (
              <li key={section.id} className="flex items-center gap-0.5" onPointerEnter={(event) => hover(event, section.id, 120)}>
                <Link
                  href={section.href}
                  className={`${navLink} ${underline(open === section.id || (!open && within(pathname, section.href)))} ${open && open !== section.id ? "opacity-70" : ""}`}
                  aria-current={within(pathname, section.href) ? (pathname === section.href ? "page" : "true") : undefined}
                  onClick={() => show(null)}
                >
                  {section.label}
                </Link>
                <button
                  type="button"
                  data-trigger={section.id}
                  className="grid h-11 w-6 shrink-0 cursor-pointer place-items-center text-white/60 transition-colors hover:text-accent-light"
                  aria-expanded={open === section.id}
                  aria-controls={`menu-${section.id}`}
                  aria-label={`${section.label} menu`}
                  onClick={(event) => toggle(section.id, event.timeStamp, event.detail === 0)}
                >
                  <ChevronDown aria-hidden="true" className={`menu-chevron size-3 transition-transform ${open === section.id ? "rotate-180" : ""}`} />
                </button>
              </li>
            ))}
            {contact && (
              <li className="flex" onPointerEnter={(event) => hover(event, null, 120)}>
                <Link href="/contact" className={`${navLink} ${underline(!open && pathname === "/contact")}`} aria-current={pathname === "/contact" ? "page" : undefined}>
                  Contact
                </Link>
              </li>
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2 xl:gap-4" onPointerEnter={(event) => hover(event, null, 120)}>
          {access && (
            <button
              type="button"
              data-trigger="access"
              aria-expanded={open === "access"}
              aria-controls="menu-access"
              onPointerEnter={(event) => hover(event, "access", 120)}
              onClick={(event) => toggle("access", event.timeStamp, event.detail === 0)}
              className="nav-cta group hidden min-h-11 cursor-pointer items-center gap-3 px-4 py-2 text-[0.6875rem] font-semibold tracking-[0.06em] whitespace-nowrap uppercase nav:inline-flex"
            >
              Investor access <ChevronDown aria-hidden="true" className={`size-3.5 transition-transform duration-700 group-hover:translate-y-0.5 ${open === "access" ? "rotate-180" : ""}`} />
            </button>
          )}
          {search && (
            <Link href="/search" className="grid size-11 place-items-center text-white/90 transition-colors hover:text-accent-light" aria-label="Search the website">
              <Search aria-hidden="true" className="size-5.5" strokeWidth={1.5} />
            </Link>
          )}
          <button type="button" className="grid size-11 cursor-pointer place-items-center nav:hidden" aria-label="Open navigation" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>
            <Menu aria-hidden="true" className="size-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* The bar grows downward: one surface, one background, the page dims behind it. */}
      {open && <div aria-hidden="true" className="menu-scrim pointer-events-none absolute inset-x-0 top-full hidden h-dvh bg-teal-975/55 nav:block" />}
      {open && (
        <div className="menu-panel on-dark absolute inset-x-0 top-full hidden overflow-hidden border-t border-white/10 bg-teal-900 text-white shadow-[0_30px_50px_-30px_rgb(0_0_0/0.6)] nav:block" onPointerEnter={() => window.clearTimeout(timer.current)}>
          {sections.map((section) =>
            open === section.id ? (
              <div key={section.id} id={`menu-${section.id}`} className="menu-content relative">
                <div className="absolute inset-y-0 right-0 w-[34%]">
                  <Image src={art[section.art].src} alt="" fill sizes="34vw" className="object-cover" style={{ objectPosition: art[section.art].position }} />
                  <div className="absolute inset-0 bg-linear-to-r from-teal-900 via-teal-900/30 to-transparent" />
                </div>
                <div className="site-container relative grid grid-cols-[minmax(0,17rem)_minmax(0,1fr)] py-9">
                  <div className="border-r border-white/25 pr-8">
                    <p className="text-[2.125rem] leading-[1.1] font-light tracking-tight">{section.label}</p>
                    <p className="mt-3 text-sm text-white/85">{section.intro}</p>
                  </div>
                  <ul
                    className={`grid content-start gap-x-14 pl-10 ${section.links.length > 3 ? "w-[40rem] grid-flow-col grid-cols-2" : "w-[20rem] grid-cols-1"}`}
                    style={section.links.length > 3 ? { gridTemplateRows: `repeat(${Math.ceil(section.links.length / 2)}, auto)` } : undefined}
                  >
                    {section.links.map((link) => (
                      <li key={link.href} className="border-b border-white/15">
                        <Link
                          href={link.href}
                          aria-current={pathname === link.href ? "page" : undefined}
                          className="menu-link group flex min-h-12 items-center justify-between gap-4 text-sm aria-[current=page]:text-accent-light hover:text-accent-light"
                          onClick={() => show(null)}
                        >
                          {link.label}
                          <ArrowRight aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null,
          )}
          {access && open === "access" && (
            <div id="menu-access" className="menu-content relative">
              <div className="absolute inset-y-0 right-0 w-[34%]">
                <Image src={art.meeting.src} alt="" fill sizes="34vw" className="object-cover" style={{ objectPosition: art.meeting.position }} />
                <div className="absolute inset-0 bg-linear-to-r from-teal-900 via-teal-900/30 to-transparent" />
              </div>
              <div className="site-container relative grid grid-cols-[minmax(0,17rem)_minmax(0,1fr)] py-9">
                <div className="border-r border-white/25 pr-8">
                  <p className="text-[2.125rem] leading-[1.1] font-light tracking-tight">Investor access</p>
                  <p className="mt-3 text-sm text-white/85">Tell us who you are and we will take you to the right place.</p>
                </div>
                <ul className="grid w-[32rem] grid-cols-1 content-start pl-10">
                  {accessChoices.map((choice, i) => (
                    <li key={choice.id} className="border-b border-white/15">
                      <AccessLink url={accessUrl} type={choice.id} className="menu-link group flex min-h-14 items-center gap-4 py-2 hover:text-accent-light" onClick={() => show(null)}>
                        <span aria-hidden="true" className="w-6 shrink-0 text-xs font-semibold tracking-[0.14em] text-ember tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm">{choice.label}</span>
                          <span className="block text-xs text-white/70">{choice.text}</span>
                        </span>
                        <ArrowRight aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />
                      </AccessLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
      {/* Keeps aria-controls pointing at a real element while a panel is closed. */}
      {sections.map((section) => open !== section.id && <div key={section.id} id={`menu-${section.id}`} hidden />)}
      {access && open !== "access" && <div id="menu-access" hidden />}

      <dialog ref={drawer} aria-label="Site navigation" className="drawer on-dark m-0 ml-auto h-dvh max-h-dvh w-full max-w-md overflow-y-auto bg-teal-950 p-0 text-white">
        <div className="flex h-18 items-center justify-between border-b border-white/15 px-5">
          <span className="eyebrow">Menu</span>
          <button type="button" className="grid size-11 cursor-pointer place-items-center" aria-label="Close navigation" onClick={() => drawer.current?.close()}>
            <X aria-hidden="true" className="size-6" strokeWidth={1.5} />
          </button>
        </div>
        {/* Selecting a link closes the drawer, including a link to the current page. */}
        <nav aria-label="Mobile" className="px-5 pb-10" onClick={(event) => (event.target as HTMLElement).closest("a") && drawer.current?.close()}>
          {sections.map((section) => (
            <details key={section.id} name="drawer-section" className="group border-b border-white/15">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-lg font-light [&::-webkit-details-marker]:hidden">
                {section.label}
                <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="pb-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined} className="flex min-h-11 items-center text-sm text-white/85 aria-[current=page]:text-accent-light">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          {contact && (
            <Link href="/contact" className="flex min-h-14 items-center border-b border-white/15 text-lg font-light">
              Contact
            </Link>
          )}
          {access && (
            <details name="drawer-section" className="group mt-8 border border-white/25">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-4 text-sm font-semibold tracking-[0.06em] uppercase [&::-webkit-details-marker]:hidden">
                Investor access
                <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
              </summary>
              <ul className="px-4 pb-3">
                {accessChoices.map((choice) => (
                  <li key={choice.id} className="border-t border-white/15">
                    <AccessLink url={accessUrl} type={choice.id} className="flex min-h-12 items-center justify-between gap-4 py-2 text-sm">
                      {choice.label}
                      <ArrowRight aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />
                    </AccessLink>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </nav>
      </dialog>

      <noscript>
        <nav aria-label="Sections" className="border-t border-divider px-5 py-3 nav:hidden">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm underline">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
            {contact && (
              <li>
                <a href="/contact">Contact</a>
              </li>
            )}
          </ul>
        </nav>
      </noscript>
    </header>
  );
}

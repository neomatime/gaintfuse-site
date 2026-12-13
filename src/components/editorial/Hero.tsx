import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "@/components/ui/SiteLink";
import { art } from "@/components/ui/art";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { HeroVideo } from "@/components/editorial/HeroVideo";
import type { PageRecord } from "@/content/types";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-xs text-white/80">
      <ol className="flex flex-wrap items-center gap-x-2">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className="inline-flex min-h-6 items-center underline-offset-4 hover:underline">{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Image-backed hero when `art` is set, otherwise a compact teal masthead. */
/** Home page: full-height scene, quiet type, and the three strategies along the foot. */
function HomeHero({ hero }: { hero: PageRecord["hero"] }) {
  const image = art[hero.art ?? "peaks"];
  return (
    <div className="home-hero on-dark relative isolate flex flex-col overflow-clip bg-teal-950 text-white">
      <div className="hero-recede absolute inset-0 -z-20">
      <div className="hero-drift absolute inset-0">
        {hero.art === "peaks" ? (
          <>
            {/* The film's own first frame, so the poster and the video match. */}
            <Image src="/video/hero-ridge-poster.webp" alt="" fill priority unoptimized sizes="100vw" className="hero-image object-cover" style={{ objectPosition: "50% 0%" }} />
            <HeroVideo src="/video/hero-ridge.mp4" />
          </>
        ) : (
          <Image src={image.src} alt="" fill priority sizes="100vw" quality={90} className="hero-image object-cover" style={{ objectPosition: image.position }} />
        )}
      </div>
      </div>
      <div className="home-shade absolute inset-0 -z-10" />
      <div className="hero-text site-container flex flex-1 items-center py-14">
        <div className="hero-copy">
          {hero.eyebrow && <p className="eyebrow text-accent-light">{hero.eyebrow}</p>}
          <h1 className="display mt-5">
            {hero.heading}
            {hero.highlight && <span className="block text-accent-light"> {hero.highlight}</span>}
          </h1>
          {hero.intro && <p className="mt-7 max-w-[31rem] text-base leading-relaxed text-white/85 lg:text-lg">{hero.intro}</p>}
          <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-5">
            {hero.link && <ArrowLink {...hero.link} variant="button" />}
            {hero.secondary && <ArrowLink {...hero.secondary} />}
          </div>
        </div>
      </div>
      {hero.rail && (
        <nav aria-label="Strategies at a glance" className="hero-text site-container pb-6">
          <ol data-stagger className="hero-rail grid sm:grid-cols-3">
            {hero.rail.map((item, i) => (
              <li key={item.href}>
                <Link href={item.href} className="group relative flex min-h-16 items-center gap-5 border-t border-white/25 pr-6">
                  <span className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-accent-light transition-transform duration-700 ease-(--ease-entrance) group-hover:scale-x-100" />
                  <span data-count aria-hidden="true" className="text-xs text-ember tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-sm tracking-wide">{item.label}</span>
                  <ArrowRight aria-hidden="true" className="size-4 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" strokeWidth={1.5} />
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </div>
  );
}

export function Hero({ hero, crumbs, home = false }: { hero: PageRecord["hero"]; crumbs?: Crumb[]; home?: boolean }) {
  if (home) return <HomeHero hero={hero} />;
  const image = hero.art ? art[hero.art] : null;
  const height = image ? "min-h-[24rem] lg:min-h-[27rem]" : "min-h-[15rem]";
  return (
    <div className={`on-dark relative isolate flex items-center overflow-clip bg-teal-950 text-white ${height}`}>
      {image && (
        <>
          <div className="hero-recede absolute inset-0 -z-20">
            <Image src={image.src} alt="" fill priority sizes="100vw" quality={75} className="hero-image object-cover" style={{ objectPosition: image.position }} />
          </div>
          <div className="hero-shade absolute inset-0 -z-10" />
        </>
      )}
      <div className="hero-copy site-container py-12 lg:py-16">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {hero.eyebrow && <p className="eyebrow">{hero.eyebrow}</p>}
        <h1 className="display mt-5 max-w-[40rem]">{hero.heading}</h1>
        {hero.intro && <p className="mt-5 max-w-[32rem] text-base text-white/90 lg:text-lg">{hero.intro}</p>}
        {hero.link && (
          <div className="mt-8">
            <ArrowLink {...hero.link} variant="button" />
          </div>
        )}
      </div>
    </div>
  );
}

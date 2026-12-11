import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { menuSections } from "@/content/navigation";
import { getPage } from "@/lib/content";
import { Hero, type Crumb } from "./Hero";
import { RenderSection } from "./Sections";

function crumbsFor(route: string, label: string): Crumb[] | undefined {
  if (route === "/") return undefined;
  const section = menuSections.find((s) => route.startsWith(`${s.href}/`));
  const parent = route === "/investor-access/reset-password" ? { label: "Investor Access", href: "/investor-access" } : section && { label: section.label, href: section.href };
  return [{ label: "Home", href: "/" }, ...(parent ? [parent] : []), { label }];
}

export function ProvisionalNote() {
  if (siteConfig.production) return null;
  return (
    <p className="border-b border-divider bg-white px-(--gutter) py-2 text-center text-xs text-muted">
      Provisional layout, pending design approval.
    </p>
  );
}

/** Every editorial route renders through here; unapproved records 404 in production. */
export function ContentPage({ route }: { route: string }) {
  const page = getPage(route);
  if (!page) notFound();
  return (
    <>
      {route === "/" ? (
        <>
          {/*
            Home: the hero stays pinned under the header. Its copy fades away, then the first section
            slides up over it while the film zooms, and the second section slides over the first.
            The wrappers carry the layout so the sections themselves are unchanged; without scroll-driven
            animation support, or with reduced motion, they are plain blocks and the page scrolls normally.
          */}
          <div className="home-stack">
            <div className="home-pin">
              <Hero hero={page.hero} home />
            </div>
            <div className="home-runway" aria-hidden="true" />
            {page.sections.slice(0, 2).map((section, i) => (
              <div key={`${section.type}-${i}`} className={i === 0 ? "home-cover home-cover-pin" : "home-cover home-cover-top"}>
                <RenderSection section={section} />
              </div>
            ))}
          </div>
          {page.sections.slice(2).map((section, i) => (
            <RenderSection key={`${section.type}-${i + 2}`} section={section} />
          ))}
        </>
      ) : (
        <>
          <Hero hero={page.hero} crumbs={page.provisional ? crumbsFor(route, page.label) : undefined} />
          {page.provisional && <ProvisionalNote />}
          {page.sections.map((section, i) => (
            <RenderSection key={`${section.type}-${i}`} section={section} />
          ))}
        </>
      )}
    </>
  );
}

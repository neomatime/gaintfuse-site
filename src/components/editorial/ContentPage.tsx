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
      <Hero hero={page.hero} crumbs={page.provisional ? crumbsFor(route, page.label) : undefined} home={route === "/"} />
      {page.provisional && <ProvisionalNote />}
      {page.sections.map((section, i) => (
        <RenderSection key={`${section.type}-${i}`} section={section} />
      ))}
    </>
  );
}

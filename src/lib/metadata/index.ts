import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getPage } from "@/lib/content";

export const SITE_NAME = "Giantfuse Capital Partners";

export function buildMetadata(route: string, title: string, description: string, indexable = true): Metadata {
  const canonical = siteConfig.origin ? `${siteConfig.origin}${route === "/" ? "" : route}` : undefined;
  const fullTitle = route === "/" ? `${SITE_NAME} | Alternative asset manager` : `${title} | ${SITE_NAME}`;
  return {
    title: fullTitle,
    description,
    alternates: canonical ? { canonical } : undefined,
    robots: siteConfig.production && indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { title: fullTitle, description, siteName: SITE_NAME, locale: "en_ZA", type: "website", url: canonical },
  };
}

export function pageMetadata(route: string): Metadata {
  const page = getPage(route);
  return page ? buildMetadata(route, page.label, page.description, page.indexable !== false) : {};
}

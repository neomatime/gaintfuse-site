import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { pages } from "@/content/pages";
import { getArticles, visible } from "@/lib/content";

/** Empty outside production: preview content is never advertised for indexing. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteConfig.production) return [];
  return [
    ...pages.filter((p) => p.indexable !== false && visible(p)).map((p) => p.route),
    ...getArticles().map((a) => `/insights/${a.slug}`),
  ].map((route) => ({ url: `${siteConfig.origin}${route === "/" ? "" : route}` }));
}

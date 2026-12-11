import "server-only";
import { pages } from "@/content/pages";
import { getArticles, visible } from "@/lib/content";
import type { SearchEntry } from "@/lib/content/search";

/** Public projection only: no sources, no legal, search or investor-access routes. */
const strings = (value: unknown, key = ""): string[] => {
  if (key === "href" || key === "art" || key === "icon" || key === "type" || key === "datasetId") return [];
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap((v) => strings(v));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => strings(v, k));
  return [];
};

export function buildSearchIndex(): SearchEntry[] {
  return [
    ...pages
      .filter((p) => p.indexable !== false && visible(p))
      .map((p) => ({
        route: p.route,
        title: p.route === "/" ? "Home" : p.label,
        summary: p.description,
        category: p.category,
        keywords: (p.keywords ?? []).join(" "),
        body: strings([p.hero, p.sections]).join(" "),
      })),
    ...getArticles().map((a) => ({
      route: `/insights/${a.slug}`,
      title: a.title,
      summary: a.excerpt,
      category: "Insights",
      keywords: "article research",
      body: strings(a.body).join(" "),
    })),
  ];
}

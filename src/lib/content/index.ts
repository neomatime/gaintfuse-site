import "server-only";
import { siteConfig } from "@/config/site";
import { articles } from "@/content/articles";
import { company } from "@/content/company";
import { allocationDatasets } from "@/content/datasets/allocation";
import { performanceDatasets } from "@/content/datasets/performance";
import { approvals } from "@/content/manifest";
import { chrome, legalLinks, menuSections } from "@/content/navigation";
import { pages } from "@/content/pages";
import type { ArticleCategory } from "@/content/types";
import { isApproved } from "./publication";

/** Preview stages show drafts, clearly labelled. Production shows only exact approved versions. */
export const visible = (record: { id: string }) => !siteConfig.production || isApproved(record, approvals);

export const getPage = (route: string) => pages.find((p) => p.route === route && visible(p)) ?? null;

export const getArticles = (category?: ArticleCategory) =>
  articles.filter((a) => (!category || a.category === category) && visible(a));

export const getArticle = (slug: string) => getArticles().find((a) => a.slug === slug) ?? null;

export const getDataset = (id: string) => allocationDatasets.find((d) => d.id === id && visible(d)) ?? null;

export const getPerformance = (id: string) => performanceDatasets.find((d) => d.id === id && visible(d)) ?? null;

export const getCompany = () => (visible(company) ? company : null);

const routeVisible = (href: string) => getPage(href) !== null;

export function getNavigation() {
  return {
    announcement: visible(chrome) ? chrome.announcement : null,
    ticker: visible(chrome) ? chrome.ticker.filter((t) => routeVisible(t.href)) : [],
    sections: menuSections
      .map((s) => ({ ...s, links: s.links.filter((l) => routeVisible(l.href)) }))
      .filter((s) => s.links.length > 0),
    legal: legalLinks.filter((l) => routeVisible(l.href)),
    contact: routeVisible("/contact"),
    access: routeVisible("/investor-access"),
    search: routeVisible("/search"),
  };
}

export type Navigation = ReturnType<typeof getNavigation>;

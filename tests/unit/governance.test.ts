import { describe, expect, it } from "vitest";
import { approvedExternalUrl, readConfig } from "@/config/site";
import { articles } from "@/content/articles";
import { company } from "@/content/company";
import { allocationDatasets } from "@/content/datasets/allocation";
import { performanceDatasets } from "@/content/datasets/performance";
import { approvals } from "@/content/manifest";
import { menuSections } from "@/content/navigation";
import { pages } from "@/content/pages";
import type { Approval } from "@/content/types";
import { contentHash, isApproved } from "@/lib/content/publication";

const record = { id: "fixture", body: "text" };
const good: Approval = { recordId: "fixture", hash: contentHash(record), author: "author", reviewer: "reviewer", approvedAt: "2026-01-01" };

describe("publication gate", () => {
  it("accepts only an exact, independently reviewed, current approval", () => {
    expect(isApproved(record, [good])).toBe(true);
  });
  it.each<[string, Partial<Approval>]>([
    ["wrong hash", { hash: "0".repeat(64) }],
    ["self approval", { reviewer: "author" }],
    ["missing reviewer", { reviewer: " " }],
    ["revoked", { revokedAt: "2026-02-01" }],
    ["expired", { expiresAt: "2026-02-01" }],
    ["another record", { recordId: "other" }],
  ])("rejects %s", (_, change) => {
    expect(isApproved(record, [{ ...good, ...change }], new Date("2026-03-01"))).toBe(false);
  });
  it("rejects content changed after approval", () => {
    const changed = { ...record, body: "text " };
    expect(isApproved(changed, [good])).toBe(false);
  });
  it("ships with nothing approved", () => {
    expect(approvals).toEqual([]);
    for (const r of [...pages, ...articles, ...allocationDatasets, ...performanceDatasets, company]) expect(isApproved(r, approvals)).toBe(false);
  });
});

describe("content rules", () => {
  it("has unique routes and ids, and every menu link points at a page", () => {
    const routes = pages.map((p) => p.route);
    expect(new Set(routes).size).toBe(routes.length);
    expect(new Set(pages.map((p) => p.id)).size).toBe(pages.length);
    for (const link of menuSections.flatMap((s) => s.links)) expect(routes).toContain(link.href);
  });
  it("keeps article slugs unique and clear of category routes, with no invented dates or authors", () => {
    const slugs = articles.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const reserved of ["investment-thinking", "esg-sustainability"]) expect(slugs).not.toContain(reserved);
    for (const a of articles) expect([a.publishedAt, a.author]).toEqual([undefined, undefined]);
  });
  it("states the four values exactly", () => {
    const text = JSON.stringify(pages.find((p) => p.route === "/about/values"));
    for (const value of ["Partnership", "Client Service", "Integrity", "Excellence"]) expect(text).toContain(value);
  });
  it("keeps the allocation example at the source figures", () => {
    expect(allocationDatasets[0].rows.map((r) => [r.strategic, r.tactical])).toEqual([[40, 34], [30, 44], [30, 22]]);
  });
});

describe("configuration", () => {
  it("requires an https origin for production and defaults to preview", () => {
    expect(() => readConfig({ DEPLOYMENT_STAGE: "production" })).toThrow();
    expect(() => readConfig({ SITE_ORIGIN: "http://example.invalid" })).toThrow();
    expect(readConfig({}).production).toBe(false);
    expect(() => readConfig({ ANALYTICS_MODE: "on" })).toThrow();
  });
  it("only allows approved https hosts without credentials", () => {
    const hosts = ["portal.example.invalid"];
    expect(approvedExternalUrl("https://portal.example.invalid/in", hosts)).toBe("https://portal.example.invalid/in");
    for (const bad of ["http://portal.example.invalid", "https://evil.invalid", "https://u:p@portal.example.invalid", "javascript:alert(1)", "//portal.example.invalid", ""]) {
      expect(approvedExternalUrl(bad, hosts), bad).toBeNull();
    }
  });
});

describe("local investor demo address", () => {
  const read = (stage: string, value: string) => readConfig({ DEPLOYMENT_STAGE: stage, SITE_ORIGIN: "https://example.com", INVESTOR_ACCESS_URL: value }).investorAccessUrl;
  it("is accepted only in development, only for http://localhost", () => {
    expect(read("development", "http://localhost:3300")).toBe("http://localhost:3300/");
    expect(read("uat", "http://localhost:3300")).toBeNull();
    expect(read("production", "http://localhost:3300")).toBeNull();
    expect(read("development", "http://localhost.evil.com:3300")).toBeNull();
    expect(read("development", "http://user:pass@localhost:3300")).toBeNull();
    expect(read("development", "http://example.com")).toBeNull();
    expect(read("development", "https://example.com")).toBeNull();
  });
  it("accepts the protected hosted demo only in development, only on its exact host", () => {
    const demo = "https://giantfuse-investor-demo.vercel.app";
    expect(read("development", demo)).toBe(`${demo}/`);
    expect(read("uat", demo)).toBeNull();
    expect(read("production", demo)).toBeNull();
    expect(read("development", "https://giantfuse-investor-demo.vercel.app.evil.com")).toBeNull();
    expect(read("development", "https://evil-giantfuse-investor-demo.vercel.app")).toBeNull();
    expect(read("development", "http://giantfuse-investor-demo.vercel.app")).toBeNull();
    expect(read("development", "https://user:pass@giantfuse-investor-demo.vercel.app")).toBeNull();
  });
});

import { describe, expect, it } from "vitest";
import { validateEnquiry } from "@/features/contact/schema";
import { buildSearchIndex } from "@/features/search/index-builder";
import { MAX_QUERY, MAX_RESULTS, normaliseQuery, search } from "@/lib/content/search";

const entry = (i: number) => ({ route: `/p${i}`, title: `Risk ${i}`, summary: "", category: "About", keywords: "", body: "" });

describe("search", () => {
  it("bounds input and results", () => {
    expect(normaliseQuery("a".repeat(500))).toHaveLength(MAX_QUERY);
    expect(normaliseQuery(["a"])).toBe("");
    expect(search(Array.from({ length: 50 }, (_, i) => entry(i)), "risk")).toHaveLength(MAX_RESULTS);
  });
  it("matches literally and requires every term", () => {
    expect(search([entry(1)], ".*")).toEqual([]);
    expect(search([entry(1)], "risk missing")).toEqual([]);
    expect(search([entry(1)], "RISK", "Strategies")).toEqual([]);
  });
  it("indexes no private provenance and no non-indexable routes", () => {
    const index = buildSearchIndex();
    const text = JSON.stringify(index);
    expect(text).not.toMatch(/C25 p|N25 p|Client screenshot/);
    for (const route of ["/privacy-policy", "/investor-access", "/search"]) expect(index.map((e) => e.route)).not.toContain(route);
  });
});

describe("enquiry validation", () => {
  const valid = { name: "Test", email: "t@example.invalid", organisation: "", subject: "General enquiry", message: "Hello" };
  it("accepts a complete enquiry", () => expect(validateEnquiry(valid)).toEqual({}));
  it("reports each problem", () => {
    expect(Object.keys(validateEnquiry({ name: " ", email: "nope", organisation: "x".repeat(121), subject: "", message: "x".repeat(2001) })).sort()).toEqual(["email", "message", "name", "organisation", "subject"]);
  });
});

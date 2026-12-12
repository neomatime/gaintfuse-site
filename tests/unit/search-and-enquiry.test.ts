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
  const valid = { audience: "wealth", interest: "General enquiry", message: "Hello", name: "Test", email: "t@example.invalid", phone: "", organisation: "", contactMethod: "Email" };
  it("accepts a complete enquiry", () => expect(validateEnquiry(valid)).toEqual({}));
  it("reports each problem", () => {
    const bad = { audience: "", interest: "", message: "x".repeat(2001), name: " ", email: "nope", phone: "abc", organisation: "x".repeat(121), contactMethod: "Post" };
    expect(Object.keys(validateEnquiry(bad)).sort()).toEqual(Object.keys(bad).sort());
  });
  it("asks for a phone number or organisation only when they are needed", () => {
    expect(Object.keys(validateEnquiry({ ...valid, contactMethod: "Phone" }))).toEqual(["phone"]);
    expect(Object.keys(validateEnquiry({ ...valid, audience: "institutional" }))).toEqual(["organisation"]);
  });
});

import { describe, expect, it } from "vitest";
import { reply, topics } from "@/features/assistant/answers";
import type { AssistantContext } from "@/features/assistant/answers";
import { company, whatsappUrl } from "@/content/company";

const context = (investorAccess: boolean): AssistantContext => ({
  summary: company.summary,
  address: company.address,
  hours: company.hours,
  phone: company.phone,
  email: company.email,
  whatsappUrl,
  investorAccess,
});

describe("on-page guide", () => {
  it("builds the WhatsApp link from the client-confirmed number only", () => {
    expect(whatsappUrl).toBe("https://wa.me/27724166083");
  });

  it("answers from site content and points to the team for contact questions", () => {
    const r = reply("How do I phone you?", context(false));
    expect(r.text).toContain(company.phone);
    expect(r.links.some((l) => l.href === whatsappUrl)).toBe(true);
  });

  it("never gives advice, returns or fees; it sends those questions to the team", () => {
    const r = reply("What returns and fees should I expect?", context(false));
    expect(r.text).toMatch(/does not give investment advice/);
    expect(r.text).not.toMatch(/\d\s?%/);
  });

  it("falls back to search and the team when nothing matches", () => {
    const r = reply("zzz qqq", context(false));
    expect(r.links.map((l) => l.href)).toContain("/search");
  });

  it("mentions the investor portal only when an investor access address is configured", () => {
    expect(topics(context(false)).some((t) => t.id === "access")).toBe(false);
    expect(topics(context(true)).some((t) => t.id === "access")).toBe(true);
  });

  it("every internal link points at a real route", async () => {
    const { getPage } = await import("@/lib/content");
    for (const t of topics(context(true))) {
      for (const l of t.answer(context(true)).links) if (!l.external) expect(getPage(l.href), l.href).not.toBeNull();
    }
  });
});

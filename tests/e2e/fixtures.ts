import { test as base, expect } from "@playwright/test";

/** Every route in the inventory (spec 02), excluding the not-found page. */
export const routes = [
  "/", "/about", "/about/values", "/about/clients",
  "/investment-approach", "/investment-approach/philosophy", "/investment-approach/strategic-asset-allocation",
  "/investment-approach/tactical-asset-allocation", "/investment-approach/portfolio-construction", "/investment-approach/risk-management",
  "/strategies", "/strategies/multi-strategy", "/strategies/long-short-equities", "/strategies/fixed-income", "/strategies/commodities",
  "/insights", "/insights/investment-thinking", "/insights/esg-sustainability", "/insights/raising-the-bar-for-diversification",
  "/responsibility", "/responsibility/esg-impact-investing", "/responsibility/stewardship-governance", "/responsibility/net-zero",
  "/responsibility/community-impact", "/contact", "/search",
  "/privacy-policy", "/terms-of-use", "/investment-disclaimer",
];

/** The embedded map and film are third-party; tests replace it so they never depend on the network. */
export const test = base.extend<{ showConsentNotice: boolean }>({
  /** The cookie notice sits over the page, so tests answer it first unless they are about the notice. */
  showConsentNotice: [false, { option: true }],
  page: async ({ page, showConsentNotice }, provide) => {
    if (!showConsentNotice) await page.addInitScript(() => window.localStorage.setItem("gf-consent", "declined"));
    await page.route("https://www.google.com/**", (route) => route.fulfill({ contentType: "text/html", body: "<title>map</title>" }));
    await page.route("https://www.youtube-nocookie.com/**", (route) => route.fulfill({ contentType: "text/html", body: "<title>film</title>" }));
    await provide(page);
  },
});
export { expect };

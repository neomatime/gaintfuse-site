// Opens every page on the running site, scrolls through it, and reports pictures that fail to load.
// Usage: node scripts/check-images.mjs [origin]
import { chromium } from "@playwright/test";

const origin = process.argv[2] ?? "http://127.0.0.1:3217";
const sitemapRoutes = [
  "/", "/about", "/about/values", "/about/clients",
  "/investment-approach", "/investment-approach/philosophy", "/investment-approach/strategic-asset-allocation",
  "/investment-approach/tactical-asset-allocation", "/investment-approach/portfolio-construction", "/investment-approach/risk-management",
  "/strategies", "/strategies/multi-strategy", "/strategies/long-short-equities", "/strategies/fixed-income", "/strategies/commodities",
  "/insights", "/insights/investment-thinking", "/insights/esg-sustainability", "/insights/raising-the-bar-for-diversification",
  "/responsibility", "/responsibility/esg-impact-investing", "/responsibility/stewardship-governance", "/responsibility/net-zero", "/responsibility/community-impact",
  "/contact",
];

const browser = await chromium.launch({ channel: process.env.CI ? undefined : "msedge" });
const page = await browser.newPage({ viewport: { width: 1920, height: 950 }, reducedMotion: "reduce" });
let broken = 0;
for (const route of sitemapRoutes) {
  await page.goto(origin + route, { waitUntil: "load" });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((done) => setTimeout(done, 40));
    }
  });
  await page.waitForLoadState("networkidle");
  const result = await page.evaluate(() => {
    const images = [...document.querySelectorAll("main img")].filter((img) => img.getClientRects().length > 0);
    return { total: images.length, failed: images.filter((img) => !img.complete || img.naturalWidth === 0).map((img) => img.currentSrc || img.src) };
  });
  broken += result.failed.length;
  console.log(`${route}: ${result.total} images${result.failed.length ? `, FAILED ${result.failed.join(" ")}` : ""}`);
}
await browser.close();
console.log(broken ? `check-images: ${broken} failed.` : "check-images: all loaded.");
process.exit(broken ? 1 : 0);

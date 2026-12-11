// Contact sheet of the top of each subpage, for a quick visual check. Usage: node scripts/hero-sheet.mjs <output.jpg>
import { chromium } from "@playwright/test";
import sharp from "sharp";

const routes = [
  "/about", "/about/values", "/about/clients", "/investment-approach", "/investment-approach/philosophy", "/investment-approach/strategic-asset-allocation",
  "/investment-approach/tactical-asset-allocation", "/investment-approach/portfolio-construction", "/investment-approach/risk-management",
  "/strategies", "/strategies/multi-strategy", "/strategies/long-short-equities", "/strategies/fixed-income", "/strategies/commodities",
  "/insights", "/insights/investment-thinking", "/responsibility", "/responsibility/net-zero", "/contact",
];
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 1440, height: 520 }, reducedMotion: "reduce" });
const cells = [];
for (const [i, route] of routes.entries()) {
  await page.goto(`http://127.0.0.1:3217${route}`, { waitUntil: "load" });
  await page.waitForLoadState("networkidle");
  const shot = await page.screenshot();
  cells.push({ input: await sharp(shot).resize(520).toBuffer(), left: (i % 3) * 526, top: Math.floor(i / 3) * 192 });
}
await browser.close();
await sharp({ create: { width: 1572, height: Math.ceil(routes.length / 3) * 192, channels: 3, background: "#f0f" } }).composite(cells).jpeg({ quality: 82 }).toFile(process.argv[2]);

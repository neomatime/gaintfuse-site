// Full-page screenshot of one route, cut into viewport-sized strips. Usage: node scripts/page-sheet.mjs /about out-prefix
import { chromium } from "@playwright/test";

const [route, prefix] = process.argv.slice(2);
const browser = await chromium.launch({ channel: "msedge" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await page.goto(`http://127.0.0.1:3217${route}`, { waitUntil: "load" });
await page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 500) {
    scrollTo({ top: y, behavior: "instant" });
    await new Promise((done) => setTimeout(done, 40));
  }
  scrollTo({ top: 0, behavior: "instant" });
});
await page.waitForLoadState("networkidle");
const height = await page.evaluate(() => document.body.scrollHeight);
let n = 0;
for (let y = 0; y < height; y += 1800) {
  await page.screenshot({ path: `${prefix}-${n++}.jpg`, type: "jpeg", quality: 78, fullPage: true, clip: { x: 0, y, width: 1440, height: Math.min(1800, height - y) } });
}
console.log(`${n} strips, page height ${height}`);
await browser.close();

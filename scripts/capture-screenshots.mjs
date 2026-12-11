// Captures review screenshots and reports console errors. Needs a running server.
// Usage: node scripts/capture-screenshots.mjs [route ...]   (BASE_URL, OUT_DIR optional)
import { mkdirSync } from "node:fs";
import { chromium } from "@playwright/test";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3217";
const out = process.env.OUT_DIR ?? "docs/evidence/screenshots";
const routes = process.argv.slice(2).length
  ? process.argv.slice(2)
  : ["/", "/about", "/about/values", "/investment-approach", "/investment-approach/strategic-asset-allocation", "/strategies", "/strategies/multi-strategy", "/strategies/fixed-income", "/insights", "/insights/raising-the-bar-for-diversification", "/responsibility", "/contact", "/investor-access", "/search?q=risk", "/privacy-policy", "/this-page-does-not-exist"];
const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };

mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const problems = [];

for (const [label, viewport] of Object.entries(viewports)) {
  const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
  const page = await context.newPage();
  page.on("console", (message) => message.type() === "error" && problems.push(`${label} ${page.url()} console: ${message.text().slice(0, 200)}`));
  page.on("pageerror", (error) => problems.push(`${label} ${page.url()} error: ${error.message}`));
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: "load" });
    // Scroll through so lazy images load before the full-page capture.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight) {
        scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
      scrollTo(0, 0);
      // Hidden lazy images never load, so this wait is bounded.
      const pending = [...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; }));
      await Promise.race([Promise.all(pending), new Promise((r) => setTimeout(r, 2000))]);
    });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 0) problems.push(`${label} ${route} horizontal overflow ${overflow}px`);
    const name = route === "/" ? "home" : route.replace(/^\//, "").replace(/[/?=&]+/g, "-");
    await page.screenshot({ path: `${out}/${label}-${name}.jpg`, fullPage: true, type: "jpeg", quality: 80 });
  }
  if (label === "desktop") {
    await page.goto(base + "/", { waitUntil: "load" });
    for (const id of await page.locator("[data-trigger]").evaluateAll((els) => els.map((e) => e.dataset.trigger))) {
      await page.locator(`[data-trigger="${id}"]`).click();
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${out}/desktop-menu-${id}.jpg`, type: "jpeg", quality: 80 });
      await page.keyboard.press("Escape");
      await page.mouse.move(0, 800);
    }
  } else {
    await page.goto(base + "/", { waitUntil: "load" });
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page.locator("dialog summary").first().click();
    await page.screenshot({ path: `${out}/mobile-drawer.jpg`, type: "jpeg", quality: 80 });
  }
  await context.close();
}

// The home page's scroll sequence needs motion on: hero text fades, About covers the hero, the performance band covers About.
{
  const context = await browser.newContext({ viewport: viewports.desktop });
  const page = await context.newPage();
  await page.goto(base + "/", { waitUntil: "load" });
  await page.waitForTimeout(3500);
  await page.addStyleTag({ content: "html { scroll-behavior: auto !important; }" });
  for (const y of [0, 180, 420, 700, 1100, 1500]) {
    await page.evaluate((top) => scrollTo(0, top), y);
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${out}/desktop-home-scroll-${String(y).padStart(4, "0")}.jpg`, type: "jpeg", quality: 80 });
  }
  await context.close();
}

await browser.close();
console.log(problems.length ? [...new Set(problems)].join("\n") : "No console errors or horizontal overflow.");

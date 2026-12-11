// Lab measurement of transfer weight, requests, LCP and CLS at a phone viewport.
// Needs a running server (BASE_URL optional). Unthrottled: not a field measurement.
import { chromium } from "@playwright/test";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3217";
const routes = ["/", "/strategies/fixed-income", "/insights/raising-the-bar-for-diversification", "/search?q=risk", "/contact"];
const browser = await chromium.launch({ channel: "msedge" });
const rows = [];

for (const route of routes) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const page = await context.newPage();
  const client = await context.newCDPSession(page);
  await client.send("Network.enable");
  const requests = new Map();
  client.on("Network.responseReceived", (e) => requests.set(e.requestId, { url: e.response.url, type: e.type, size: 0 }));
  client.on("Network.loadingFinished", (e) => requests.has(e.requestId) && (requests.get(e.requestId).size = e.encodedDataLength));
  await page.addInitScript(() => {
    window.__lcp = 0;
    window.__cls = 0;
    new PerformanceObserver((list) => list.getEntries().forEach((e) => (window.__lcp = e.startTime))).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => list.getEntries().forEach((e) => !e.hadRecentInput && (window.__cls += e.value))).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto(base + route, { waitUntil: "load" });
  await page.waitForTimeout(3000);
  const vitals = await page.evaluate(() => ({ lcp: window.__lcp, cls: window.__cls }));
  const own = [...requests.values()].filter((r) => r.url.startsWith(base));
  const kib = (type) => Math.round(own.filter((r) => r.type === type).reduce((sum, r) => sum + r.size, 0) / 1024);
  rows.push({ route, "js KiB": kib("Script"), "css KiB": kib("Stylesheet"), "font KiB": kib("Font"), "image KiB": kib("Image"), requests: own.length, "third-party": requests.size - own.length, "LCP ms": Math.round(vitals.lcp), CLS: Number(vitals.cls.toFixed(3)) });
  await context.close();
}
await browser.close();
console.table(rows);

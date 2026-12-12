import { expect, routes, test } from "./fixtures";

const widths = [320, 375, 390, 768, 1024, 1280, 1440, 1920];

test.use({ contextOptions: { reducedMotion: "reduce" } });

for (const route of routes) {
  test(`${route} renders cleanly at every width`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
    expect(errors).toEqual([]);
  });
}

test("every internal link resolves", async ({ page, request }) => {
  const links = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    for (const href of await page.locator("a[href^='/']").evaluateAll((as) => as.map((a) => a.getAttribute("href")!))) links.add(href.split("#")[0]);
  }
  expect(links.size).toBeGreaterThan(30);
  for (const href of links) expect((await request.get(href)).status(), href).toBe(200);
});

test("unknown paths return a branded 404", async ({ page }) => {
  for (const path of ["/nope", "/insights/not-an-article"]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toBeVisible();
  }
});

test("security and preview headers are sent", async ({ request }) => {
  for (const path of ["/", "/search?q=a", "/contact"]) {
    const headers = (await request.get(path)).headers();
    expect(headers["content-security-policy"]).toContain("object-src 'none'");
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["content-security-policy"]).toContain("frame-src https://www.youtube-nocookie.com");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["x-robots-tag"]).toContain("noindex");
    expect(headers["x-powered-by"]).toBeUndefined();
  }
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("<loc>");
});

test("injected inline script is blocked on a static page", async ({ page }) => {
  await page.goto("/about");
  const ran = await page.evaluate(() => {
    const script = document.createElement("script");
    script.textContent = "window.__injected = true";
    document.head.append(script);
    return Boolean((window as unknown as { __injected?: boolean }).__injected);
  });
  expect(ran).toBe(false);
});

test("private source material is not served", async ({ request }) => {
  for (const path of ["/docs/source/Giantfuse_Capital_2025.pdf", "/source/Giantfuse_Capital_2025.pdf", "/ui-reference/Website-1.png", "/.env"]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

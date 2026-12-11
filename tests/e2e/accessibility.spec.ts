import AxeBuilder from "@axe-core/playwright";
import { expect, routes, test } from "./fixtures";

test.use({ contextOptions: { reducedMotion: "reduce" } });

const scan = (page: import("@playwright/test").Page) =>
  new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).exclude("iframe").analyze();

const summary = (violations: Awaited<ReturnType<typeof scan>>["violations"]) =>
  violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);

for (const route of [...routes, "/not-a-page"]) {
  test(`axe: ${route}`, async ({ page }) => {
    await page.goto(route);
    expect(summary((await scan(page)).violations)).toEqual([]);
  });
}

test("axe: open menu, dropdown, drawer and form errors", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/contact");
  await page.getByRole("button", { name: "Strategies menu" }).click();
  expect(summary((await scan(page)).violations)).toEqual([]);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Check enquiry" }).click();
  await page.getByRole("combobox", { name: "Subject" }).click();
  expect(summary((await scan(page)).violations)).toEqual([]);
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  expect(summary((await scan(page)).violations)).toEqual([]);
});

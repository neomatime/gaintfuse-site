import { expect, test } from "./fixtures";

test.use({ viewport: { width: 1280, height: 800 } });

test("film: nothing is requested from YouTube until play, then it opens and closes cleanly", async ({ page }) => {
  const requested: string[] = [];
  page.on("request", (request) => request.url().includes("youtube") && requested.push(request.url()));
  await page.goto("/strategies/multi-strategy");
  const open = page.getByRole("button", { name: /Watch the film/ });
  await open.scrollIntoViewIfNeeded();
  await expect(open).toBeVisible();
  expect(requested).toEqual([]);
  await open.click();
  const dialog = page.getByRole("dialog", { name: /film/i });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("iframe")).toHaveAttribute("src", /^https:\/\/www\.youtube-nocookie\.com\/embed\/tTkAxtqkTtY/);
  await page.getByRole("button", { name: "Close film" }).click();
  await expect(dialog).toBeHidden();
  await expect(page.locator("iframe[src*='youtube']")).toHaveCount(0);
  await expect(open).toBeFocused();
});

test("film: only the multi-strategy page carries it", async ({ page }) => {
  await page.goto("/strategies/fixed-income");
  await expect(page.getByRole("button", { name: /Watch the film/ })).toHaveCount(0);
});

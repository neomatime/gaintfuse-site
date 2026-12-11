import { expect, test } from "./fixtures";

test.use({ viewport: { width: 1280, height: 800 } });

test("keyboard: opening a menu with Enter moves focus to its first link; Escape returns to the button", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Strategies menu" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await expect.poll(() => page.evaluate(() => Boolean(document.activeElement?.closest("#menu-strategies")))).toBe(true);
  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => Boolean(document.activeElement?.closest("#menu-strategies")))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await expect(trigger).toBeFocused();
});

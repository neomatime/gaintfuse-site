import { expect, test } from "./fixtures";

test.describe("desktop", () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test("mega menus open, close on Escape with focus restored, and on outside click", async ({ page }) => {
    await page.goto("/about");
    for (const name of ["About", "Investment Approach", "Strategies", "Insights", "Responsibility"]) {
      const trigger = page.getByRole("button", { name: `${name} menu` });
      await trigger.click();
      await expect(trigger).toHaveAttribute("aria-expanded", "true");
      await page.keyboard.press("Escape");
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
      await expect(trigger).toBeFocused();
    }
    const trigger = page.getByRole("button", { name: "Strategies menu" });
    await trigger.click();
    await page.mouse.click(700, 850);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await trigger.click();
    await page.getByRole("banner").getByRole("link", { name: "Commodities" }).first().click();
    await expect(page).toHaveURL(/strategies\/commodities$/);
    await expect(page.getByRole("button", { name: "Strategies menu" })).toHaveAttribute("aria-expanded", "false");
  });

  test("the section dropdown works by keyboard and filters the search", async ({ page }) => {
    await page.goto("/search");
    await page.getByLabel("Search terms").fill("risk");
    const select = page.getByRole("combobox", { name: "Section" });
    await select.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("listbox")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("listbox")).toBeHidden();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("End");
    await page.keyboard.press("Enter");
    await expect(select).toHaveText("Responsibility");
    await page.getByRole("button", { name: "Search", exact: true }).click();
    await expect(page).toHaveURL(/category=Responsibility/);
    await expect(page.getByRole("main").getByRole("heading", { level: 2 })).toContainText("for “risk”");
  });

  test("the contact form validates and never sends anything", async ({ page }) => {
    await page.goto("/contact");
    const sent: string[] = [];
    page.on("request", (r) => r.method() !== "GET" && sent.push(`${r.method()} ${r.url()}`));
    await page.getByRole("button", { name: "Check enquiry" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "Please check" })).toBeFocused();
    await expect(page.getByLabel("Message")).toHaveAttribute("aria-invalid", "true");
    await page.getByLabel("Name").fill("Test Person");
    await page.getByLabel("Email address").fill("test@example.invalid");
    await page.getByRole("combobox", { name: "Subject" }).click();
    await page.getByRole("option", { name: "General enquiry" }).click();
    await page.getByLabel("Message").fill("A made-up test message.");
    await page.getByRole("button", { name: "Check enquiry" }).click();
    await expect(page.getByText("nothing was sent or saved")).toBeVisible();
    expect(sent).toEqual([]);
    expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBeLessThanOrEqual(0);
  });

  test("the investor access button opens the choices, and a choice leads to the sign-in page", async ({ page }) => {
    await page.goto("/about");
    const trigger = page.getByRole("button", { name: "Investor access" });
    await trigger.hover();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const menu = page.locator("#menu-access");
    await expect(menu.getByRole("link")).toHaveCount(4);
    await menu.getByRole("link", { name: /Wealth and individual investors/ }).click();
    await expect(page).toHaveURL(/\/investor-access\?type=wealth/);
    await expect(page.getByRole("tab", { name: "Log in" })).toHaveAttribute("aria-selected", "true");
    await expect(page.getByText("You chose Wealth and individual investors.")).toBeVisible();
    await page.getByRole("tab", { name: "Register" }).click();
    await expect(page.getByRole("tab", { name: "Register" })).toHaveAttribute("aria-selected", "true");
    await expect(page.locator("input[type=password]")).toHaveCount(0);
    for (const input of await page.locator("main input").all()) await expect(input).toBeDisabled();
  });

  test("the phone menu offers the same investor access choices", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/about");
    await page.getByRole("button", { name: "Open navigation" }).click();
    const drawer = page.getByRole("dialog", { name: "Site navigation" });
    await drawer.getByText("Investor access").click();
    await expect(drawer.getByRole("link", { name: /Institutional investors/ })).toBeVisible();
    await drawer.getByRole("link", { name: /Media/ }).click();
    await expect(page).toHaveURL(/\/investor-access\?type=media/);
    await expect(page.getByText("You chose Media.")).toBeVisible();
  });

  test("investor access collects nothing", async ({ page }) => {
    await page.goto("/investor-access");
    await expect(page.locator("input[type=password]")).toHaveCount(0);
    for (const input of await page.locator("main input").all()) await expect(input).toBeDisabled();
  });

  test("contact details, map and social links are present", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.locator("iframe")).toHaveAttribute("src", /google\.com\/maps\?q=155/);
    await expect(page.getByRole("main").getByRole("link", { name: "+27 72 416 6083" }).first()).toHaveAttribute("href", "tel:+27724166083");
    await expect(page.getByRole("contentinfo").getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", /linkedin\.com\/company\/giantfuse/);
    await expect(page.getByRole("img", { name: /Instagram profile link to be confirmed/ })).toBeVisible();
  });

  test("loading screen clears and scrolled content reveals with motion on", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".splash")).toBeHidden({ timeout: 5000 });
    await expect(page.getByRole("heading", { level: 1 })).toContainText("The Age of Possibilities");
    const wordmark = page.locator(".footer-mark");
    await expect(wordmark).toHaveAttribute("data-motion", "out");
    await wordmark.scrollIntoViewIfNeeded();
    await expect(wordmark).toHaveCSS("opacity", "1");
    await page.locator(".metric").first().scrollIntoViewIfNeeded();
    await expect(page.locator(".metric [data-count]").first()).toHaveText("26.9");
  });

  test("the announcement bar and navigation stay pinned while scrolling", async ({ page }) => {
    await page.goto("/");
    await page.mouse.wheel(0, 2500);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(1000);
    await expect(page.getByRole("link", { name: "A long-term investment partner for a changing world." })).toBeInViewport();
    await expect(page.getByRole("navigation", { name: "Main" })).toBeInViewport();
  });

  test("pictures show whole on arrival and only recede as they leave, each in its own way", async ({ page }) => {
    await page.goto("/");
    const cards = page.locator("main li [data-media]");
    const effects = await cards.evaluateAll((all) => all.map((a) => a.getAttribute("data-media")));
    expect(effects.length).toBeGreaterThanOrEqual(4);
    expect(new Set(effects.slice(0, 4)).size).toBe(4);

    // Put the first card at a given height on screen and read how its picture looks.
    const lookAt = (fraction: number) =>
      cards.first().evaluate(async (card, at) => {
        document.documentElement.style.scrollBehavior = "auto";
        scrollTo(0, scrollY + card.getBoundingClientRect().top - innerHeight * at);
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        const style = getComputedStyle(card.querySelector("img")!);
        return `${style.opacity} ${style.clipPath} ${style.transform}`;
      }, fraction);
    // Entering from below, and settled in view: the picture is whole both times.
    const entering = await lookAt(0.97);
    const settled = await lookAt(0.3);
    expect(entering).toBe(settled);
    expect(settled).toMatch(/^1 /);
    // Leaving through the top it recedes, and scrolling back restores it.
    expect(await lookAt(-0.25)).not.toBe(settled);
    expect(await lookAt(0.3)).toBe(settled);
  });

  test("insights stays still: no scroll-driven pictures or reveals", async ({ page }) => {
    await page.goto("/insights");
    const result = await page.evaluate(() => ({
      animated: document.getAnimations().filter((a) => ((a as CSSAnimation).animationName ?? "").startsWith("media-")).length,
      // The page's own content; the shared footer keeps its own reveal and sits outside the Insights layout.
      hidden: document.querySelectorAll('main [data-motion="out"]').length,
    }));
    expect(result).toEqual({ animated: 0, hidden: 0 });
  });

  test("page changes keep working with transitions", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Explore our strategies" }).click();
    await expect(page).toHaveURL(/strategies$/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.goBack();
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Possibilities");
  });

  test("scrollbars are hidden but the page still scrolls", async ({ page }) => {
    await page.goto("/");
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollbarWidth)).toBe("none");
    await page.mouse.wheel(0, 1200);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200);
  });
});

test.describe("mobile", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("drawer opens, navigates, closes and restores focus", async ({ page }) => {
    await page.goto("/");
    const open = page.getByRole("button", { name: "Open navigation" });
    await open.click();
    const drawer = page.getByRole("dialog", { name: "Site navigation" });
    await expect(drawer).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(open).toBeFocused();
    await open.click();
    await drawer.locator("summary", { hasText: "Strategies" }).click();
    await drawer.getByRole("link", { name: "Fixed Income" }).click();
    await expect(page).toHaveURL(/fixed-income$/);
    await expect(drawer).toBeHidden();
  });
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("content, navigation fallback and native dropdown remain usable", async ({ page }) => {
    await page.goto("/search");
    await expect(page.getByRole("combobox", { name: "Section" })).toHaveJSProperty("tagName", "SELECT");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator(".splash")).toBeHidden({ timeout: 5000 });
  });
});

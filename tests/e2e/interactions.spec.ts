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

  test("the contact form validates each stage and never sends anything", async ({ page }) => {
    await page.goto("/contact");
    const sent: string[] = [];
    page.on("request", (r) => r.method() !== "GET" && sent.push(`${r.method()} ${r.url()}`));
    const form = page.getByRole("form", { name: "Send an enquiry" });
    const next = form.getByRole("button", { name: "Continue" });
    const alert = form.getByRole("alert");

    await next.click();
    await expect(alert).toBeFocused();
    await form.getByRole("radio", { name: "Institutional investors" }).check();
    await next.click();

    await next.click();
    await expect(alert).toBeFocused();
    await expect(form.getByLabel("Message")).toHaveAttribute("aria-invalid", "true");
    await form.getByRole("combobox", { name: "Area of interest" }).click();
    await page.getByRole("option", { name: "Fixed Income" }).click();
    await form.getByLabel("Message").fill("A made-up test message.");
    await next.click();

    await form.getByLabel("Name").fill("Test Person");
    await form.getByLabel("Email address").fill("test@example.invalid");
    await next.click();
    await expect(form.getByLabel("Organisation")).toHaveAttribute("aria-invalid", "true");
    await form.getByLabel("Organisation").fill("Example Fund");
    await next.click();

    // Going back to correct something keeps what was typed.
    await expect(form.getByRole("definition").filter({ hasText: "Fixed Income" })).toBeVisible();
    await form.getByRole("button", { name: "Back" }).click();
    await expect(form.getByLabel("Name")).toHaveValue("Test Person");
    await next.click();
    await form.getByRole("button", { name: "Check enquiry" }).click();

    await expect(page.getByText("nothing was sent or saved")).toBeVisible();
    expect(sent).toEqual([]);
    expect(page.url()).not.toContain("?");
    // The only thing this site may store is the cookie-notice choice; the enquiry itself is never kept.
    expect(await page.evaluate(() => [...Object.keys(localStorage), ...Object.keys(sessionStorage)].filter((k) => k !== "gf-consent"))).toEqual([]);
  });

  test("this website has no investor access page, form or entry point of its own", async ({ page }) => {
    const gone = await page.goto("/investor-access");
    expect(gone?.status()).toBe(404);
    await page.goto("/about");
    // Choices appear only once a client-confirmed provider address is configured, which a normal build has not.
    await expect(page.getByRole("button", { name: "Investor access" })).toHaveCount(0);
    await expect(page.locator("input[type=password]")).toHaveCount(0);
  });

  test("contact details, map and social links are present", async ({ page }) => {
    await page.goto("/contact");
    // The map is drawn by the site itself: no third-party frame.
    await expect(page.getByRole("img", { name: /Street map showing 155 West Street/ })).toBeVisible();
    await expect(page.locator("iframe")).toHaveCount(0);
    await expect(page.getByRole("link", { name: /Open in Google Maps/ })).toHaveAttribute("href", /google\.com\/maps\/dir/);
    await expect(page.getByRole("link", { name: /Chat on WhatsApp/ })).toHaveAttribute("href", "https://wa.me/27724166083");
    await expect(page.getByRole("main").getByRole("link", { name: "+27 72 416 6083" }).first()).toHaveAttribute("href", "tel:+27724166083");
    await expect(page.getByRole("contentinfo").getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", /linkedin\.com\/company\/giantfuse/);
    await expect(page.getByRole("contentinfo").getByRole("link", { name: /Instagram/ })).toHaveAttribute("href", "https://www.instagram.com/giantfusecapitalpartners/");
  });

  test.describe("cookie notice", () => {
    test.use({ showConsentNotice: true });
    test("the notice is dismissed once, remembered, and can be reopened", async ({ page }) => {
      await page.goto("/contact");
      const notice = page.getByRole("region", { name: "Cookies and privacy" });
      await expect(notice).toBeVisible();
      await notice.getByRole("button", { name: "Got it" }).click();
      await expect(notice).toBeHidden();
      await page.reload();
      await expect(notice).toBeHidden();
      await page.getByRole("button", { name: "Cookie settings" }).click();
      await expect(notice).toBeVisible();
    });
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

  test("card pictures stay covered until well on screen, then open from the top or the bottom", async ({ page }) => {
    await page.goto("/");
    const cards = page.locator("main li [data-cover]");
    const order = await cards.evaluateAll((all) => all.map((a) => a.getAttribute("data-cover")));
    expect(order.length).toBeGreaterThanOrEqual(4);
    expect(new Set(order.slice(0, 4))).toEqual(new Set(["from-top", "from-bottom"]));

    const card = cards.first();
    // Only a sliver on screen: still covered.
    await card.evaluate((el) => {
      document.documentElement.style.scrollBehavior = "auto";
      scrollTo(0, scrollY + el.getBoundingClientRect().top - innerHeight * 0.92);
    });
    await page.waitForTimeout(400);
    await expect(card).not.toHaveAttribute("data-open");
    await card.scrollIntoViewIfNeeded();
    await page.mouse.wheel(0, 200);
    await expect(card).toHaveAttribute("data-open", "");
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

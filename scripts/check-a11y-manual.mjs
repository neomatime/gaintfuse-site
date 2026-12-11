// Scripted accessibility checks that automated axe does not cover: keyboard order and focus
// visibility, focus not hidden behind the sticky header, target size, menu and dialog keyboard
// behaviour, heading structure, text-spacing resilience and reduced motion.
// Needs a running server (BASE_URL optional). These support, but do not replace, a manual
// screen-reader and assistive-technology review.
import { chromium } from "@playwright/test";

const base = process.env.BASE_URL ?? "http://127.0.0.1:3217";
const browser = await chromium.launch({ channel: "msedge" });
const findings = [];
const note = (area, ok, detail) => findings.push({ area, result: ok ? "pass" : "FAIL", detail });

async function open(route, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options });
  const page = await context.newPage();
  await page.goto(base + route, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200); // loading screen
  return { page, context };
}

// 1. Skip link and focus order on key pages.
for (const route of ["/", "/strategies/multi-strategy", "/contact", "/search"]) {
  const { page, context } = await open(route, { reducedMotion: "reduce" });
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => document.activeElement?.textContent?.trim());
  note(`${route} skip link first`, /skip to main/i.test(first ?? ""), first);
  await page.keyboard.press("Enter");
  const mainFocused = await page.evaluate(() => document.activeElement?.id);
  note(`${route} skip link moves focus to main`, mainFocused === "main", mainFocused);

  // Walk the tab order and check every stop is visible, has a focus indicator and is not hidden by the header.
  await page.goto(base + route, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  const problems = [];
  let stops = 0;
  for (let i = 0; i < 90; i++) {
    await page.keyboard.press("Tab");
    await page.waitForTimeout(40);
    if (await page.evaluate(() => ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName ?? ""))) await page.waitForTimeout(900);
    const info = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const header = document.querySelector(".site-header")?.getBoundingClientRect();
      const name = (el.getAttribute("aria-label") || el.textContent || el.tagName).trim().slice(0, 40);
      const underline = /^(?!0%)\d/.test(cs.backgroundSize) && cs.backgroundImage.includes('gradient');
      const hasRing = underline ||
        (cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== "none");
      const hidden = r.width === 0 || r.height === 0;
      const skip = el.classList.contains('sr-only') || /skip to main/i.test(el.textContent || '');
      const underHeader = !skip && header && r.top < header.bottom - 1 && r.bottom > header.top && !el.closest(".site-header") && r.top < header.bottom - r.height / 2;
      return { name, hasRing, hidden, underHeader: Boolean(underHeader), tag: el.tagName };
    });
    if (!info) break;
    stops++;
    if (info.hidden) problems.push(`zero-size stop: ${info.name}`);
    // A third-party map frame takes focus into its own document; its indicator is not ours to style.
    if (info.tag === "IFRAME") continue;
    if (!info.hasRing) problems.push(`no focus indicator: ${info.name}`);
    if (info.underHeader) problems.push(`hidden under header: ${info.name}`);
  }
  note(`${route} tab order (${stops} stops)`, problems.length === 0, problems.slice(0, 6).join("; ") || "all visible with an indicator");
  await context.close();
}

// 2. Mega menu by keyboard.
{
  const { page, context } = await open("/", { reducedMotion: "reduce" });
  const trigger = page.getByRole("button", { name: "Strategies menu" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(250);
  const expanded = await trigger.getAttribute("aria-expanded");
  note("menu opens with Enter", expanded === "true", `aria-expanded=${expanded}`);
  const inMenu = await page.evaluate(() => Boolean(document.activeElement?.closest("#menu-strategies")));
  note("focus lands on the first link of the open menu", inMenu, String(inMenu));
  await page.keyboard.press("Tab");
  const next = await page.evaluate(() => Boolean(document.activeElement?.closest("#menu-strategies")));
  note("Tab continues through the menu links", next, String(next));
  await page.keyboard.press("Escape");
  const closed = await trigger.getAttribute("aria-expanded");
  const back = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
  note("Escape closes the menu and returns focus to its button", closed === "false" && back === "Strategies menu", `expanded=${closed}, focus=${back}`);
  await context.close();
}

// 3. Mobile drawer: focus trap and Escape.
{
  const { page, context } = await open("/", { viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: "reduce" });
  const opener = page.getByRole("button", { name: "Open navigation" });
  await opener.click();
  await page.waitForTimeout(300);
  let outside = false;
  for (let i = 0; i < 40; i++) {
    await page.keyboard.press("Tab");
    outside ||= await page.evaluate(() => document.activeElement !== document.body && !document.activeElement?.closest("dialog"));
  }
  note("mobile drawer traps focus", !outside, outside ? "focus escaped the dialog" : "focus stayed inside");
  await page.keyboard.press("Escape");
  const open2 = await page.evaluate(() => document.querySelector("dialog.drawer")?.hasAttribute("open"));
  const refocus = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
  note("Escape closes the drawer and returns focus", !open2 && refocus === "Open navigation", `open=${open2}, focus=${refocus}`);
  await context.close();
}

// 4. Target size (WCAG 2.5.8, 24 px) for visible interactive elements, 5 representative pages.
for (const route of ["/", "/strategies/multi-strategy", "/contact", "/insights", "/search"]) {
  const { page, context } = await open(route, { reducedMotion: "reduce" });
  const small = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll("a[href], button, input, select, textarea, summary")) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || el.closest("[hidden], [aria-hidden='true']")) continue;
      // Inline links inside running text are exempt under the spec.
      const inline = cs.display === "inline" && el.closest("p, li");
      if (inline) continue;
      if (r.width < 24 || r.height < 24) out.push(`${(el.getAttribute("aria-label") || el.textContent || el.tagName).trim().slice(0, 30)} ${Math.round(r.width)}x${Math.round(r.height)}`);
    }
    return out;
  });
  note(`${route} targets at least 24x24`, small.length === 0, small.slice(0, 5).join("; ") || "none smaller");
  await context.close();
}

// 5. Structure: one h1, no skipped heading levels, landmarks, images with alt.
for (const route of ["/", "/about", "/strategies/multi-strategy", "/contact", "/insights", "/search", "/responsibility"]) {
  const { page, context } = await open(route, { reducedMotion: "reduce" });
  const s = await page.evaluate(() => {
    const levels = [...document.querySelectorAll("h1, h2, h3, h4, h5, h6")].map((h) => Number(h.tagName[1]));
    const skips = [];
    for (let i = 1; i < levels.length; i++) if (levels[i] - levels[i - 1] > 1) skips.push(`h${levels[i - 1]}>h${levels[i]}`);
    return {
      h1: levels.filter((l) => l === 1).length,
      skips,
      main: document.querySelectorAll("main").length,
      banner: document.querySelectorAll("header, [role=banner]").length,
      nav: document.querySelectorAll("nav").length,
      contentinfo: document.querySelectorAll("footer, [role=contentinfo]").length,
      noAlt: [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length,
      lang: document.documentElement.lang,
      title: document.title.length > 0,
    };
  });
  const ok = s.h1 === 1 && s.skips.length === 0 && s.main === 1 && s.noAlt === 0 && /^en/.test(s.lang) && s.title && s.contentinfo >= 1;
  note(`${route} structure`, ok, `h1=${s.h1}, skipped=${s.skips.join(",") || "none"}, main=${s.main}, nav=${s.nav}, img without alt=${s.noAlt}, lang=${s.lang}`);
  await context.close();
}

// 6. Text spacing (WCAG 1.4.12): apply the minimum spacing overrides and look for clipped text.
for (const route of ["/", "/strategies/multi-strategy", "/contact"]) {
  const { page, context } = await open(route, { reducedMotion: "reduce" });
  await page.addStyleTag({
    content: "* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }",
  });
  await page.waitForTimeout(300);
  const clipped = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll("h1, h2, h3, p, a, button, li, label, span")) {
      const cs = getComputedStyle(el);
      if (cs.overflow === "visible" && cs.overflowX === "visible") continue;
      if (el.closest(".film-stage") || el.classList.contains("sr-only") || /sr-only|opens in a new/i.test(el.className)) continue;
      if (cs.position === "absolute" && el.clientWidth <= 1) continue;
      if (el.scrollHeight > el.clientHeight + 2 && el.clientHeight > 0 && /hidden|clip/.test(cs.overflowY)) out.push((el.textContent || "").trim().slice(0, 30));
    }
    return out;
  });
  const sideways = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  note(`${route} text spacing overrides`, clipped.length === 0 && !sideways, clipped.slice(0, 4).join("; ") || (sideways ? "horizontal overflow" : "no clipped text"));
  await context.close();
}

// 7. 200% and 400% zoom equivalents: reflow at 640 and 320 CSS px.
for (const width of [640, 320]) {
  for (const route of ["/", "/strategies/multi-strategy", "/contact"]) {
    const { page, context } = await open(route, { viewport: { width, height: 700 }, reducedMotion: "reduce" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    note(`${route} reflow at ${width}px`, overflow <= 1, `overflow ${overflow}px`);
    await context.close();
  }
}

// 8. Reduced motion: nothing pinned, nothing moving.
{
  const { page, context } = await open("/", { reducedMotion: "reduce" });
  const r = await page.evaluate(() => ({
    pinned: getComputedStyle(document.querySelector(".home-pin")).position,
    animations: document.getAnimations().filter((a) => a.playState === "running").length,
    ticker: getComputedStyle(document.querySelector(".ticker-fixed")).display,
    splash: document.querySelector(".splash") ? getComputedStyle(document.querySelector(".splash")).display : "none",
  }));
  note("reduced motion: no pinning or running animation", r.pinned !== "sticky" && r.animations === 0 && r.splash === "none", JSON.stringify(r));
  await context.close();
}

await browser.close();
const width = Math.max(...findings.map((f) => f.area.length));
for (const f of findings) console.log(`${f.result.padEnd(4)}  ${f.area.padEnd(width)}  ${f.detail}`);
const failed = findings.filter((f) => f.result === "FAIL").length;
console.log(`\n${findings.length - failed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);

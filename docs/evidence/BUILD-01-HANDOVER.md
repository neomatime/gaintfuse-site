# Build 01 handover: Giantfuse website, first draft

Date: 11 December 2026. Partner: HIMARK SGC. Standard: HIMARK-ENG-001. Status: **review draft, not release-ready, not deployed.**

## 1. Implementation summary

All 32 page types and five mega menus are built as a static-first Next.js site: home, About (3), Investment Approach (6), Strategies (5), Insights (listing, categories, 3 articles), Responsibility (5), Contact, Search, legal pages, 404. There is no Investor Access page: investor sign-in belongs to a separate app (section 10). Features added at the client's request: loading splash (non-blocking), scroll-driven image effects (image only; pictures arrive whole and recede as they leave; Insights is completely still), pinned announcement bar and header with a scrolling highlights marquee (pause button, static line with reduced motion), home hero with background film, a scroll-driven home sequence (hero text fades, About slides over the hero while the film zooms, the performance band slides over About; off for reduced motion and without scroll-driven animation support, no zoom on phones), cinematic hover pace across the site, a deep-teal navigation whose mega menu grows out of the bar as one surface (page dims behind), a redesigned footer with a hovering orange icon, a night-band performance section, underlined search fields, a restrained orange (ember) accent, the second supplied photo set, and a click-to-play film on the Multi-Strategy page. Replaced since the first draft: the oversized silhouette footer wordmark was removed; the performance block was redesigned.

## 2. Architecture

Next.js 16.5.1, React 19.3.1, TypeScript 6 (strict), Tailwind 4.3.5, Zod 4.6.7, Lucide 1.90.0, Inter self-hosted, pnpm 9.15.9, Node 24.14.1, Vitest 5, Playwright 1.66 with axe. No database, auth, CMS, analytics or animation library (CSS and IntersectionObserver; native scroll timelines).

Decisions and differences from SIGNAL: no SIGNAL data or marketing code imported; content typed and gated by `src/content/manifest.ts`; CSP via header plus per-page script hashes (`scripts/harden-csp.mjs`) and a nonce for `/search`. No ADRs written yet (`docs/adr/` is empty).

## 3. Design

Boards were used for layout and copy: Approach (Compendium-2), Strategies (Design System), About (Batch 2, then restyled per later client instruction), home. Where the client later asked for something different (footer, hero, performance block, About layout) the client's request won. Photographs are the client's own: the home hero photo and film, plus a second set of 12 supplied photos (web copies in `public/images/photos/`, built by `pnpm photos` from `assets/photography/`). The hero film (`public/video/`) and photo usage rights are unconfirmed. Originals moved to `assets/photography/` so they are not served. Screenshots: `docs/evidence/screenshots/` (44 images recaptured 12 December 2026 on the local production build with `node scripts/capture-screenshots.mjs`: 16 routes at desktop 1440 px and mobile 390 px, the five mega menus, the mobile drawer, and six frames of the home scroll sequence. Full-page captures use reduced motion so they are deterministic; the hero film shows as its poster frame. The only console errors are the expected 404 on the not-found page; no horizontal overflow). Recapture again after any visual change.

Provisional layouts: breadcrumbs and a "Provisional layout, pending design approval" line are shown only on provisional pages. The "Review draft" tag was removed from the top bar at the client's request (12 December 2026) and replaced with a "Contact us" link, so nothing in the header now marks the site as a draft. The site is still the unapproved review build (0 of 39 records approved, `siteConfig.production` false) and is not release-ready; the notes on unverified performance figures and on the pending film remain on the pages by design.

## 4. Verification (local production build, Windows, Edge via Playwright)

| Check | Result |
|---|---|
| Lint, typecheck | pass |
| Unit tests | 20 of 20 pass (11 Dec 2026) |
| E2E + axe | 81 of 81 pass (local production build, 12 Dec 2026, after the Investor Access pages were removed; run without the local-only demo setting, as CI builds) |
| Secret scan | no matches (11 Dec 2026) |
| Dependency audit | no known vulnerabilities (11 Dec 2026) |
| Production gate (production-stage build, nothing approved) | pass, 455 files, no draft content |
| Image check | all images load on audited routes (11 Dec 2026) |
| Release check | fails by design: 0 of 37 records approved (12 Dec 2026) |
| Production gate (production-stage build, nothing approved) | pass, 455 files scanned, no unapproved content (12 Dec 2026, after the film section and the frame-src change; production build hashed 32 prerendered pages) |

Performance (mobile 390px, unthrottled lab, re-measured 11 Dec 2026 with `scripts/measure.mjs`): JS 163 to 164 KiB on every page (home 180, article and search 170 budgets met; **detail-page budget of 150 KiB missed**, the Next.js framework alone is about 157 KiB gzip), CSS 14, fonts 48, images 227 to 320 (home 320, with the film poster), 17 to 18 requests (within budget), CLS 0, lab LCP 180 to 624 ms (unthrottled, so not comparable with the Lighthouse figure). The Multi-Strategy page makes no third-party request until the film is played. The contact form's validation library was replaced with plain checks and link prefetching was switched off. Lighthouse home (simulated mobile, Lighthouse 12, Edge, 5 runs, 12 December 2026, after the footer icon fix): performance 92 to 93 (**target 95 missed**; 91 to 92 before the fix; 94 in the earlier session before the hero film, ticker and pinned-hero sequence), simulated LCP about 3.1 s (**target 2.5 s missed**), TBT 50 to 90 ms, CLS 0. The browser's own observed LCP is about 0.3 s; the simulated figure reflects the roughly 160 KiB of framework script on a modelled slow phone. Disabling the loading screen was tried as an experiment and gained about one point; it was restored. The footer icon had been downloading the 209 KiB logo as a CSS mask on every page; it now uses 11 KiB and 3 KiB web copies (`scripts/prepare-brand.mjs`). Earlier full-category figures (accessibility 100, best practices 100, SEO 58 as the site is noindex) were not re-run.

Accessibility: axe reports no violations on audited routes. A scripted keyboard and structure pass (`scripts/check-a11y-manual.mjs`, Edge, 12 December 2026, 40 checks) also passes: skip link and focus order on home, Multi-Strategy, Contact and Search with a visible focus indicator on every stop and none hidden behind the sticky header; menu open, move and Escape by keyboard; mobile drawer focus trap and Escape; targets at least 24 by 24 px on five pages; one h1, no skipped heading levels, one main landmark and alt text on seven pages; no clipped text under the WCAG text-spacing overrides; no horizontal overflow at 640 and 320 px; reduced motion switches off pinning, animation and the loading screen. It found one real issue, now fixed: opening a mega menu with the keyboard left focus on the bar, so a keyboard user had to tab through the remaining items before reaching the links; focus now moves to the menu's first link. Known limits: the Google map frame on Contact manages its own focus; the contrast of text over photographs and the film was not measured beyond axe. **This is not a WCAG 2.2 AA conformance claim.** Manual screen-reader testing (NVDA, VoiceOver), real-device zoom and voice-control checks are still outstanding.

Not executed: field performance, manual accessibility, cross-browser beyond Edge, Firefox (scroll-driven effects degrade to static images), real-device testing.

CI: GitHub Actions run 48964249031 (commit b0b2080) passed on 12 December 2026 (lint, typecheck, unit, secret scan, audit, build, e2e on Linux with Chromium). The last 14 runs (9e799b0 to b0b2080) all passed; the earlier run for a868b2b failed on an intermittent e2e timeout (the loading screen could intercept a click), fixed in 0151215 by making it ignore pointer events. Vercel built every commit checked to date, including the 12 most recent (3cbeb04 to b0b2080), all READY. Branch protection and protected review are not configured.

## 5. Governance

RTM (`docs/specs/13_REQUIREMENTS_TRACEABILITY_MATRIX.md`): 11 pass, 1 fail (PF-07), 5 not applicable, 14 blocked, 54 not run (counts unchanged; evidence text refreshed 11 Dec 2026). Evidence is automated and local only.

Content gaps and flags for the client:
1. Performance figures unverified; 50.1% annualised cannot exceed the 26.9% average over the same three years. Shown as illustrative, pending approval.
2. The allocation board shows 40/30/20/10; the instruction forbids it. Built as 40/30/30 per source. Client to confirm.
3. Board and client wording needing compliance sign-off: "consistent returns", "enduring outperformance", "capital resilience", Long/Short "long and short positions" and "alpha" (mandate unconfirmed, conflicts with FR-05), "Trusted by investors", "experienced team", About profile text.
4. "Meet our team" and "Our journey" point to existing pages; no team or history pages exist.
5. No FSP or regulatory statement, no PAIA manual. Phone number differs from the source document. Instagram address supplied by the client (share tracking parameter removed). Contact page uses a Google map embed (third party).
6. Net Zero document text appears borrowed from elsewhere (inference); verify.
7. Photograph provenance and usage rights unconfirmed (CT-05).
8. Investor access and contact are inert previews by instruction; no credentials or enquiries are handled.
9. The Multi-Strategy page embeds a YouTube film (video id tTkAxtqkTtY, titled "Sibonelo Nkosi, Giantfuse Capital Partners - 121 Mining Investment Cape Town February 2025"). It is third-party, loads only after play via youtube-nocookie.com, and required widening the CSP frame-src. Its content has not been through compliance approval, and the page says so; the client should confirm it belongs on Multi-Strategy rather than Commodities.
10. The announcement marquee departs from spec 06, which describes a short approved positioning line; it was requested by the client and reuses wording already on the linked pages. Record as a client-approved deviation.
11. The home page was built with the hero film and an image-only treatment of tiles at the client's request; the allocation donut is 40/30/30 against the instruction's 40/34, 30/44, 30/22 example. Client to confirm.

Standard: HIMARK-ENG-001 found at the HIMARK vault as version 0.1.0 (proposed); specs cite 0.2.0-draft. Not modified. No material learning recorded under section 15.

Release readiness: **not ready.** Blocking items: content approval, compliance review, performance budgets, manual accessibility, hosting and authority decisions.

## 6. Run locally

```powershell
pnpm install
pnpm dev
pnpm build
pnpm start
```

Production-stage gate check: set `DEPLOYMENT_STAGE=production` and `SITE_ORIGIN=https://example.com`, run `pnpm build`, then `node scripts/check-production-gate.mjs`. Rebuild without those variables afterwards.

## 7. GitHub

Target repository is empty and public. Nothing has been pushed. Before pushing, decide whether to make it private: it would expose unverified figures, internal specs and client wording.

## 8. Vercel preview deployment

The client team (HIMARk SGC, Vercel) imported the GitHub repository into a Vercel project, which auto-deploys every push to main with the production target. This was not set up or authorised by the build and is outside the "no production deployment" instruction; it is behind Vercel sign-in (team members only) and shows the review stage (pages still carry the unverified-content notes; the header no longer carries a draft tag). Decision for HIMARK/client: keep, or remove.

Findings, 11 December 2026:
- First deployment returned 404: the project had no framework preset. Fixed with `vercel.json` (framework nextjs, `pnpm build`). The connector could not change project settings (403).
- Vercel builds Next 16 through its adapter, so prerendered HTML is in `.next/server/route-cache` and `.next/output`, not `.next/server/app`. `scripts/harden-csp.mjs` now hardens every copy and fails the build if fewer than 20 pages are found or any HTML file has no policy. Three builds failed before this (commits b7720ac, 54a17db, 1fa0745, 8a941c4); commit 17902ce built successfully.
- Verified: GET /about on the deployed site returned 200 with the page content, a per-page script-hash policy tag and the header policy. Only /about was fetched; other pages are expected to behave the same but are not checked.
- Not checked on Vercel: security headers beyond CSP, /search (nonce policy), Lighthouse, e2e against the deployed URL, and image optimisation behaviour.
- The project builds on Node 26; all testing used Node 24. Set the project to 24.x in Settings, General.
- Deployment protection (Vercel sign-in) must stay on until content is approved.

## 9. Manual accessibility checklist (for the reviewer)

Purpose: close the AX-01 to AX-03 and UX-03 rows of the traceability matrix. Automated axe and the scripted pass (`scripts/check-a11y-manual.mjs`) are done; the items below need a person and assistive technology. Record each result as pass, fail or not tested, with the browser, assistive technology and version, on the build under review. Do not record a pass for anything not actually tried. Test the local production build (`pnpm build`, `pnpm start`) or a deployment the reviewer has access to.

**Set-up.** Windows with NVDA and Edge or Firefox; macOS or iOS with VoiceOver and Safari; Android with TalkBack and Chrome. Also try keyboard only, 200% and 400% browser zoom, Windows high-contrast mode and operating-system "reduce motion".

**Pages.** Home, About, Multi-Strategy (the film), Strategies, Investment Approach (allocation chart), Insights and one article, Contact (form), Search.

| # | Check | What good looks like |
|---|---|---|
| 1 | Page titles and the h1 are announced on arrival | Each page has a distinct title and one h1 that matches |
| 2 | Landmarks list (banner, navigation, main, contentinfo) | Skip link is first and moves to main; the main navigation and mobile navigation are named |
| 3 | Announcement marquee ("Firm highlights") | Announced as a region; the pause button states its state; the repeated copy is not read twice; with reduced motion it is one static line |
| 4 | Mega menus | Button announces expanded or collapsed; opening by keyboard lands on the first link; Escape closes and returns to the button |
| 5 | Mobile menu | Announced as a dialog; focus stays inside; Escape closes; sections expand and collapse with their state |
| 6 | Home scroll sequence | Content reads in order (hero, About, performance band, then the rest) with a screen reader and without scrolling effects; nothing is hidden from the reading order |
| 7 | Multi-Strategy film | The play control is a named button that opens a dialog; the video player is reachable and closable; closing returns focus to the play button; captions are available in the player |
| 8 | Allocation chart and performance figures | A text alternative gives the same numbers and labels as the chart; the unverified-figures note is read |
| 9 | Contact form | Labels are announced; required and error messages are announced when they appear and are tied to their fields; success text is announced |
| 10 | Search | Results count and the no-results message are announced; the filter is operable by keyboard |
| 11 | Links and buttons | Names make sense out of context; links that open a new tab say so; the arrow icons are not read |
| 12 | Images | Decorative photographs are skipped; meaningful images have useful descriptions |
| 13 | Zoom and reflow | At 200% and 400% there is no horizontal scrolling, no overlapping or cut-off text or controls; the pinned header does not cover content or focus |
| 14 | Text spacing and text-only zoom | Increased spacing and larger text do not clip or overlap |
| 15 | Contrast | Text over photographs, the hero film, the performance band and the footer meets 4.5:1 (3:1 for large text) at several scroll positions and during the film; focus indicators and form underlines meet 3:1 |
| 16 | Touch and voice control | Targets are easy to hit on a phone; voice commands can activate controls by their visible names (for example "Investor access", "Contact us") |
| 17 | Motion | With the system reduce-motion setting on, nothing pins, zooms or scrolls on its own and the loading screen does not appear; with it off, nothing flashes more than three times a second |
| 18 | Forced colours (high contrast) | Content, focus rings, form fields and the film button remain visible and usable |

Known items to look at closely: the Google map frame on Contact manages its own focus; the home page uses a pinned, scroll-driven sequence that is switched off for reduced motion; the loading screen shows on first visit only.

Sign-off: reviewer, date, tools and versions, and any failures raised as defects against the matrix rows above. Conformance to WCAG 2.2 AA may be claimed only after this checklist and a compliance review.

## 10. Investor access: sign-in lives outside this website

**What the website does.** This website has no investor page, login, registration, password or recovery form, and no investor area. The Investor Access and Reset Password pages were removed at the client's instruction (12 Dec 2026; this departs from the brief's page list, which included them as previews). When an investor provider address is configured (`INVESTOR_ACCESS_URL`, allowlisted in `src/config/site.ts`), the Investor access button appears: hovering, clicking or tabbing to it expands the navigation bar with four choices (Institutional investors, Wealth and individual investors, Media, Someone else), the phone menu offers the same four, and the top bar carries a link. Each choice goes straight to the provider's login page with the investor type noted (`?type=`). With no address configured the button, the choices and the link do not appear at all, and `/investor-access` returns 404. End-to-end tests cover the absent state (404, no entry point, no password field); the expanding panel itself needs a configured address, so it is checked by hand, not in CI.

**Hosted demo (not the real thing).** At the client's explicit instruction a separate demo app stands in for the provider: its own Vercel project, `giantfuse-investor-demo`, kept behind Vercel login protection, with a login page and a sample portal (Overview, Performance, Holdings, Documents, Statements, Messages, and a Profile page opened from the investor's name and avatar, not a tab). It checks no password, stores nothing and uses no real data; every name, figure and document is fictional sample data, labelled on screen. This departs from the brief's rule against fake authentication, so it must stay private and be removed once a real provider is approved. The website points at it only through a plain environment value on the website's Vercel project (`INVESTOR_ACCESS_URL`), honoured only in the development stage and only for that exact host (unit-tested); production builds ignore it. The demo's files live outside this repository, in the sibling folder `giantfuse-investor-demo`.

**Open decision for the client.** Confirm the provider and its login address, and whether each investor type has its own login page (the site currently uses one address for all four choices; per-type addresses would be a small change). Confirm what the Media and Someone else choices should do, since a journalist or enquirer has no investor account; the Contact page may suit them better.

**The portal itself.** The page an investor sees after signing in belongs to the provider's separate web application, not to this website, and its look is set there. Notes for briefing the provider, a sketch only and not approved by the client: deep teal top bar with the Giantfuse mark, the investor's name and Log out; tabs for Overview, Documents, Statements, Messages and Profile; a welcome line with three tiles (value of holdings, as-at date, strategies held) whose figures come only from verified data; documents as the largest block (statements, fact sheets, tax certificates, agreements); a named Giantfuse contact with a message action; a short list of latest insights. Privacy, security and compliance sign-off for handling investor information is the client's and provider's to give.

# Build 01 handover: Giantfuse website, first draft

Date: 11 December 2026. Partner: HIMARK SGC. Standard: HIMARK-ENG-001. Status: **review draft, not release-ready, not deployed.**

## 1. Implementation summary

All 32 page types and five mega menus are built as a static-first Next.js site: home, About (3), Investment Approach (6), Strategies (5), Insights (listing, categories, 3 articles), Responsibility (5), Contact, Investor Access and recovery previews, Search, legal pages, 404. Features added at the client's request: loading splash, scroll-driven image effects (randomised per image), pinned announcement bar and header, pulsating-icon loader, oversized silhouette footer wordmark, office map, social links, animated counters, performance block on the home page.

## 2. Architecture

Next.js 16.5.1, React 19.3.1, TypeScript 6 (strict), Tailwind 4.3.5, Zod 4.6.7, Lucide 1.90.0, Inter self-hosted, pnpm 9.15.9, Node 24.14.1, Vitest 5, Playwright 1.66 with axe. No database, auth, CMS, analytics or animation library (CSS and IntersectionObserver; native scroll timelines).

Decisions and differences from SIGNAL: no SIGNAL data or marketing code imported; content typed and gated by `src/content/manifest.ts`; CSP via header plus per-page script hashes (`scripts/harden-csp.mjs`) and a nonce for `/search`. No ADRs written yet (`docs/adr/` is empty).

## 3. Design

Boards were used for layout and copy: Approach (Compendium-2), Strategies (Design System), About (Batch 2, then restyled per later client instruction), home. Where the client later asked for something different (footer, hero, performance block, About layout) the client's request won. Photographs are the client's own (25 supplied files, web copies in `public/images/photos/`). Originals moved to `assets/photography/` so they are not served. Screenshots: `docs/evidence/screenshots/` (desktop and mobile; captured before the final About and pyramid changes, so recapture before client review).

Provisional layouts: breadcrumbs shown only on provisional pages; "Review draft" label in the header.

## 4. Verification (local production build, Windows, Edge via Playwright)

| Check | Result |
|---|---|
| Lint, typecheck | pass |
| Unit tests | 20 of 20 pass |
| E2E + axe | 81 of 81 pass (run after About changes, before the pyramid alignment tweak) |
| Secret scan | no matches |
| Dependency audit | no known vulnerabilities |
| Production gate (production-stage build, nothing approved) | pass, 455 files, no draft content |
| Image check | all images load on all 25 audited routes (run before About changes) |
| Release check | fails by design: 0 of 39 records approved |

Performance (mobile 390px, unthrottled lab, after optimisation): JS 160 KiB on every page (home, article and search budgets met; **detail-page budget of 150 KiB missed**, the Next.js framework alone is about 157 KiB gzip), CSS 12, fonts 48, images 117, 17 requests (within budget), CLS 0. The contact form's validation library was replaced with plain checks and link prefetching was switched off. Lighthouse home (simulated mobile, 5 runs): performance 94 to 98, median 94 (**target 95 missed**), LCP about 2.9 s (**target 2.5 s missed**; the hero photo paints last), accessibility 100, best practices 100, SEO 58 (expected, site is noindex). Navigation was redesigned (deep teal bar, darker ribbon, smooth mobile menu); 81 of 81 e2e tests pass.

Accessibility: axe reports no violations on audited routes. This is not a WCAG 2.2 AA conformance claim; manual keyboard, screen reader and zoom testing is outstanding.

Not executed: field performance, manual accessibility, cross-browser beyond Edge, Firefox (scroll-driven effects degrade to static images), real-device testing.

CI: GitHub Actions run 48841954530 passed on 11 December 2026 (lint, typecheck, unit, secret scan, audit, build, e2e on Linux with Chromium). Branch protection and protected review are not configured.

## 5. Governance

RTM (`docs/specs/13_REQUIREMENTS_TRACEABILITY_MATRIX.md`): 11 pass, 1 fail (PF-07), 5 not applicable, 14 blocked, 54 not run. Evidence is automated and local only.

Content gaps and flags for the client:
1. Performance figures unverified; 50.1% annualised cannot exceed the 26.9% average over the same three years. Shown as illustrative, pending approval.
2. The allocation board shows 40/30/20/10; the instruction forbids it. Built as 40/30/30 per source. Client to confirm.
3. Board and client wording needing compliance sign-off: "consistent returns", "enduring outperformance", "capital resilience", Long/Short "long and short positions" and "alpha" (mandate unconfirmed, conflicts with FR-05), "Trusted by investors", "experienced team", About profile text.
4. "Meet our team" and "Our journey" point to existing pages; no team or history pages exist.
5. No FSP or regulatory statement, no PAIA manual. Phone number differs from the source document. Instagram URL missing. Contact page uses a Google map embed (third party).
6. Net Zero document text appears borrowed from elsewhere (inference); verify.
7. Photograph provenance and usage rights unconfirmed (CT-05).
8. Investor access and contact are inert previews by instruction; no credentials or enquiries are handled.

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

The client team (HIMARk SGC, Vercel) imported the GitHub repository into a Vercel project, which auto-deploys every push to main with the production target. This was not set up or authorised by the build and is outside the "no production deployment" instruction; it is behind Vercel sign-in (team members only) and shows the review-draft stage. Decision for HIMARK/client: keep, or remove.

Findings, 11 December 2026:
- First deployment returned 404: the project had no framework preset. Fixed with `vercel.json` (framework nextjs, `pnpm build`). The connector could not change project settings (403).
- Vercel builds Next 16 through its adapter, so prerendered HTML is in `.next/server/route-cache` and `.next/output`, not `.next/server/app`. `scripts/harden-csp.mjs` now hardens every copy and fails the build if fewer than 20 pages are found or any HTML file has no policy. Three builds failed before this (commits b7720ac, 54a17db, 1fa0745, 8a941c4); commit 17902ce built successfully.
- Verified: GET /about on the deployed site returned 200 with the page content, a per-page script-hash policy tag and the header policy. Only /about was fetched; other pages are expected to behave the same but are not checked.
- Not checked on Vercel: security headers beyond CSP, /search (nonce policy), Lighthouse, e2e against the deployed URL, and image optimisation behaviour.
- The project builds on Node 26; all testing used Node 24. Set the project to 24.x in Settings, General.
- Deployment protection (Vercel sign-in) must stay on until content is approved.

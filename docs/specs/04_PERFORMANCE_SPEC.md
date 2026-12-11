# Performance engineering specification | Giantfuse website

**ID:** GCP-PERF-001 · **Version:** 0.1 draft · **Date:** 11 December 2026 · **Owner:** HIMARK Engineering / QA (proposed)  
**Baseline:** HIMARK-ENG-001 v0.2.0-draft §§4–9,12–14,27. Targets below are proposed or cited reference thresholds, not measured results. Preserve security and content accuracy before speed.

## 1. Critical journeys and workload

| Journey | Path / workload | Importance / test |
|---|---|---|
| First home visit | `/`, hero image, header, primary CTA; cold + warm cache | LCP/CLS/INP; mobile mid-tier, desktop; filmstrip and asset waterfall |
| Explore strategies | home → mega menu → overview → strategy detail | Local menu feedback, transition, focus, image load; keyboard and touch |
| Research | listing → category → article, search → result | Bounded approved index, query response, article readability; empty and withdrawn records |
| Contact / investor access | home/footer → contact, approved official destination | No external calls in preview, visible feedback; separate conditional form completion from external provider response |
| Net zero / allocation | dated chart and textual equivalent | Chart no layout shift; low JS, no unverified numbers |
| Deploy / withdrawal | new cleared content and emergency removal | Correct cache invalidation; no stale disallowed assets or index entries |

Expected real traffic, peak concurrent users, region distribution, publishing cadence, dataset growth and operating budget: TBD with client. Do not claim a capacity SLA. For a **provisional staging exercise only**, propose 10 virtual users steady for 10 min, 50 virtual users for a 5 min burst, synthetic read mix 60% home/strategy/approach, 25% insights/responsibility, 10% search, 5% contact/access routes (no live sends). Client-side search tested in browser separately. Replace with approved profile before production capacity sign-off. Document actual request rates/think times, cold/warm ratios and sample count; no production load testing without explicit authorisation. Record fixture size, proposed initial test 50 and growth 500 approved synthetic articles; not a prediction of real publishing volume. Use mid-tier Android/Chrome or representative emulation, iOS Safari, desktop Chrome/Edge/Safari; target Johannesburg/South Africa measurement locations, throttled 4G-like profile (record exact latency/bandwidth/CPU), ordinary broadband and slow network. Hosting region and origin/database distance TBD; test from target geography, do not infer low latency from CDN branding.

## 2. User-experience objectives

Published good Core Web Vitals thresholds from HIMARK reference [R03]: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, p75 of eligible real-world page experiences. Segment mobile/desktop and key routes when sufficient field traffic exists. Lab Lighthouse is a diagnostic, not evidence of field p75; INP requires actual interactions. Proposed internal target Lighthouse performance ≥95 for home and representative static routes (mobile lab, median of five comparable runs; report all runs). It is a stretch target, not a universal release guarantee. Accessibility verification separately; no score-only pass.

| ID | Metric / target | Boundary / measurement |
|---|---|---|
| PF-01 | LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 (field p75) | Real eligible visits with privacy-approved RUM; until field sample available report `not_run`/insufficient and staging lab proxy separately |
| PF-02 | Menu/button/input feedback p95 ≤100 ms (PERF-001) | Input → visible acknowledgement, not remote completion; measure desktop/mobile interactions |
| PF-03 | Warm cached authorised navigation p95 ≤200 ms (PERF-002) where applicable; uncached routine page p95 ≤1 s (PERF-007) | Action → primary usable content; distinguish warm, cold, slow network; never count skeleton as completion |
| PF-04 | Search p95 ≤500 ms (PERF-006) | Submission → usable results, report debounce/index load separately; test growth fixture and malformed input |
| PF-05 | Routine read API p95 ≤300 ms, write p95 ≤500 ms, DB execution p95 ≤100 ms (PERF-003–005) **conditional** | If live service approved, app ingress → completed response/durable commit; DB execution separate pool wait/transfer; measure external delivery separately |
| PF-06 | Routine technical success ≥99.9% (PERF-010); p99 ≤2× relevant p95 limit (PERF-011) | Eligible operations agreed workload/window, report errors/timeouts separately; small samples not evidence of availability SLA |
| PF-07 | Meet route budgets below; Lighthouse diagnostic target ≥95 | CI build sizes, network waterfall, mobile lab five runs; approved exception for justified deviation |
| PF-08 | Smooth and accessible motion; target 60 Hz frame budget ~16.7 ms on supported devices where practical; no mandatory animation | Profile frame time, long tasks, dropped frames, input blocking; reduced motion still fully functional |
| PF-09 | Cache invalidation and content withdrawal verified; no unapproved/private content | Versioned release, cache purge, sitemap/search/browser checks; measure time to removal against approved SLO (TBD) |

Dashboard and background-job acknowledgement targets are not applicable to the static initial release; reassess PERF-008/009 if actual jobs or dashboards are separately approved. Record p50/p95/p99 and counts for internal latency metrics, errors and timeouts as failures; no fabricated results or excluding cold starts. Do not add component percentiles as end-to-end latency.

## 3. Proposed route budgets (compressed transfer, first visit)

These are product-specific planning budgets to verify and refine against approved imagery and actual build; separate framework/vendor and route-specific costs in CI reports.

| Asset / work | Home | Typical detail | Article/search |
|---|---:|---:|---:|
| Initial JS including framework | ≤180 KiB | ≤150 KiB | ≤170 KiB; search index budget separate |
| Initial CSS | ≤50 KiB | ≤50 KiB | ≤50 KiB |
| LCP hero image mobile | ≤200 KiB | ≤180 KiB | ≤180 KiB (if needed) |
| LCP hero image desktop | ≤350 KiB | ≤300 KiB | ≤300 KiB (if needed) |
| Above-fold total imagery mobile | ≤350 KiB | ≤300 KiB | ≤250 KiB |
| Initial font files | ≤100 KiB total | ≤100 KiB | ≤100 KiB |
| Initial requests | ≤25 | ≤20 | ≤25 |
| Public search index | lazy-loaded; ≤150 KiB compressed initial index, chunk if exceeded | same | same |

Budget excludes deferred below-fold media and third-party requests (off by default); report full transfer separately. No arbitrary compression that makes logos/chart text unreadable. Measure actual device/network. Conditional form request body ≤8 KiB; bounded response <4 KiB excluding headers, no file upload. DB/API query counts TBD only if approved; avoid N+1 and excessive payload. Limit JS hydration to interactive islands; no full site animation engine if CSS sufficient.

## 4. Optimisation plan

- Build static routes and approved articles; use shared layout and CDN versioned assets. Eliminate unnecessary API/database calls. Preload only true LCP image and essential font; responsive `sizes`, explicit width/height or ratio; AVIF/WebP where visually acceptable; lazily load below-fold images. Never ship raw design boards, source documents or large unapproved image files.
- Use local licensed fonts/subsets, avoid excessive weights, use sensible fallback metrics and font swap. Avoid blocking third-party scripts and video/autoplay hero backgrounds. Route-specific components and optional animation/chart modules loaded on demand. Prefer SVG/CSS charts with textual tables over full charting dependency. No scroll hijack, excessive parallax, continuous motion or client-side rendering of static paragraphs.
- Cache public immutable assets and approved content by version. Do not cache conditional personal responses or preview content publicly; preserve invalidation and withdrawal correctness. No speculative Redis/CDN layer beyond host defaults, no unbounded prefetch. Optimise actual measured bottlenecks.
- Limit local search index/queries and results; avoid expensive regex. If growth exceeds budgets, test chunking or server search via ADR; do not adopt external search without need. If conditional form enabled, finite deadline, rate limit, idempotency and no uncontrolled retries; report receipt vs provider completion accurately.

## 5. Measurement and release evidence

Use repository scripts and verified tools after implementation: Lighthouse CI or equivalent lab profile, Playwright browser timings/trace, browser performance profiler, bundle analyser, actual compressed network transfers, axe and manual interaction checks. Run five repeated lab runs per selected route/device/cache condition, record all results/median, and actual interaction samples sufficient to interpret percentiles; label small-N results provisional. Stage load profile per §1; add an authorised bounded stress/spike and recovery exercise and a proposed 60-minute staging soak (approve workload and abort thresholds first) to detect resource growth, degradation and error spikes. Establish an equivalent prior baseline when one exists; proposed regression alert >10% deterioration in p95 for a critical journey, confirm repeatability/noise and agree final threshold before release; absolute target breach is independently a failure. No production load test. Record cache key dimensions, owner, access scope, TTL/freshness, invalidation events and failure behaviour per cache; final TTL/withdrawal objective pending client approval. Do not serve stale withdrawn content. Use real-user field metrics only with approved privacy/retention and sufficient sample. Report environment, commit, dependency versions, geography, device, network, data size, cache state, duration/warmup, sample count, p50/p75/p95/p99 as relevant, errors, payload/requests, cost and limitations. Compare like with like before/after. Diagnose trace/waterfall first; do not weaken authentication, authorisation, validation, CSP or privacy to pass.

| Evidence | Acceptance state |
|---|---|
| Initial build, bundle budgets and lab results | not_run — no code |
| Browser interactions, reduced motion and accessibility | not_run — no code |
| Staging load and geographic measurements | not_run — profile/hosting approval needed |
| Field CWV, error SLO and operational availability | not_run — no traffic/production approval |
| Conditional live API/DB and provider reliability | not applicable to P0; reassess if authorised |

Owner approves workload, budget exceptions, availability target, resource/cost caps, withdrawal SLO and production RTO/RPO before release. Performance evidence and exceptions recorded in 11–14. Any missed target triggers TRACE diagnosis and approved remediation/exception; never claim speed improvement without measured comparison.

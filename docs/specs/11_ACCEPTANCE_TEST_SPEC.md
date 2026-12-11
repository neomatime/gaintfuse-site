# Functional acceptance, QA and verification specification

**ID:** GCP-QA-001 · **Version:** 0.1 draft · **Date:** 11 December 2026 · **Owner:** HIMARK QA / Client acceptance owner (proposed)  
Based on SIGNAL HIVE-2546 and HIVE-2547 draft model: each requirement has a corresponding `AT-<requirement ID>` and evidence record. Test mapping is not execution or approval.

## 1. Test strategy and fixtures

Unit tests: pure content validation, approval hash/version, slug/reserved names, numeric totals, search normalisation and limits, URL allowlist, conditional form schema. Integration tests: approved-only build/manifest and search projection, headers/config, static page generation, error status, protected preview, conditional provider behavior. E2E: critical public journeys with desktop, mobile, keyboard and browser history; no real credentials, enquiry sends or live provider. Visual regression: compare actual responsive screens against approved designs with source-copy corrections; avoid pixel comparison of generated text. Manual accessibility and compliance reviews are required in addition to automation. Security and performance tests per 03 and 04. Test in isolated local and UAT environments, not production load tests.

Fixtures: one approved page and article, one draft, one expired approval, one revoked/withdrawn article, one wrong-hash revision, one reserved slug collision; unapproved text sentinel and private filename; approved and blocked asset including traversal/untrusted protocol; exact correct 40/30/30 and 34/44/22 fixtures plus wrong total and missing source-date/label cases; verified synthetic and unapproved external destinations; test roles author, independent reviewer, release owner, unauthorised identity; empty library and 50/500 synthetic articles. Use distinct fake data only. Conditional form fixture includes valid synthetic enquiry, invalid fields, oversized payload, repeated key/same payload, repeated key/different payload, provider timeout and rate-limit case; no live mail.

## 2. Core functional acceptance scenarios

| Test ID | Preconditions / action | Expected result |
|---|---|---|
| AT-FR-01 | Open each of five mega menus by mouse/keyboard; switch menus, Escape/outside click; traverse mobile drawer, logo, header/footer links. | Correct approved links/active state; no dead ends, focus restored, no hover-only action. |
| AT-FR-02 | Load home at 320, 390, 768, 1024, 1440 px and follow each primary CTA. | Clear positioning and sections, no horizontal overflow or invented metrics; links resolve or truthful gated state. |
| AT-FR-03 | Compare About/Values/Clients copy with C25/N25 and approved manifest. | Four exact values; institutional and wealth/retail segments; no fake clients, team or unapproved history. |
| AT-FR-04 | Traverse six approach pages; compare approved dataset labels/percentages; navigate chart by assistive tech. | Correct distinct source datasets, no current claim, table alternative; if not approved no chart shown. |
| AT-FR-05 | Open all strategy pages, check descriptions and CTA; review source ambiguity. | Four coherent strategies, no invented equity mandate, unsupported returns or promise; route withheld if necessary. |
| AT-FR-06 | Open insights, category and article; select filter; test empty category, unknown/withdrawn slug. | Only approved dated articles; correct URL and related links; true 404 for missing/withdrawn; empty state. |
| AT-FR-07 | Read all responsibility routes and compare goal/forecast/project wording with approved source. | Five categories correct, historical forecast/goal distinct from outcomes, 2025 progress unverified or updated by approved evidence, no fake impact data. |
| AT-FR-08 | Contact preview with synthetic input; inspect network/storage; approved mailto or conditional form negative cases. | No preview transmission or storage; only verified details; mailto not delivery confirmation; live response reflects real approved acceptance if enabled. |
| AT-FR-09 | Open investor access/recovery in unconfigured and approved synthetic URL states; tamper query/config. | No credential fields accepting real secrets, no storage/network auth, correct verified link or unavailable, no open redirect. |
| AT-FR-10 | Search with case variants, whitespace, unknown term, empty, long and injection input; use back/forward. | Bounded safe results, no results/reset guidance, approved records only, no raw tracking. |
| AT-FR-11 | Crawl footer/legal routes with missing then approved policy records. | Missing required legal content blocks public release, no placeholder policy indexed; approved text/date accessible. |
| AT-FR-12 | Simulate slow network, blocked image, JS failure, keyboard navigation and invalid path. | Stable readable fallback, truthful loading/error, true 404; essential content/links accessible. |
| AT-FR-13 | Build with draft, expired/revoked and wrong-hash fixture; search output, static assets and sitemap; withdraw approved record. | Only authorised exact version projected, blocked sentinel absent, withdrawal removes controlled copies/caches. |
| AT-FR-14 | Crawl every approved indexable page and inspect metadata/canonical/share and staging headers. | Unique meaningful metadata, verified domain, no private/indexed previews or false structured data. |
| AT-FR-15 | Review site copy/feature inventory and network/dependency graph. | No investment advice, subscription, account/trade, invented figures, unauthorised integration or live AI. |

## 3. Security, performance and cross-functional test families

The detailed assertions for every `SEC-*`, `PF-*`, `TR-*`, `AF-*`, `UX-*`, `CT-*`, `SEO-*`, `AX-*`, `DA-*`, `RB-*`, `DC-*`, `OP-*` requirement are in their originating specification and copied to the traceability matrix. Execute positive and negative cases, not just the happy path. For each mapped requirement, create test `AT-<ID>` with originating condition and evidence. Minimum execution detail by family:

| Family | Setup and execution | Pass evidence |
|---|---|---|
| SEC-01–14 | Unauthorised visitor/privileged identities, malicious payloads, wrong URLs, draft sentinel, approval revocation, environment isolation; inspect CSP/headers/TLS, static output and bundle; scan dependencies/secrets; rehearse incident/rollback. Conditional form abuse separately. | Each 03 control asserted individually; negative access denied, no credentials/PII/private content leakage, exact approval and withdrawal enforced. Record scanner version/config, scope and findings, no blanket waiver. |
| PF-01–09 | Workload and profile from 04; five lab repeats, CWV field only with sufficient approved real data, browser feedback and search timings, cold/warm route, bundle budgets, staging load, withdrawal. | Raw trace/results, percentiles/sample counts/error rates, target comparison or approved exception; no claim based solely on Lighthouse. Conditional DB/API tests marked N/A only while disabled. |
| TR-01–08 / DA-01–05 | Inspect actual repo/lockfile/ADR and architecture, validate config/schema, negative build, crawl route and dependency graph, simulate conditional handler. | Confirmed compatibility, actual folders/modules, fail-closed output, no unintended service or sensitive field, test results by revision. |
| AF-01–04 / UX-01–05 | Execute 05 journeys, visual review A01–04 and later approved layouts, viewport/crop tests, reduced motion, errors/withdrawal. | Client design acceptance, accessible interaction and route assertions, no unapproved copy or logo redraw. |
| CT-01–05 | Independent comparison of each source mapping and CG register, exact-version evidence, dataset arithmetic, financial/ESG/legal approval, asset licence and link validation. | Signed approval/omission register; correct figures/dates and claim qualifiers; no invented facts. |
| SEO-01–04 / AX-01–03 | Crawl rendered HTML, status, canonicals, sitemap/robots, protected preview; axe + keyboard/screen reader, contrast/reflow/zoom and chart/forms. | Per-route results and manual review; no false conformance claim, no blocked/private records indexed. |
| RB-01–03 / DC-01–03 | Attempt unauthorised access, self-approval, wrong roles, source leakage, revocation; review inventory/retention/processor decisions. | Named approver/access evidence, denied negative tests and private source protection. Conditional privacy gates before PII. |
| OP-01–07 | CI and hosting review, stage isolation, approved deployment simulated, health/alert, rollback/unpublish, conditional backup restore, cost/access review. | Evidence tied to revision, tested recovery, owner/SLO/approval, no actual production deployment until release owner authorises. |

## 4. Definition of done and release gates

Per change: actual repo lint, typecheck, unit/integration tests and production build pass; dependency/secret scanning, negative controls and accessible interactions reviewed; no new unapproved scope; documentation/RTM updated. Use actual `package.json` scripts; candidate names `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm test:e2e` are **proposed**, not verified existing commands. Configure CI before reliance. Do not disable checks to make pass. For an initial prototype, clearly show synthetic/nonfunctional status; no production config or real user data.

For release: client confirms all visible page/layout and source-copy approvals (including outstanding Batches 5–8/mobile), privacy/legal/regulatory content, contact and investor handoff; architecture and hosting ADRs accepted; all applicable tests run with evidence, no unresolved high/critical security or business-blocking issues; approved disposition for lower findings; performance workload and recovery agreed and exercised; UAT accepted by client; production approval separate. A missing source, legal text, provider destination, untested integration or unapproved content blocks affected feature; never deploy to hide it. If required evidence is missing, report not ready. No use of real customer data in tests.

## 5. Evidence record template

```text
Requirement ID / test ID:
Revision / environment / date / tester:
Preconditions and data fixture:
Command / browser / device / network:
Steps and expected outcome:
Actual result: pass | fail | not_run | not_applicable (reason required)
Evidence URI / artefact hash (restricted):
Defect / severity / remediation or approved exception:
Approver / date:
```

No actual application or repository tests have run. The traceability mapping is a draft only. QA will record implementation story, actual test/evidence link and acceptance decision in 13 as work proceeds. Do not mark accepted solely from mapping coverage.

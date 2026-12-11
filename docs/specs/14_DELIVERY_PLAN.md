# Implementation sequence, approvals and engineering handover

**ID:** GCP-DEL-001 · **Version:** 0.1 draft · **Date:** 11 December 2026 · **Owner:** HIMARK Product/Engineering and Giantfuse sponsor (proposed)

## 1. Delivery work packages

| Gate | Work package | Exit criteria |
|---|---|---|
| G0 — TRACE / DIAGNOSE | Verify actual repo, instructions, SIGNAL versions/lockfile and canonical HIMARK-ENG-001; inspect existing site only if authorised; confirm client requirements, ADRs and constraints | Scope, tech baseline, owners, approval chain and architecture reconciled; no destructive changes |
| G1 — Design/content | Complete Batches 5–8 and responsive designs, clear brand assets, reconcile CG-01–14; review routes, source rights, content priorities | Exact visual/copy acceptance and blockers recorded; remaining pages use clearly labelled internal preview only |
| G2 — Foundation | Authorised greenfield or existing repo; configure pinned stack, route groups, tokens, layout, five menus, content schema and synthetic fixtures | Lint/type/build/test baseline, accessible nav, no database/integration, approved logo; scope preserved |
| G3 — Public pages | Batches 1–4 first, then approved Batches 5–8; render source-grounded editorial pages, search, chart alternatives, metadata, legal/support layouts | All approved route and negative states work; exact copy, asset and responsive QA; blocked claims excluded |
| G4 — Optional integrations | Only with explicit approval: verified investor access URL; approved contact mechanism; optional analytics review | No local credential handling; live form separately approved/verified if needed; privacy and security gates met |
| G5 — MEASURE / UAT | Functional, security, accessibility, SEO, performance, withdrawal and recovery testing; client content and regulatory review | RTM updated with actual evidence, defects/approved exceptions, UAT sign-off; no production readiness claim if missing |
| G6 — Release | Approved production owner, hosting/domain, immutable revision, CI/monitoring, rollback/unpublish | Separate explicit deployment authorisation and smoke checks; no premature launch |
| G7 — TRACE AGAIN | Review telemetry, issues and verified learning; maintenance owner and improvement backlog | Product docs/RTM updated; canonical standard learning only if material and authorised |

No delivery dates, staffing commitments or cost estimates inferred. Product owner creates work items after approval. No implementation or deployment commenced. Batches are design scope, not automatically coding approval. Use proportionate engineering ceremony; do not implement unrelated SaaS features or services to mimic SIGNAL.

## 2. Approval and open decision register

| Decision | Owner (proposed) | State / effect |
|---|---|---|
| D01 Exact SIGNAL repo, TRD and lockfile; stack and folder convention | HIMARK technical lead | Unavailable; proposed TRD only, verify before implementation |
| D02 Canonical Obsidian standard path/current status | HIMARK engineering owner | Unverified; bundled v0.2.0-draft provisional; no canonical update |
| D03 Outstanding visual designs and responsive acceptance | Client/Product/Design | Batches 5–8 and mobile pending; latest boards contain copy corrections |
| D04 Strategy taxonomy, mandate, historic figures, fees and source dates | Giantfuse investment/compliance owner | Pending; omit unapproved claims; confirm data and rights |
| D05 ESG scope, net zero progress and project status | Giantfuse ESG/compliance owner | Pending; no current achievement or impact claims |
| D06 Contact postcode/phone/email/domain, legal text, regulatory details | Client operations/compliance | Pending; public release cannot publish unverified details or missing required disclosures |
| D07 Investor portal provider URL and recovery | Client IT/security | Pending; preview only, no local auth or fake sign-in |
| D08 Contact form, processor, retention, privacy/analytics | Client Information Officer | Pending; no live PII processing, mailto only if approved, analytics off |
| D09 Hosting, ownership, region, contracts/cost and DNS | Client release owner / DevOps | Pending; no resource provision or deployment |
| D10 Workload, SLO, RTO/RPO, withdrawal and monitoring | Client/service owner / QA | Pending; proposed budgets/workload only |
| D11 Client UAT, security and production release approval | Client and authorised reviewers | Not run; not ready for production |

## 3. Agent execution rules

Before implementing, read README and all specs; read actual repository `CLAUDE.md`/`AGENTS.md` and nested rules, inspect git status and authorised references, obtain HIMARK engineering skill and current canonical standard, reconcile SIGNAL technical baseline. Respect original brand/approved layout, versioned content, scope/non-goals and unresolved decisions. Use TRACE. Never create real services, external auth, investor accounts, DB, API keys, live sends, AI, migrations or production deployment from a design/spec task. No data or credentials in prompts, source, vault or logs. Stop affected work if consequential ambiguity, unapproved claims, identity or legal/privacy risk. Implement only authorised bounded increment; use safe synthetic fixtures; preserve unrelated work. Run actual checks, review diff, update requirement/test evidence and report pass/fail/not_run. If canonical note inaccessible, report blocker and use snapshot only for safe work; no competing canonical note. No changes to mandatory engineering policy without approval.

## 4. Specification handover (actual work completed)

- Outcome: 14 Markdown specifications plus README, two original source MDs, original logo and approved-direction/concept boards for Batches 1–4. Folder tree in TRD. No website code or resources created.
- Baseline: recovered SIGNAL draft documentation HIVE-2542–2547; exact SIGNAL stack/repo not verified. HIMARK-ENG-001 0.2.0-draft bundled snapshot, proposed; canonical vault path unavailable. Applied TRACE at requirements/design stage; no compliance certification.
- Applicable controls: standard §§1–2,4–13,14,21–28; PERF-001–007,010–011 where applicable; architecture, data/API, security, testing, release and documentation requirements adapted to public website. Dashboard/job targets and DB/API controls conditional or not applicable at P0. See 02–13.
- Scope: proposed static-first website; deferred live portal, CMS, database and backend integrations. Explicit approval required for changes. Content risks and missing inputs in 07 and decision register above.
- Verification: package-level file/route/source/matrix consistency checks only; application lint/type/build, visual browser QA, accessibility, security, performance, UAT and deployment `not_run` (no implementation). No benchmark or release readiness asserted. See package verification record if present.
- Security/privacy: no personal data processed, no production access changed, source files remain private reference assets. No migrations, provider setup or operational changes.
- Learning: no material reusable improvement validated by this specification-only task; canonical vault not updated. No proposed normative control change.
- Next: resolve D01–D03 and client content blockers; approve bounded frontend development. Obtain actual SIGNAL repository/approved TRD and canonical Obsidian path before claiming technical parity.

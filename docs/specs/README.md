# Giantfuse Capital Partners | Website engineering specification pack

**Prepared by:** HIMARK SGC · Product & Engineering  
**Version:** 0.1 · Draft for review · 11 December 2026  
**Classification:** Internal / Client confidential; not a public website or investment disclosure.

## Purpose and authority

This pack translates the Giantfuse corporate source material and the approved visual direction into a bounded, implementation-ready planning baseline. It is a design and requirements handover, not implementation, production approval or a compliance certification. The exact SIGNAL repository, lockfile and authoritative technical specification could not be inspected. The recovered SIGNAL MVP, Security & Access, Roles & Permissions, Data Classification, Acceptance Criteria and Requirements Traceability documents (4 December 2026, draft v0.1, HIVE-2542–2547) inform the **documentation model and applicable controls**, not the website's business functionality. A proposed web stack follows the HIMARK greenfield baseline and prior website discussion; reconcile against SIGNAL's actual repository before installing dependencies. Do not copy client or SIGNAL data, credentials, code or integration configurations.

HIMARK-ENG-001, version 0.2.0-draft (11 December 2026; proposed), bundled snapshot, is the provisional engineering baseline. The canonical Obsidian path and current approved revision could not be verified from this workspace. Obtain the authorised path/version and read the complete current note before implementation; do not create a competing standard or treat this draft as approved. Follow TRACE (Trace → Diagnose → Deliver → Measure → Trace again). No reusable engineering finding was validated by implementation or benchmarking; no vault update was made.

## Documents

| Document | Governs |
|---|---|
| [01 PRD](docs/specs/01_PRD.md) | Scope, routes, functional rules, acceptance criteria |
| [02 TRD](docs/specs/02_TRD.md) | Stack, architecture, project folder structure, technical decisions |
| [03 Security](docs/specs/03_SECURITY_SPEC.md) | Threat model, trust boundaries, controls, security gates |
| [04 Performance](docs/specs/04_PERFORMANCE_SPEC.md) | Workload, budgets, targets, measurement |
| [05 Application flow](docs/specs/05_APPLICATION_FLOW.md) | Navigation, journeys, state transitions |
| [06 UI/UX and assets](docs/specs/06_UI_UX_DESIGN_SPEC.md) | Visual system, responsive behaviour, motion, imagery |
| [07 Content governance](docs/specs/07_CONTENT_GOVERNANCE_SPEC.md) | Source mapping, exact copy/data verification, approval gates |
| [08 SEO and accessibility](docs/specs/08_SEO_ACCESSIBILITY_SPEC.md) | Indexing, metadata, semantic and accessible interactions |
| [09 Data and integration](docs/specs/09_DATA_INTEGRATION_SPEC.md) | Content schema, conditional data/API contracts and persistence |
| [10 Roles and data classification](docs/specs/10_ROLES_DATA_CLASSIFICATION_SPEC.md) | Ownership, permissions, information handling |
| [11 Acceptance and QA](docs/specs/11_ACCEPTANCE_TEST_SPEC.md) | Verification, UAT, test evidence and release blockers |
| [12 Deployment and operations](docs/specs/12_DEPLOYMENT_OPERATIONS_SPEC.md) | CI/CD, environment isolation, recovery and support |
| [13 Traceability](docs/specs/13_REQUIREMENTS_TRACEABILITY_MATRIX.md) | Requirement-to-test mapping and accountable roles |
| [14 Implementation sequence](docs/specs/14_DELIVERY_PLAN.md) | Phases, dependency decisions, sign-off and engineering handover |

Reference material: [corporate profile](docs/source/Giantfuse_Capital_2025.md), [net zero strategy](docs/source/Giantfuse_Net_Zero_Strategy_2025.md), [original logo](docs/design-references/00-original-logo.webp), [approved homepage and navigation direction](docs/design-references/01-approved-home-and-navigation.webp), [About](docs/design-references/02-about-concept.png), [Investment Approach](docs/design-references/03-investment-approach-concept.png), [Strategies](docs/design-references/04-strategies-concept.png). These are internal references; do not serve them as public assets or treat mockup text as approved. Batch 5–8 designs and mobile layouts are not supplied yet. This pack includes requirements for them; design acceptance remains pending. See 07 for discrepancies and exact corrections.

## Build boundary

- Proposed first build: responsive frontend, real navigation, approved/sanitised fixture content, local search, contact/investor UI previews only. No credentials or personal information transmitted by preview forms. No authentication, live database, external provider, production migration, DNS change or deployment authorised by this document.
- Proposed public release: approved public content and disclosures, tested routes and contact mechanism; investor access only via verified official destination unless a separate portal is commissioned. Actual live form persistence, CMS, authentication and investor systems require explicit design, risk and architecture approval.
- Public marketing site, not SIGNAL, an investment trading system, onboarding/KYC portal, portfolio reporting application or a regulated advice engine. Never import SIGNAL's AI, LinkedIn, workspace or publishing product features simply to match its stack.

## Decision gates

Product/client sponsor approves scope, outstanding design layouts and data claims; engineering confirms SIGNAL baseline/lockfile or records exceptions, approves ADRs and environments; designated client compliance/Information Officer approves disclosures, privacy and content publication; security/QA provide evidence; authorised client release owner approves deployment. Unresolved gates block the affected functionality, not silent substitution. Source content and client intellectual property must stay within authorised tools and repositories.

**Precedence:** approved legal/security requirements and recorded decisions → approved PRD and TRD → other product specifications in their domain → mockups (visual only). If conflict remains, document the issue and escalate; never silently weaken protection or invent claims. See [delivery plan](docs/specs/14_DELIVERY_PLAN.md).

[Package verification record](docs/PACKAGE_VERIFICATION.md) documents the checks actually performed.

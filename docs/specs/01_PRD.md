# PRD | Giantfuse Capital Partners corporate website

**ID:** GCP-PRD-001 · **Version:** 0.1 draft · **Date:** 11 December 2026  
**Owner:** HIMARK Product / Giantfuse sponsor (roles proposed) · **Status:** approval pending

## 1. Product intent

Present Giantfuse as an alternative asset manager with an institutional, premium, restrained and credible web presence. Translate the supplied company profile and net zero strategy into understandable public information; enable visitors to explore the investment approach, strategies, responsible investment and approved research; provide a clear route to contact or official investor access. The objective is informed engagement, not an online transaction, financial advice or guaranteed investment outcomes.

Source authority: corporate profile (C25), pp. 2–12 and 14–16; net zero strategy (N25), pp. 4–16, 24–25, 30, 32 and 40. Exact claims and source conflicts are governed by 07. Visual direction: approved Batch 1 reference, followed by Batch 2–4 concept boards; all other layouts pending approval.

## 2. Audiences and success criteria

| Audience | Need | Desired outcome |
|---|---|---|
| Prospective institutional investor | Understand approach, risk, strategic fit and offerings | Locate a relevant strategy and authorised enquiry route |
| Wealth adviser / wealth investor | Understand diversification and portfolio solutions | Find strategy information and approved materials |
| Retail visitor | Understand firm and general educational content | Find relevant publicly available information without personalised advice or assumed eligibility |
| Existing investor | Find official investor service access | Reach verified access destination without giving credentials to this marketing site |
| Research reader / stakeholder | Find dated research and ESG commitments | Distinguish historic forecasts, objectives and verified outcomes |
| Client content/compliance owner | Approve exact copy and assets | Prevent unapproved or misleading publication |

Proposed product KPIs: successful navigation from home to strategy and contact; search task completion; accessible mobile journeys; no broken internal links or unapproved claims; enquiries received through approved channel. Actual traffic, conversion baselines and business targets are TBD with Giantfuse; no invented analytics. Performance targets are in 04. Track only approved privacy-preserving metrics when authorised.

## 3. Scope and release tiers

P0 = required frontend design/build baseline; P1 = requires explicit approval or additional design/integration before release; deferred = separate change request. All specs are planning drafts.

- P0: corporate website, reusable header/footer, five mega menus, navigation, responsive routes and states, public editorial content, local search over approved public content, contact page and legal layouts, investor access preview with no credential collection. Use synthetic/sanitised fixtures until publication approval.
- P1: actual approved research publications, legal text and remaining Batch 5–8 designs; verified contact details, approved email link or live form, verified official investor destination; privacy-aware analytics only after approval. If a P1 item is necessary to make a P0 route truthful, hold that route/feature until resolved.
- Deferred: new investor identity, password handling, accounts, account balances, client dashboards, transactions, fund subscriptions, KYC, financial advice, payment, admin CMS, AI chat, live market feeds, private downloads, newsletter subscription, multi-language and external CRM. Separate scope, contracts and tests required. Do not assume a public registration feature.

## 4. Route inventory and design status

The proposed inventory is 32 page types including 404, plus five distinct mega-menu states (not routes). `/insights/[slug]` is a reusable type, not a single hardcoded article. All slugs are proposed, not a claim about the current domain. Pending routes must not be published with placeholders. Each strategy includes general objective, approach, key characteristics, risk context and a contact CTA; no unverified claims or financial offer.

| ID | Canonical route | Page intent | Design status / source |
|---|---|---|---|
| R01 | `/` | Positioning, approach, strategies, responsibility, insights, contact | Batch 1 direction approved; C25 pp2–12, N25 |
| R02 | `/about` | Alternative asset manager introduction; approach and related links | Batch 2 concept; C25 p2 |
| R03 | `/about/values` | Partnership, Client Service, Integrity, Excellence | Batch 2 concept; N25 p9 |
| R04 | `/about/clients` | Institutional and wealth/retail audiences; no named clients | Batch 2 concept; C25 p9 |
| R05 | `/investment-approach` | Philosophy, allocation, construction, risk overview | Batch 3 concept; C25 pp4–5, 10–11 |
| R06 | `/investment-approach/philosophy` | Value, conviction, diversification and risk control | Batch 3 concept; C25 pp4–5,8 |
| R07 | `/investment-approach/strategic-asset-allocation` | Long-term foundation, dated example | Batch 3 concept; C25 pp7,10 |
| R08 | `/investment-approach/tactical-asset-allocation` | Near-term opportunity, risk constraints, dated comparison | Batch 3 concept; C25 pp7,10 |
| R09 | `/investment-approach/portfolio-construction` | Asset classes, diversification, portfolio solutions | Batch 3 concept; C25 pp8,11–12 |
| R10 | `/investment-approach/risk-management` | Risk-control vs risk assets, balanced exposure | Batch 3 concept; C25 pp4,11 |
| R11 | `/strategies` | Four strategy links | Batch 4 concept; C25 pp2,6–7 |
| R12 | `/strategies/multi-strategy` | Multi-asset strategy, illustrative allocation | Batch 4 concept; C25 pp4,7,12 |
| R13 | `/strategies/long-short-equities` | General approach, only validated equity-specific copy | Batch 4 concept; C25 pp2,6–7; source conflict |
| R14 | `/strategies/fixed-income` | Alternative credit and sovereign-debt context | Batch 4 concept; C25 p6 |
| R15 | `/strategies/commodities` | Energy, agriculture and metals | Batch 4 concept; C25 p6 |
| R16 | `/insights` | Approved research library; category and search links | Batch 5 pending |
| R17 | `/insights/investment-thinking` | Dated investment research | Batch 5 pending; C25 pp4–12 |
| R18 | `/insights/esg-sustainability` | Dated ESG research | Batch 5 pending; N25 pp7,15–19,35–39 |
| R19 | `/insights/[slug]` | Article template, author/date/source, related articles | Batch 5 pending |
| R20 | `/responsibility` | Responsible investment overview | Batch 6 pending; C25 p14, N25 pp9,11 |
| R21 | `/responsibility/esg-impact-investing` | Five ESG approaches, policy summary | Batch 6 pending; C25 p14, N25 p25 |
| R22 | `/responsibility/stewardship-governance` | Oversight, stewardship, proxy voting and engagement | Batch 6 pending; N25 pp11–14 |
| R23 | `/responsibility/net-zero` | 2050 stated goal, dated near-term goals, progress unknown | Batch 6 pending; N25 pp4–5,15–19 |
| R24 | `/responsibility/community-impact` | Water and enterprise-development initiatives, no fabricated outcomes | Batch 6 pending; N25 pp30,32 |
| R25 | `/contact` | Approved details and enquiry channel | Batch 7 pending; C25 p16, N25 p40 conflict |
| R26 | `/investor-access` | Preview of sign-in; production official access link or gated unavailable state | Batch 7 pending; no integration supplied |
| R27 | `/investor-access/reset-password` | Preview / link to official provider recovery; no local passwords | Batch 7 pending; gated |
| R28 | `/search?q=` | Bounded keyword search of approved public content | Batch 8 pending |
| R29 | `/privacy-policy` | Client-approved privacy notice | Batch 8 pending |
| R30 | `/terms-of-use` | Client-approved website terms | Batch 8 pending |
| R31 | `/investment-disclaimer` | Client-approved investment and risk disclosures | Batch 8 pending |
| R32 | unmatched route | Branded 404, home/search CTAs; true HTTP 404 | Batch 8 pending |

Five mega-menu states: About (R02–04); Investment Approach (R05–10); Strategies (R11–15); Insights (R16–18, not direct generic article link); Responsibility (R20–24). Contact is a direct link; home via original logo; investor access CTA and search separate. Footer links only to approved reachable destinations. No unapproved leadership/team page.

## 5. Functional requirements

Each requirement has a stable ID and an acceptance test `AT-<ID>`; see 11 and 13. Owners are accountable roles proposed for sign-off, not named assignees.

| ID | Requirement | Observable acceptance / owner |
|---|---|---|
| FR-01 | Shared header, brand, footer and five mega menus across public routes; accessible interactions | All five menus open, switch, dismiss and navigate by pointer and keyboard; links resolve; original logo preserved. Product/Design |
| FR-02 | Responsive home containing positioning, approach, strategy suite, responsibility, insights and contact pathways | At agreed breakpoints all sections readable and links lead to real routes; no invented metrics. Product |
| FR-03 | About pages communicate firm, exact four values and client segments | Correct labels and source-backed copy; no unverified clients or team. Client content |
| FR-04 | Six approach pages explain philosophy, strategic/tactical allocation, portfolio and risk | Source figures correct and labelled historic or omitted; accessible chart alternative. Product/Compliance |
| FR-05 | Four strategy pages and overview present clear, distinct descriptions | All routes work; no unsupported long/short mandate details or returns. Compliance |
| FR-06 | Insights listing, category and detail template show approved, dated articles only | Filters/search links work; unknown or withdrawn slug returns 404; empty state truthful. Content |
| FR-07 | Responsibility pages distinguish policy, stewardship, goal, historical forecast and verified outcome | No implied net zero achievement; community copy sourced; no invented project metrics. Compliance |
| FR-08 | Contact page gives approved details and enquiry path | Disputed address/postcode hidden until confirmed; preview makes no send; if live approved, success reflects actual acceptance, validation and error states tested. Product/Engineering |
| FR-09 | Investor access preview, sign-in and recovery links never collect real credentials | Preview inert; production links use exact verified HTTPS provider URL or access is visibly unavailable; no local auth or fake success. Security |
| FR-10 | Search public content only with clear results, no results and reset | Search is bounded, case-insensitive, category-aware and excludes drafts/private/legal-blocked routes; results are links. Product |
| FR-11 | Approved legal layouts, footer and disclosure links | No placeholder legal copy published; correct effective date/version and owner approval; required disclosures accessible. Compliance |
| FR-12 | Error/empty/loading states and accessible navigation on mobile | Back/forward, keyboard, reduced motion, 404, blocked assets and JS failure handled appropriately. QA |
| FR-13 | Content and assets require approval of exact version before public rendering/indexing | Unapproved/withdrawn records absent from rendered routes, search, sitemap, static artefacts and metadata. Compliance/Engineering |
| FR-14 | All public page metadata and canonical URLs match approved content | Unique title, description, meaningful headings and verified domain; no private preview indexed. Engineering |
| FR-15 | No unsupported financial features or claims | Negative review confirms no advice, account/trade, subscriptions, false performance, unapproved ratings or live market data. Product/Compliance |

## 6. Content/business rules

BR-01: Publication approval is explicit, exact-version and independent; source-backed does not mean cleared for public use. BR-02: Investment objectives are not guarantees; use language such as seeks/aims, subject to client review. BR-03: No quantitative performance, investor mix, fee or exposure figures unless source date, definition, scope, verification and client clearance are recorded. BR-04: Historical emissions forecasts never become reported outcomes; 2025 target progress unknown. BR-05: Contact and access destination require verified ownership and accuracy. BR-06: All missing/contradictory data stays blocked or visibly marked in internal preview, never fabricated. BR-07: The original logo and visual language are retained; no mockup raster text or logo redraw shipped.

## 7. Non-functional and acceptance boundaries

Use 03, 04, 06, 08, 10, 11 and 12 as product-specific NFR contracts; HIMARK-ENG-001 sections 1–2,14,21,28 provisional. All requirements pending implementation and tests `not_run`. Design boards are not executable UI or release sign-off. No live development, personal data handling, third-party integration or production publication is authorised by this draft. Approval: client sponsor, compliance, engineering, security, QA and release owner.

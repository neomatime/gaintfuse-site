# TRD | Technical requirements and project architecture

**ID:** GCP-TRD-001 · **Version:** 0.1 draft · **Date:** 11 December 2026 · **Owner:** HIMARK Engineering (proposed)  
**Authority:** PRD + approved ADRs; HIMARK-ENG-001 v0.2.0-draft snapshot §§5–13,22–27. No implementation or infrastructure provision authorised.

## 1. Technical intent and SIGNAL parity

The target is a single responsive Next.js website, with a static-first public rendering model, reusable editorial sections and a limited interactive client surface. Reuse the engineering discipline and compatible dependencies of SIGNAL, not its SaaS architecture, brand, private data or marketing automation modules. SIGNAL's recovered v0.1 documents confirm simulated frontend before live services, security/role/data controls, exact-version approval, and requirements-to-test traceability. They do not establish its exact framework, package versions, lockfile or folder tree. Inspect SIGNAL's authorised `package.json`, lockfile, repository instructions, technical ADRs, auth and deployment configuration before freezing the Giantfuse stack; reconcile any difference in an ADR. Do not silently claim exact parity or copy source wholesale.

| Layer | Proposed baseline | Rationale / status |
|---|---|---|
| Runtime/package manager | Node.js supported LTS compatible with pinned framework; pnpm | Match verified SIGNAL baseline where compatible; exact versions TBD |
| Application | Next.js App Router, React, strict TypeScript | Server-rendered or statically generated editorial pages; minimal client islands |
| Styling | Tailwind CSS v4-compatible direction, CSS custom properties/modules | Central tokens; preserve Giantfuse identity, not SIGNAL's palette |
| Components | Accessible native HTML; Radix primitives / shadcn-style components where justified | Use only necessary primitives; no dashboard library by default |
| Motion | CSS transitions first, GSAP or Motion for React only if confirmed/justified; one primary library | Prior HIMARK website stack included GSAP; exact SIGNAL choice TBD. No mandatory smooth-scroll dependency |
| Icons | Lucide or approved SVG | Consistent thin-line icons; original logo separate |
| Content | Typed local content records + Markdown/MDX compiled from reviewed repository files | No runtime remote executable MDX, no CMS initially |
| Forms | Native form semantics, Zod for boundary validation, React Hook Form only if needed | Mock preview only initially; no real submission without gate |
| Images/fonts | Next image/font optimisation or equivalent build-time pipeline | Responsive formats and local/subset fonts, respect licence and hosting constraints |
| State | Server content and URL state; minimal React local state | No global client store or TanStack Query without concrete need |
| Search | Build-time index of approved public records; bounded local query | No database, hosted search or network service required for initial scope |
| Tests | Vitest or repository standard; Playwright; axe tooling; lint/type checking | Version compatibility and actual scripts to be verified |
| CI/hosting | GitHub Actions or existing approved CI; Vercel proposed | Explicit client account, domain, region, access and cost approval |
| Persistence | None for P0 public website | If authorised forms/CMS later need storage, evaluate managed Azure PostgreSQL; client-specific approval required. No Supabase or Azure provisioning by default |
| Secrets/identity/storage | None in initial static content; approved server-only secret injection; Azure Key Vault/Blob and external identity only if needed | Proposed managed direction, not current integration. Investor identity is NOT SIGNAL staff SSO |

Do not select bleeding-edge packages simply because they are available. Pin compatible versions and lockfile, record provenance, review licenses/security advisories, build reproducibly. No new dependency if native platform solution meets requirements.

## 2. System context and boundaries

```mermaid
flowchart LR
  V[Public visitor] -->|HTTPS| CDN[Public website / CDN]
  CDN --> APP[Next.js pages and small interactive islands]
  C[Authorised editors and reviewers] -->|Reviewed PR| REPO[Private source repository]
  REPO -->|Validate approval manifest; build| CI[CI / immutable artefact]
  CI -->|Approved promotion| CDN
  APP -->|Verified external HTTPS link only| I[Existing investor access provider - TBD]
  APP -. separately approved live contact .-> H[Server-side enquiry handler - conditional]
  H -. approved processor .-> M[Client mailbox or managed service - conditional]
```

Public visitor has no account or direct database access. Private repo contains review metadata, internal sources and source references; only explicitly approved fields/assets enter deployment. No client-specific credentials are accepted by the website. The optional handler must remain disabled until approved, separately tested, with its own data/retention policy. External destinations allowlisted and controlled by authorised client owner. No URL parameter may choose an arbitrary redirect. See 03,09 and 10.

## 3. Application architecture

Use a modular single application, not a microservice estate. Routing uses App Router layouts and route groups. Domain content and publication rules are framework-independent modules; UI components consume approved typed view models. Use server components by default and deterministic prerendering for content; use interactive components for accessible navigation, filters and search only. No public server action or API unless a real approved service needs it. Do not fetch own public API from server rendering. Validate all inputs and enforce authorisation server-side for any future protected operation. Rendering cannot depend on unreviewed source content, a flaky external service or live AI.

- `app/(site)` owns layouts, page route composition and loading/error/not-found boundaries. Use server metadata APIs or equivalent; unique canonical URL from approved configuration, not an untrusted host header.
- `components` holds reusable brand/layout/editorial primitives, not business state. `features` holds navigation, search, strategy, insights, responsibility, contact and investor-access behaviours. Keep boundaries explicit, typed, and feature flags server-owned.
- `content` holds approved-to-build editorial data only; source docs are outside it. `lib/content` performs typed validation and publication checks, creates the public search index and metadata model. Fail closed when approval is missing. Unapproved content is not bundled or indexed; preview fixtures are synthetic and isolated.
- `lib/server` is server-only; conditional integrations use injected configuration and strict allowlists. `lib/shared` contains non-secret reusable schemas and pure utilities. All external I/O has explicit timeout/error states. No default privileged browser credentials.
- `styles` contains approved design tokens, layout and motion rules. Keep images as separate cleared assets, never screenshot-based UI. Ensure safe path construction and sanitised slugs/URLs.

## 4. Proposed complete project folder structure

This is a target tree, **not an existing repository inventory**. Route group parentheses do not change public URLs. Keep the approved repository structure if it already exists; do not delete or recreate it. `api/contact` and `server` integration modules are conditional; do not create active endpoints or storage until approval. Empty speculative folders are not required.

```text
giantfuse-website/
├── README.md
├── CLAUDE.md                         # project instructions; merge, never overwrite
├── AGENTS.md                         # same governance for other coding agents
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
├── postcss.config.mjs
├── .env.example                     # names only; no secrets
├── .gitignore
├── .github/workflows/ci.yml           # approved CI equivalent permitted
├── docs/
│   ├── specs/                       # this specification pack
│   ├── source/                      # original private MD files; never public
│   ├── design-references/           # approved direction, mockups, source logo
│   ├── adr/                         # accepted technical decisions
│   └── evidence/                    # restricted QA/approval references; redact data
├── public/
│   ├── brand/                       # original approved logo variants and favicon
│   ├── images/                      # approved, web-optimised editorial images only
│   └── downloads/                   # explicitly cleared public files only, if needed
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── not-found.tsx
│   │   ├── error.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   ├── (site)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── about/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── values/page.tsx
│   │   │   │   └── clients/page.tsx
│   │   │   ├── investment-approach/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── philosophy/page.tsx
│   │   │   │   ├── strategic-asset-allocation/page.tsx
│   │   │   │   ├── tactical-asset-allocation/page.tsx
│   │   │   │   ├── portfolio-construction/page.tsx
│   │   │   │   └── risk-management/page.tsx
│   │   │   ├── strategies/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── multi-strategy/page.tsx
│   │   │   │   ├── long-short-equities/page.tsx
│   │   │   │   ├── fixed-income/page.tsx
│   │   │   │   └── commodities/page.tsx
│   │   │   ├── insights/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── investment-thinking/page.tsx
│   │   │   │   ├── esg-sustainability/page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── responsibility/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── esg-impact-investing/page.tsx
│   │   │   │   ├── stewardship-governance/page.tsx
│   │   │   │   ├── net-zero/page.tsx
│   │   │   │   └── community-impact/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── investor-access/
│   │   │   │   ├── page.tsx
│   │   │   │   └── reset-password/page.tsx
│   │   │   ├── search/page.tsx
│   │   │   ├── privacy-policy/page.tsx
│   │   │   ├── terms-of-use/page.tsx
│   │   │   └── investment-disclaimer/page.tsx
│   │   └── api/contact/route.ts     # only in separately approved live form phase
│   ├── components/
│   │   ├── layout/                 # header, footer, breadcrumbs, section container
│   │   ├── navigation/             # mega menu, mobile drawer, search trigger
│   │   ├── ui/                     # buttons, links, icons, accessible primitives
│   │   ├── editorial/              # hero, split section, article, card, CTA
│   │   └── data-display/           # allocation bars/chart + table alternative
│   ├── features/
│   │   ├── search/
│   │   ├── insights/
│   │   ├── strategies/
│   │   ├── responsibility/
│   │   ├── contact/
│   │   └── investor-access/
│   ├── content/
│   │   ├── pages/                  # curated approved public copy records
│   │   ├── articles/               # reviewed Markdown/MDX, no remote evaluation
│   │   ├── datasets/               # approved, dated numeric examples
│   │   └── manifest.ts             # public record IDs, versions and routes
│   ├── lib/
│   │   ├── content/                # loader, schema, publication and index rules
│   │   ├── metadata/               # canonical, metadata, structured data helpers
│   │   ├── shared/                 # pure typed validation and helpers
│   │   └── server/                 # conditional adapters; server-only imports
│   ├── config/                     # typed public settings and feature gates
│   └── styles/                     # tokens, typography, layout, motion
├── scripts/                        # validate content, build search index, audit links
└── tests/
    ├── unit/
    ├── integration/
    ├── e2e/
    ├── accessibility/
    ├── security/
    ├── performance/
    └── fixtures/                   # synthetic, not deployable editorial content
```

No `node_modules`, build output, `.env.local`, credentials or production data in source control. Source PDFs/MDs, raw design boards, approval evidence and internal datasets must not be copied into `public` or embedded in browser assets. Reconcile filename conventions with verified SIGNAL repository; retain this logical separation even if exact filenames change.

## 5. Route contracts and rendering policy

Use R01–R32 in PRD as the authoritative route map. Each visible route has unique metadata, one page H1, reusable layout, meaningful content and explicit error states. Pre-render approved static pages and approved article slugs. Reserved article paths (`investment-thinking`, `esg-sustainability`) must not collide with article slugs. Use true 404 for missing/withdrawn records and route; publish only approved route entries. Search query state lives in URL, bounded and normalised, with no raw query analytics. Use non-indexed result pages. Preview environment protected by access controls (robots exclusion alone is insufficient). Cache public versioned assets aggressively; revalidate/redeploy on approval or withdrawal. No shared caching for any future personalised data. Document purge steps and test stale-content removal.

For a future live form, implement only the approved request/response contract in 09; server validation, anti-abuse, idempotency, origin protections, redacted logs and exact success semantics mandatory. Never embed secret mail/API credentials in frontend. For investor access, render approved official HTTPS link, not an imitation login that receives credentials. If no provider validated, disable live action with clear explanation. The design preview is not a real sign-in system. No hidden redirect or provider integration.

## 6. Configuration and dependency contracts

| Key (proposed) | Exposure | Use / guardrail |
|---|---|---|
| `SITE_ORIGIN` | Build/server; approved non-secret | Canonical HTTPS origin, verified domain |
| `DEPLOYMENT_STAGE` | Server/build | development, uat, production; enforce stage isolation |
| `INVESTOR_ACCESS_URL` | Public only after validation | Exact client-owned/approved HTTPS destination; allowlist; no user-controlled redirect |
| `CONTACT_MODE` | Server/build | preview, approved-mailto, approved-form; fail closed |
| `CONTACT_PUBLIC_EMAIL` | Public after client approval | Display/link only; not processor credentials |
| `CONTACT_PROCESSOR_SECRET` | Server-only, conditional | Secret injection through approved provider; never `NEXT_PUBLIC_*` |
| `ANALYTICS_MODE` | Server/build | off by default; enable only approved privacy profile |

No runtime provider credentials in example file. Validate at startup/build; absent optional config disables affected feature, absent mandatory approved release config fails build. Environment variables are not automatic Key Vault integration; approve runtime identity/injection and rotation separately.

## 7. Technical requirement IDs

| ID | Requirement / acceptance |
|---|---|
| TR-01 | Verify SIGNAL repository baseline and pin supported versions in lockfile before implementation; document differences. Evidence: package/ADR review. |
| TR-02 | Static-first public site with bounded client islands and no speculative DB/API/CMS; verify bundle and dependency graph. |
| TR-03 | Enforce typed approved content manifest; build excludes unapproved/withdrawn content, sources and private assets. Verify generated output. |
| TR-04 | Match route inventory, reserved slugs, true 404, canonical metadata, safe search URL and route links. Verify route crawl. |
| TR-05 | Shared modular folder/component structure, strict types, server-only boundaries and configuration validation; review actual diff. |
| TR-06 | Reusable responsive UI and image/font pipeline; no screenshot-as-UI; pass design, accessibility and budget checks. |
| TR-07 | Investor and contact integrations disabled until authorised; validate allowlist/config and negative paths. |
| TR-08 | Separate environments, reproducible CI and approved promotion, recovery and monitoring; evidence per 12. |

## 8. ADR register (proposed, not approved)

| ADR | Decision / alternative | Risk, verification and rollback |
|---|---|---|
| GCP-ADR-01 | Single Next.js app vs multi-service | Verify compatibility with SIGNAL; reduce ops overhead; revert to documented approved baseline if mismatch |
| GCP-ADR-02 | Version-controlled approved static content vs CMS/DB | Low attack surface; edits require review/build; reconsider only if content workflow needs CMS |
| GCP-ADR-03 | Local bounded search vs hosted service | Measure dataset/bundle budgets; replace only after performance/security review |
| GCP-ADR-04 | External investor handoff vs new auth | Prevent credential handling; confirm provider URL/owner; disable CTA if unresolved |
| GCP-ADR-05 | No live form in prototype; approved mailto or conditional server handler later | Protect PII; approve data processor/retention/abuse controls; disable handler on failure |
| GCP-ADR-06 | Vercel proposed hosting; no database initially | Verify client contract, region, data transfers and costs; roll back to last cleared release or unpublish affected material |
| GCP-ADR-07 | CSS/native motion first, one optional animation library | Keep budgets and reduced-motion behaviour; remove library if not justified |

For each accepted ADR record alternatives, owner/approver/date, implementation revision, cost, security, recovery and affected requirements. No approvals inferred from this document.

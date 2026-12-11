# Data model, backend schema and integration specification

**ID:** GCP-DATA-001 · **Version:** 0.1 draft · **Date:** 11 December 2026 · **Owner:** HIMARK Engineering / Client Information Owner (proposed)

## 1. Data architecture and boundaries

Initial release is a version-controlled, static-first public content website, not an investment system. No database, investor accounts, personal data storage, CMS, worker, file upload or API provision is required for the frontend. The logical model below specifies content validation and publication. It does not authorise creation of tables or service accounts. Any future persistence requires approved ADR, security/privacy assessment, workload and data ownership; managed Azure PostgreSQL is the HIMARK direction for remaining HIMARK products, not an automatic mandate for this client. No investor data or client money movement in scope.

## 2. Logical content model

| Entity | Key fields / types | Invariants |
|---|---|---|
| `SourceReference` (private) | sourceId, fileName, pageStart/pageEnd, statementId, provenance, sourceVersion | Valid source and rights record; never deploy raw reference file |
| `ContentRevision` (private) | contentId UUID, version positive integer, route, title, sections, assetIds, datasetIds, sourceRefs, classification, status, contentHash | Unique `(contentId,version)`; route normalised; approval covers exact content/metadata/assets/data hash; private by default |
| `Approval` (private) | approvalId, contentId, version, hash, reviewerIdentity, role, approvedAt UTC, scope, expiresAt?, revokedAt? | Author ≠ independent reviewer; approval valid, not expired/revoked; verify hash; immutable audit history |
| `PublicPage` (public projection) | route, title, summary, blocks[], approved public metadata, approved asset links, revisionId (opaque if needed) | Only approved route, allowed fields; no raw source refs, reviewer identities or internal flags exposed |
| `PublicArticle` | slug, title, excerpt, category enum, body, publishedAt ISO date, updatedAt?, authorDisplay? (verified), approved references, assetId | Reserved slugs excluded; no draft publication date invented; valid slug; body sanitised/compiled from trusted local source |
| `AssetRecord` | assetId, filename/path, kind, MIME, bytes, width/height, alt/decorative, rights status, version, hash | Approved relative path under public allowlist; reject traversal, arbitrary external URL, unapproved original image; no sensitive metadata |
| `AllocationDataset` | datasetId, version, title, sourceId/page private, asOfDate? (unknown blocked for current claims), scope, status, values[{label,percentage}], approvedDisclosure | Numeric values finite 0–100, unique labels, total expected 100 ±0.01 rounding, no mixing datasets; if as-of unknown use only approved explicitly dated source example label or omit |
| `PublicSearchEntry` | route, title, summary, category, keywords[], approved revision | Projection of public content only, no drafts, PII, investor/recovery preview or blocked records; limit sizes |
| `PublicSiteConfig` | verified HTTPS origin, contactMode, approved email?, investorAccessURL?, providerRecoveryURL?, analyticsMode | Allowlist verified destinations; disabled defaults; no server secret fields |

Content status `draft → in_review → approved → released → superseded/withdrawn`; approval evidence separate from sensitivity. Source may remain Confidential while approved projection is Public. A material edit produces new version and invalidates approval for new version. Old public version is only retained if still authorised; revoke immediately if inaccurate/private. Unique canonical route and slug; reserved category names cannot be article IDs. Enforce exact-version publication at build, validate asset/data references and reject incomplete/expired approvals. Do not serialize private entities into client props, JSON manifests, source maps or search index. Use only sanitised fixtures in previews. A private review artefact must be separate from deployable content directory. No arbitrary remote Markdown or HTML execution.

## 3. Data contracts (conceptual, no implementation)

| Contract | Input / output | Rules |
|---|---|---|
| Page loader | route → `PublicPage` or not found | Approved manifest only; server/build; bounded blocks; no source files returned |
| Article loader | slug → `PublicArticle` or not found | Strict slug `[a-z0-9]+(?:-[a-z0-9]+)*`, max 100 chars; reject reserved collisions; no path interpolation |
| Search | q (max 120 chars), optional category enum → at most 20 ordered public results | Normalise case/whitespace, literal matching; deterministic tie break route; do not log raw query; bounded index |
| External handoff | server/build-approved constant URL → labelled link | HTTPS and exact approved origin/path; no user-provided target, credentials, return URL or SSO tokens |

Use shared typed schemas and boundary validation (Zod proposed). Strictly limit rendered rich text elements; escape text, reject unapproved URL protocols and embeds. If using MDX, local reviewed source only with component allowlist; no arbitrary evaluation of user content. No use of `eval` or raw HTML injection. Keep build deterministic; fail on malformed approval metadata. Version dataset schema and manifests; document changes and verify older cleared content can render safely.

## 4. Conditional contact integration (P1; blocked pending approval)

Prefer client-approved email link if sufficient. If live form required, first agree client recipient, processor/service account, legal purpose, privacy notice, retention, lawful handling and failure semantics. Use approved backend adapter, not browser mail API credentials. Proposed contract:

`POST /api/contact` (same-origin; JSON; request body ≤8 KiB; content-type validation; server-generated correlation ID). Fields: `name` 1–100 chars; `email` valid, ≤254 chars; `organisation` optional ≤120; `subject` allowlisted enquiry category; `message` 1–2000 chars; `privacyNoticeVersion` exact displayed version; `idempotencyKey` random opaque identifier scoped to short-lived deduplication window. No file attachment, investor account, ID number, banking data or password; warn not to include sensitive data. Do not use a checkbox as blanket consent or assume legal basis; privacy owner approves notice and consent requirements. Normalise and validate server-side. No untrusted values in email headers. Escape if rendered in email. Rate-limit using approved approach, consider bot challenge only if justified and accessible, no invasive tracking. Determine origin/CSRF protections based on actual cookie/session model. No retries for ambiguous non-idempotent send; use provider idempotency or durable acceptance with approved retention; reconcile uncertainty.

| Response | Meaning / UI |
|---|---|
| 202 + `{requestId,status:"accepted"}` | Approved durable/verified acceptance by handler, not proof staff received/read message; only after real acceptance |
| 400/422 + generic field errors | Invalid input; correction allowed; no internal details |
| 403 | Origin/security policy denied |
| 409 | Same key with different payload rejected; same key/same payload return prior safe status if known |
| 429 + retry guidance | Rate limit; no spam signal leakage |
| 503/504 + generic unavailable/unknown | Do not claim delivery; safe fallback and bounded retry policy |

If processor cannot guarantee idempotency/durable acceptance, document limitation and select simpler approved workflow; do not fake success. Server timeout and retry budgets TBD with provider; bounded total deadline; no infinite retries. Do not store contact values in browser localStorage, public analytics, URLs or telemetry. Redact logs, avoid plaintext provider payload dumps. Approve retention/access, processor transfers, incident response and deletion requests before launch.

## 5. Conditional backend schema (only if a later approved requirement needs persistence)

Do not create this schema as part of P0. If approved, define with versioned migrations and parameterised ORM/SQL; no direct browser DB access; private network/access and server least privilege; encrypted data/backups, managed connections/pooling, capacity and region assessment. Logical suggested tables: `enquiry` (UUID PK, created_at UTC, minimised approved fields, status enum, retention_until, notice_version, restricted payload access); `enquiry_dedupe` (key hash unique, request digest, status/reference, expires_at; no raw email as key); `audit_event` (UUID PK, actor/service, action, timestamp, opaque target ID, result, correlation_id; no message contents). Separate approval metadata in private repo, not a public CMS table. Foreign keys and uniqueness enforce invariants; indexes on approved lookup/status/expiry paths only; short transactions; no external network call held in transaction; validate actual query plans and pool limits. If delivery worker needed, separately design outbox/transactional state, retries, failure and reconciliation; do not add it now. No production migrations or destructive changes without authority. Define backups, retention/deletion, legal holds and restore evidence. Client-specific tenant/data model only if business scope changes; do not import SIGNAL's brand workspace IDs.

## 6. Requirements

| ID | Requirement / acceptance |
|---|---|
| DA-01 | Initial build has no DB, user identity, private investor data or live integration; inspect config/network/dependencies. |
| DA-02 | Typed content, unique valid routes, references and exact-version approvals; malformed/withdrawn records excluded from build/search. |
| DA-03 | Search/public projection contains approved fields only; validate numeric totals, source labels and no private metadata. |
| DA-04 | Conditional contact contract and security/retention/processor approvals enforced; negative, duplicate and ambiguous delivery tests; no endpoint if not approved. |
| DA-05 | Conditional persistence/integrations require accepted ADR, approved schema/migration, access, encryption, retention and restore tests; otherwise not applicable. |

All tests `not_run`; no schema, resource or provider configuration created. See 03,10,11,12.

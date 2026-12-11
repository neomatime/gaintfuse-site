# Deployment, CI/CD, reliability and operations specification

**ID:** GCP-OPS-001 · **Version:** 0.1 draft · **Date:** 11 December 2026 · **Owner:** HIMARK DevOps / Giantfuse release owner (proposed)  
Baseline HIMARK-ENG-001 v0.2.0-draft §§12–16,25–27. No deployment or resource provisioning performed/authorised.

## 1. Environment and ownership

| Environment | Purpose | Required isolation |
|---|---|---|
| Local development | Synthetic fixture UI and tests | No live keys/data; approved local checkout; do not modify unrelated working tree |
| UAT/staging | Authenticated client review, production-like build, security and performance exercise | Separate project/config/credentials and preview access; noindex + access control; no live enquiry/provider or actual investor credentials |
| Production | Approved public website only | Client-owned or contractually approved hosting/account/domain, scoped deployment credentials, approved content and live features only |

Vercel is proposed, subject to confirmed SIGNAL stack compatibility and client ownership, data processing, region, limits/cost and DNS/TLS decisions. CDN hosting does not establish residency; verify data flows and region where applicable. Static-first means no DB in initial scope. If future Azure PostgreSQL/Blob/Key Vault chosen, separate ADR, provisioning and approvals; confirm private access, identity, backup and cost. Do not add billable services or modify DNS, certificates, existing site or production configuration without explicit release authority. Keep Git repository outside unsafe synchronisation patterns where appropriate; do not move existing checkout without approval.

## 2. Reproducible CI/CD

Proposed GitHub Actions or existing approved CI. Protect main/release branch; named reviewer independent of author; CI least privilege; pin actions/dependencies to reviewed versions, lockfile; no long-lived deploy credentials when scoped short-lived identity is supported. Proposed stages:

1. Checkout exact revision; verify dependency provenance, licence/SBOM, lockfile and Node/pnpm compatibility.
2. Install frozen lockfile; run actual formatting/lint/type scripts and unit/integration tests.
3. Validate content schema, approval manifest, source-to-route mapping, approved assets, numeric totals, legal gates and no private output. Separate production and synthetic preview modes.
4. Build immutable artefact; inspect output/bundle for drafts, credentials, private docs, blocked sentinels and source maps; run dependency/secret/security scans.
5. Run route/link crawl, Playwright critical journeys, axe/manual accessibility, visual QA, performance/budget checks; attach evidence for exact revision; failed gate blocks promotion.
6. Deploy to authorised protected UAT only; verify real TLS/security headers/config/access, approved test fixtures, negative paths and staging workload; client review and UAT.
7. Release owner approves exact artefact, content and environment; promote controlled revision (or reproducibly rebuild same cleared inputs with verified provenance); production smoke and observation. No automatic prod release merely because branch merged.

Actual commands, scripts, provider build mode, environment variables and approved permissions recorded after repository audit. Never claim CI configured until tested. Protect preview links from unauthorised access; no production secrets in previews. Review diff for scope, dependencies, private data, role changes. Maintain evidence under restricted approved store, no secrets or client PII in ordinary logs. Use release checklist and artefact identifiers.

## 3. Observability and reliability

Proposed SLIs: successful public route requests, 4xx/5xx distribution (distinguish expected 404), p95/p99 origin and browser timings, CDN/cache hit and invalidation outcome, asset errors, deploy/build success, availability of approved investor link (check only approved non-auth endpoint without credentials), conditional enquiry acceptance/failure/unknown/duplicate counts (no message data). Monitor actual user impact and capacity/cost; no raw query, IP retention beyond approved needs, or personal identifiers in telemetry. Use hosting-native monitoring first; Azure Monitor/approved equivalent only if required. Alerts route to named on-call/release owner; avoid unbounded telemetry and noisy false alarms.

Proposed availability objective and error-budget policy TBD; PF-06 is routine operation target, not uptime SLA. Establish business-approved SLOs, normal/peak profile, recovery targets, telemetry retention, support hours and escalation before production. Monitor critical routes via approved lightweight synthetic checks; no live form or investor login. Record alert thresholds and escalation/runbook owners, test alerts. Reconcile content freshness and withdrawal as correctness SLO, not just speed.

## 4. Recovery, rollback and withdrawal

RTO (time to restore service), RPO (acceptable data loss), withdrawal time target, backup retention and costs: TBD with client. For static P0, source-of-truth private repo, versioned cleared assets, deployment revision and approval manifest are recovery inputs. Test rebuilding and restoring a still-cleared artefact in UAT; confirm no missing assets/metadata. Do not roll back to a version containing withdrawn/unapproved/private content. For ordinary failure, authorised owner disables faulty feature or rolls back to last still-cleared release, verifies status/links/header/CWV and records incident. For content/privacy/security incident, withdraw affected route/assets/index, invalidate CDN/derived caches, request removal of affected public indexing as appropriate; verify old version inaccessible from controlled surfaces. External cached/search copies cannot be guaranteed immediately removed. Preserve restricted evidence and escalate Information Officer/security. If live form/database later added, use managed encrypted backups and tested restore/point-in-time capability where appropriate, separate retention/legal hold, migration plan and forward recovery, dedupe reconciliation, no destructive migration by default. Backup creation does not prove restore.

## 5. Incident response and maintenance

| Severity (proposed) | Example | Action |
|---|---|---|
| Critical | Credential exposure, confidential financial material published, phishing destination | Immediate escalation to Security/Information Officer/client release owner; authorised containment, revoke/disable, preserve evidence, assess affected data, required notifications by approved owner |
| High | Major outage, wrong approved financial figures, inaccessible critical journey | Escalate to service owner; contain/withdraw affected feature, restore still-cleared release, verify correction |
| Medium/low | Noncritical visual defect, broken secondary link | Log defect, prioritise by impact, fix via normal review and verify |

Named contacts, response windows and notification obligations to be approved, not invented. Runbook: detect → assess → preserve restricted evidence → authorised contain → recover verified revision → post-incident review and corrective actions; update product docs and HIMARK learning register only for verified reusable findings with authorised vault access. Review dependencies/security advisories, access and retention, expiring content approvals, stale research/contact/provider URL and cost regularly; cadence proposed monthly operational review and on critical events, client to approve. No automatic publication of research or claims. Monitor and renew domain/TLS through approved owner.

## 6. Operations requirements

| ID | Requirement / acceptance |
|---|---|
| OP-01 | Isolated environments, scoped credentials and protected previews; prove unauthorised access denied and no prod data in UAT. |
| OP-02 | Reproducible pinned build, CI checks, protected review and release artefact evidence; verify actual scripts and gates. |
| OP-03 | Explicit production authority, verified domain/account and approved cost/region/contracts; no deployment/DNS change without sign-off. |
| OP-04 | Approved monitoring, redaction, alerts, ownership and SLO/capacity; exercise synthetic alert and review evidence. |
| OP-05 | Test rollback/rebuild and withdrawal/purge without restoring disallowed content; agree RTO/RPO, exercise recovery. |
| OP-06 | Incident runbook, named escalation and privacy/security processes approved and rehearsed; evidence restricted. |
| OP-07 | Conditional persistence/processor recovery, migrations, retention/deletion and cost monitoring; tested restore if authorised, otherwise N/A. |

All checks `not_run`. No service guarantees, hosting configuration, access change or production readiness asserted.

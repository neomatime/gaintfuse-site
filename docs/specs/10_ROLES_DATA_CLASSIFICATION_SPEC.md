# Roles, permissions and data classification

**ID:** GCP-GOV-001 · **Version:** 0.1 draft · **Date:** 11 December 2026 · **Owner:** Giantfuse Information Officer / HIMARK Security (proposed)

Adapted from SIGNAL's draft HIVE-2543 and HIVE-2544 model: classification is separate from lifecycle, authorisation is deny-by-default, approval is exact-version and independent. The initial site has no public accounts or CMS. Roles below describe private repo, review, deployment and information-handling governance, not new admin screens. Named individuals and permissions require approval; no permissions granted by this document.

## 1. Role and permission matrix

A = authorise/approve, E = execute within scope, R = read approved scoped material, — = no permission. Distinct named identities; if one individual holds multiple roles, they cannot approve their own change. Emergency exception requires independent approval and audit; no agent self-approval.

| Action | Public visitor | Content author | Client content/compliance reviewer | HIMARK engineer | QA/security reviewer | Release owner | Information Officer |
|---|---|---|---|---|---|---|---|
| Read approved public site | R | R | R | R | R | R | R |
| View private draft/source | — | R | R | R (need-to-know) | R (need-to-know) | R (need-to-know) | R (need-to-know) |
| Create/revise editorial record | — | E | E (not own approval) | E (technical only) | — | — | — |
| Approve exact financial/ESG/legal content | — | — | A (authorised domain reviewer) | — | — | — | A (privacy scope) |
| Modify code/config in reviewed PR | — | — | — | E | R | R | — |
| Validate security and acceptance evidence | — | — | R | E (tests, not sole sign-off) | A/E | R | R (privacy scope) |
| Promote approved revision / emergency unpublish | — | — | A (content withdrawal) | E only when authorised | R | A/E | A (privacy incident scope) |
| Access credentials / production settings | — | — | — | Scoped E only if authorised | Scoped R only if needed | Scoped E | — |
| Approve retention, processors and privacy requests | — | — | R | E only as delegated | R | — | A |
| Access live enquiries (conditional) | own submission only | — | R only if named enquiry role | — by default | redacted evidence only | — by default | scoped as needed |

Use organisation-managed identities/MFA for privileged systems under client/HIMARK approved policy. No shared accounts; named service identities scoped to build/deploy or conditional handler. Review access periodically and on role/contract change; remove immediately on revocation, review outstanding credentials. Protected branch/CI ensures independent reviewer. No website UI toggle overrides repository/hosting access. For future CMS or investor portal, create a separate RBAC matrix and object-level enforcement, not merely reuse this table.

## 2. Classification and handling

| Class | Examples | Handling |
|---|---|---|
| Public | Exact approved site copy, cleared images, approved public policy and article version | May publish only cleared version/destination; preserve private evidence. Public does not imply unlimited licence rights. |
| Internal | Non-sensitive build guidance, project schedule, ordinary operational procedures | Authorised staff only; private repo/workspace; review before external transfer. |
| Confidential | Client source MDs, drafts, mockups, unpublished research/financial data, review history, enquiry names/email/message | Need-to-know, private encrypted storage, access review, redacted evidence; no public search/bundle or unapproved AI/vendor. |
| Restricted | Credentials/tokens, sensitive personal or investor financial data, security incident evidence, privileged config | Approved vault/restricted system, tightly scoped and audited; never prompts, source, screenshots or ordinary logs; investor records out of scope. |

Default unapproved source/draft to Confidential; if uncertain escalate, use stricter appropriate classification. Approved public projection only contains cleared fields/assets; source records remain private. Classification follows data through storage, downloads, backups, logs, telemetry and build artefacts. Generated images/text do not make content Public. Do not put supplied documents or raw mockups in public directory. Use synthetic or explicitly authorised sanitised data in development/UAT; do not expose client personal data to coding agents, unapproved tools or external processors.

## 3. Inventory and retention decisions

| Record | Purpose / owner | Location / retention |
|---|---|---|
| Original C25/N25 and design references | Requirements provenance / client content | Private approved repository; client contractual retention TBD; no public copy |
| Content versions and approvals | Publication control / client reviewer | Private version history; approved retention/rights/withdrawal schedule TBD |
| Public asset/build | Public website / release owner | Approved hosting/CDN; versioned, purge revoked content; rollback to still-cleared release only |
| Build/security/access logs | Audit and incidents / Security | Restricted platform logs, redact PII/secrets; retention and access TBD |
| Search query | Local content discovery / visitor | Process locally; no raw query retention or analytics by default |
| Contact data (conditional) | Respond to enquiry / client named recipient | Approved processor/mailbox/database if required; purpose, retention, access, location, deletion/backup expiry TBD before activation |
| Analytics (conditional) | Approved aggregate measurement / client | Off by default; processor and minimised events, retention and privacy review before enabling |
| Credentials | Service authentication / DevOps | Server-only approved secret store, rotate/revoke; never repo/AI or ordinary logs |

No arbitrary retention duration assumed or asserted as law. Information Officer approves schedule by class, contract and applicable law, legal hold process, verified access/correction/deletion requests, backups and incident evidence. Record processing purpose, recipients, region/cross-border transfer assessment, agreements and contact process. Do not collect real enquiry data until authorised. Requests verified through approved secure process, not public upload of IDs. Data disposition and backup expiry evidenced.

## 4. Requirements

| ID | Requirement / verification |
|---|---|
| RB-01 | Deny-by-default private access, named scoped identities/MFA and approved permissions; negative access/revocation evidence. |
| RB-02 | Independent author/reviewer and release approval; changed content cannot inherit invalid approval; test protected workflow. |
| RB-03 | No public accounts/CMS/credential access; optional enquiry access only named approved roles; review provider settings. |
| DC-01 | Classify by sensitivity and lifecycle; source/draft Confidential by default; exact-version Public projection verified. |
| DC-02 | Private materials and restricted secrets excluded from bundles, search, logs and external AI; sentinel/scan evidence. |
| DC-03 | Approved privacy inventory, retention, processors and request/incident process before PII/analytics; documented approval. |

All evidence pending. No actual access changes made.

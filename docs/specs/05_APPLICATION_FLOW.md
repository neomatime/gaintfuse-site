# Application flow and navigation specification

**ID:** GCP-AFD-001 · **Version:** 0.1 draft · **Date:** 11 December 2026 · **Owner:** HIMARK Product / Design (proposed)  
Route IDs refer to [PRD](01_PRD.md). This describes behaviour, not a functioning application. All Batches 5–8 layouts remain pending.

## 1. Information architecture

```mermaid
flowchart TD
 H[Home R01] --> A[About R02]
 H --> I[Investment Approach R05]
 H --> S[Strategies R11]
 H --> N[Insights R16]
 H --> R[Responsibility R20]
 H --> C[Contact R25]
 H --> P[Investor Access R26]
 H --> Q[Search R28]
 A --> A1[Values R03 / Clients R04]
 I --> I1[Philosophy R06 / Strategic R07 / Tactical R08 / Construction R09 / Risk R10]
 S --> S1[Multi-Strategy R12 / Long-Short R13 / Fixed Income R14 / Commodities R15]
 N --> N1[Investment Thinking R17 / ESG Research R18]
 N1 --> N2[Approved Article R19]
 R --> R1[ESG R21 / Stewardship R22 / Net Zero R23 / Community R24]
 P --> P1[Approved official external access or unavailable]
 P -. design preview only .-> P2[Recovery R27]
 Q --> V[Approved public result]
 H --> L[Footer: Privacy R29 / Terms R30 / Disclaimer R31]
```

All public pages share global header/footer. About, Investment Approach, Strategies, Insights, Responsibility are top-level links with separate accessible expansion control. Contact is direct. Investor Access and search distinct. Home logo navigates `/`. Legal pages visible only with approved publication text; required disclosures block release if missing. Keep menu order and active indicator consistent; never turn article template into a fake menu destination. Unknown path or withdrawn article → 404 R32 with home/search and clear HTTP status.

## 2. Navigation and interaction state machines

| Flow | States / transitions | Failure or edge behaviour |
|---|---|---|
| Desktop mega menu | Closed → explicit toggle/hover intent opens one panel → keyboard focus enters links when requested → selection navigates and closes → focus lands on new content | Escape closes and restores trigger focus; outside click closes; focus moving within panel doesn't close; switching triggers closes prior panel; hover not sole access; no trap in non-modal panel |
| Mobile navigation | Closed → menu button opens modal drawer → expand/collapse section → select route → close drawer and restore body scroll | Escape/back dismiss; focus trap while modal open, restore trigger, respect reduced motion; no desktop hover dependency |
| Route change | Ready → navigation requested → usable target content → ready | If delayed show stable truthful loading only; on failure accessible message/retry, preserve context; browser back/forward works; no endless skeleton |
| Search | Empty → enter query → validate/normalise → search approved index → results or no results → select link/reset | Cap query/results; missing/invalid query shows guidance; escape text; no private entries, no raw analytics; URL state restores back/forward |
| Article browse | Listing → category → approved article → related article or enquiry | Withdrawn/unknown slug returns 404; no faux author/date or publication; empty category truthful |
| Contact | View → optional approved email CTA or inert preview form → user confirmation of external mail app only if actual handoff | No "message sent" for mailto or simulation; unresolved details not shown; conditional live handler separate below |
| Investor access | View → verified configured provider destination (live) OR unavailable state (unconfigured) | No login form receives credentials; recovery uses approved provider URL if verified, otherwise unavailable; no open redirect |
| Legal/404 | Footer → cleared policy → back; invalid route → error page → home/search | True 404, no fake search results; legal placeholders never index |

## 3. High-value visitor journeys

**J01 Discover an investment strategy (FR-01/02/05):** Visit home, open Strategies, choose Multi-Strategy or another strategy, read objective/risk context, follow approach or contact. Expected: keyboard/pointer/touch equivalent; current section clearly indicated, all links work, CTA never implies subscription or return guarantee.

**J02 Understand investment approach (FR-04):** Open approach menu; choose strategic allocation and tactical allocation; read dated source example and textual table; navigate construction/risk. Expected: numbers correct, historical label present, no current portfolio claims; alternative for chart available. If quantitative data approval absent, show narrative only, not placeholder chart.

**J03 Research and sustainability (FR-06/07/10):** Visit insights, select ESG category, open a dated approved article, follow responsibility/net zero and related content. Expected: source/date/forecast and goal status distinguished; no data invented for past goals. No approved articles → honest empty category; blocked entries absent everywhere.

**J04 Existing investor (FR-09):** Click Investor Access from header; if client-verified external destination approved, show clearly labelled official access link (domain visible as appropriate) and navigate there. If absent, display availability/contact information only. Recovery similarly hands off to official verified provider; no password/email collection on website. Internal preview can demonstrate layout with inert controls and prominent nonfunctional label; never deploy as real login.

**J05 Contact (FR-08):** Read verified public details; use approved enquiry mechanism. If approved mailto, browser opens user's email application; site confirms handoff only, not delivery. If live form separately approved, journey below. Preview: synthetic field examples only, clear demo state, no personal data persistence/transmission.

**J06 Content update/withdrawal (FR-13):** Author creates revision in private repo → independent reviewer checks source, rights, data and disclosures → compliance clears exact version → CI validates manifest → authorised release owner promotes immutable build → verify live page/search/sitemap/cache → withdraw or supersede through approved process. Edit after approval invalidates version; emergency unpublish must remove all public copies under our control and invalidate caches. If content not cleared, CI refuses inclusion rather than silently publishing it.

## 4. Conditional live contact flow (not P0)

```mermaid
stateDiagram-v2
  [*] --> Editing
  Editing --> Invalid: invalid fields
  Invalid --> Editing: correct
  Editing --> Submitting: valid and explicit submit
  Submitting --> Accepted: durable/verified acceptance
  Submitting --> Rejected: validation or rate limit
  Submitting --> Unknown: timeout or ambiguous outcome
  Rejected --> Editing: fix / retry allowed
  Unknown --> Editing: retry same key only after safe handling
  Accepted --> [*]
```

Disable repeat activation while pending; server idempotency, not client disabling alone. Retain entered data in memory only for correction; clear on acceptance, do not persist in localStorage. Use accessible field labels, field-specific errors and error summary, announced status. No sensitive account/financial data requested. `Accepted` means approved handler accepted the enquiry per 09, not staff response or final email delivery. Unknown outcome must not claim failure/success if delivery cannot be confirmed; provide approved fallback contact. Rate limit with generic message; no private operational details. Requires processor, privacy, retention and security sign-off.

## 5. Interaction requirements

| ID | Requirement / test |
|---|---|
| AF-01 | J01–J03 and all five menus reachable using mouse, keyboard, touch, back/forward; active state and focus correct. |
| AF-02 | Local search handles empty/no results/invalid/long query; restores URL state; excludes withdrawn/draft records. |
| AF-03 | Investor and contact previews inert; verified-only live links; no fake success; conditional live submission states tested. |
| AF-04 | Approved content update/withdrawal and true 404 work across page, index, search and cache. |

Test scenarios and acceptance mapping: 11 and 13. All tests `not_run`.

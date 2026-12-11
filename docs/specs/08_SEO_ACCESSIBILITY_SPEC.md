# SEO, discoverability and accessibility specification

**ID:** GCP-SEO-001 · **Version:** 0.1 draft · **Date:** 11 December 2026 · **Owner:** HIMARK Engineering/Design and Giantfuse content owner (proposed)

## 1. Technical SEO

Pre-render meaningful approved content; unique human-readable titles/descriptions, stable slug and one canonical URL per indexable page from verified site origin. Use correct document language (proposed `en-ZA`), semantic H1 and logical H2/H3 order. Avoid duplicate headings purely for layout. Use Open Graph and approved sharing image, accurate excerpt and date; no claims in metadata that are disallowed in copy. Include Organisation and Article structured data only when schema fields are verified; no fictional reviews, ratings, regulatory numbers, author profiles, AUM, product prices or claims of rich-result eligibility. Use absolute canonical and sitemap URLs; never use arbitrary request host. Generate sitemap only from cleared indexable routes and approved articles; `lastmod` only actual meaningful update. Robots settings and `noindex` for search results, investor/recovery preview and non-public states; preview environment requires authentication independent of robots. Block staging crawl and remove it from public sitemap. Unknown or withdrawn content returns true 404 or client-approved 301/308 redirect only if legitimate replacement exists; no soft 404. Internal links are real anchors; do not route via onClick-only controls or placeholder anchors.

If replacing an existing domain, inspect current URL inventory, rankings and redirects only with client access and approval; migration map and DNS ownership TBD. Do not infer current domain from 2025 documents. No Search Console verification or analytics integration until authorised. No analytics cookies, fingerprinting, external trackers or raw query logging by default. Approved measurement plan with minimised data and privacy review may track page/category, route click and aggregate enquiry events; no credentials, form content or identifying search terms. No SEO guarantees.

## 2. Accessibility contract

Proposed target WCAG 2.2 AA; test against actual criteria, do not claim conformance from automated checks. Support semantic headings/landmarks, skip link, keyboard navigation, descriptive links, visible focus, logical DOM/tab order, labelled interactive controls, form errors and announced state changes. Body text contrast target ≥4.5:1, large text ≥3:1, meaningful UI/focus boundaries and non-text indicators ≥3:1 where applicable; evaluate actual image crop/overlay, not just flat token values. Colour is not sole signal (active nav, chart categories, form errors). Provide accessible text equivalent of graphs and numbers; tables use caption/header cells. Decorative images `alt=""`, meaningful images concise factual alt, no invented ownership. Logo link accessible name "Giantfuse Capital Partners — Home"; no duplication of image and link label in screen reader. Accessible chart data not hidden in tooltip. No auto-playing audio/video; any future video captions/transcript required as appropriate.

Mega menu: use real links and separate labelled expansion buttons with `aria-expanded`/`aria-controls`, not desktop application `menu` roles for ordinary site navigation. Keyboard activation, Escape dismissal and visible focus; non-modal desktop panel no trap, modal mobile drawer traps focus and restores it. Support pointer, touch, keyboard and reduced motion; no hover-only content. If JS fails, essential page content and links remain available; provide a usable fallback navigation mechanism. No focus stolen by animations. Form errors associated with input and summary; status via live region; explicit submit and no fake success. Do not force timeout for reading content. Verify zoom/reflow 200% and narrow 320 CSS px, text scaling, mobile orientation, long strings, high-contrast and reduced-motion settings. Avoid horizontal scroll except where truly needed for data table with accessible alternate presentation.

## 3. Verification requirements

| ID | Requirement / verification |
|---|---|
| SEO-01 | Unique metadata, canonical, approved titles/description/share content; crawl and inspect generated HTML and structured data. |
| SEO-02 | Sitemap and robots only list/permit approved public pages; search, preview and blocked content excluded; protected UAT unauthorised probe. |
| SEO-03 | Real status codes, internal links, reserved slugs, no broken placeholders; redirect map verified if migration approved. |
| SEO-04 | Analytics off by default, no privacy-invasive tracking; if enabled, approved data inventory and consent handling evidence. |
| AX-01 | Semantic landmarks, headings, skip link, labels, keyboard and screen reader navigation; manual test and axe. |
| AX-02 | Contrast, focus, 320 px reflow, zoom, text scaling, reduced motion, hit targets and alt text; manual viewport/crop tests. |
| AX-03 | Form/status/errors and chart text alternatives accessible; screen reader checks and negative flows. |

Manual QA: keyboard-only all nav routes, mobile VoiceOver/TalkBack or representative screen reader, NVDA/desktop equivalent, reduced motion, browser zoom, high-contrast, image-disabled/JS-disabled essential content. Automated axe on representative routes and menus, plus content/link/schema checks. Test Chrome, Edge, Firefox, Safari and mobile Safari/Chrome on agreed support versions (TBD). Record issues with severity, actual criterion, route, environment and evidence. No critical accessibility blockers at proposed release gate; resolve or obtain formal disposition for other findings without claiming compliance. All tests `not_run`.

# UI/UX design system, responsive behaviour and asset specification

**ID:** GCP-UX-001 · **Version:** 0.1 draft · **Date:** 11 December 2026 · **Owner:** HIMARK Design / Client Brand (proposed)

## 1. Brand direction

The approved Batch 1 concept is the visual benchmark: understated institutional luxury, editorial minimalism, petroleum teal, warm white, cinematic mountain/architecture/landscape photography, restrained typography and fine rules. No gradient-heavy fintech dashboards, generic SaaS cards, gratuitous metrics, glassmorphism or overloaded sections. Prioritise simplicity and readability. Batch 2–4 mockups provide visual direction only; their text/data errors must not be implemented (see 07). No new branding or logo redraw. Designs for Batches 5–8 and responsive views need client design approval before final implementation; extrapolation below is a proposed specification, not approval.

## 2. Proposed design tokens (calibrate against approved brand assets)

| Token | Proposed value | Usage |
|---|---|---|
| `--color-teal-950` | #05272D | Dark hero overlays, footer and menu |
| `--color-teal-900` | #0B343B | Dark content sections |
| `--color-accent` | #007F8A | Active navigation underline, CTA, accents on light surface; verify contrast |
| `--color-accent-light` | #37C5C6 | Accent for dark surfaces; verify contrast |
| `--color-paper` | #F5F3EF | Warm white main surfaces |
| `--color-white` | #FFFFFF | Light header, text on dark backgrounds |
| `--color-ink` | #152124 | Primary text on light background |
| `--color-muted` | #536063 | Secondary text on light background |
| `--color-divider` | #CBD0CE | Subtle separators; stronger contrast where controls require it |
| `--color-focus` | #007F8A light / #7CE5E4 dark | Visible keyboard focus; test contrast |
| `--space-*` | 4, 8, 12, 16, 24, 32, 48, 64, 80, 96 px | Consistent spacing scale |
| `--radius-*` | 0–4 px | Square or restrained soft corners; no default pills |
| `--container-max` | 1440 px proposed | Wide editorial grid; internal text line length ~55–75 characters |

These hex values are proposed interpretations of the mockups, not a supplied Giantfuse brand manual. Verify actual brand palette/font licence and contrast; do not alter original logo colours. Typography: one refined, licensed sans-serif (candidate Inter or client-approved equivalent), regular/light display where legible, normal body, medium/semibold navigation. Use `clamp` for scale (desktop hero ~48–64 px, mobile ~32–42; headings 28–44; body 16–18; labels 12–14). Avoid thin low-contrast small text. Use optical spacing, sentence case large titles, restrained uppercase labels, line height 1.5–1.7 body. Text remains live HTML, not rasterised into image.

## 3. Core components and layout

| Component | Specification |
|---|---|
| Announcement bar | Deep teal; short approved positioning line, arrow optional; avoid duplicated CTAs on mobile; only verified destination |
| Header | White, original supplied horizontal logo at left; About / Investment Approach / Strategies / Insights / Responsibility / Contact; outlined investor access; search. Fine teal active underline. No ornamental UI. |
| Desktop mega menu | Full-width dark teal panel, concise introduction left, one/two columns of links separated by fine rules, cinematic image on right; same header, no excess text; keyboard/touch support per 05. |
| Hero | Wide atmospheric image with dark left overlay or split surface; small section label + large heading + short support + relevant CTA. Maintain contrast at every crop; never rely on baked text. Distinct subject by section. |
| Editorial split | Warm white heading column and copy column, fine vertical divider on desktop; stack and remove unnecessary divider on small screens. Optional image beside, not everywhere. |
| Strategy navigation | Four equal image-backed links, restrained overlay, accessible label; use list/grid, not heavy shadowed cards. |
| Principle strip | Dark or light full-width, 3–4 thin-line icons or typography + dividers; icon decorative if adjacent label. Avoid invented metrics. |
| Allocation display | Simple accessible bars or donut; visible percentage labels and full HTML table; exact figures from 07 only if approved. Avoid reliance on colour alone. |
| Article cards | Image, category, title, approved date; readable hierarchy; no decorative placeholder article. Article page has author/date only if verified. |
| Footer | Deep teal, original cleared white logo variant (if no approved variant, use original on contrasting surface), legal links, verified contact and social links; no fake LinkedIn profile. |
| Forms and status | Native labels, consistent focus/error, error summary and inline status. Preview explicitly nonfunctional and no credential collection. |

## 4. Route patterns

Home: atmospheric positioning hero → editorial firm intro → approach strip → four strategy links → responsibility/insights split → approved contact/access CTA → footer. About: architectural or landscape hero, split corporate intro, investment focus, related values/clients. Values: hero + four exact values, generous 2×2 or four-column layout, related CTA; no unapproved leadership. Clients: hero, institutional and wealth/retail categories; avoid named client types/endorsements not cleared. Investment approach: hero and clear editorial explanation; strategic/tactical charts only as approved dated example; risk page distinguishes risk-control assets and risk assets. Strategies: cohesive repeatable hero + approach + characteristics + risk context + CTA; do not promise performance. Insights/Responsibility: pending design, proposed editorial index/article and responsibility pages with distinct dated research/goal status. Contact/access/support: pending design; use simple white/teal accessible layouts; no imitation live sign-in. Preserve user-approved minimalism.

## 5. Responsive and interaction behaviour

| Viewport proposed | Layout rules |
|---|---|
| 320–639 px | One-column body, 16–24 px gutters, mobile drawer, stacked splits, cards one or two only if text fits; no horizontal overflow at 320 px |
| 640–1023 px | 2-column editorial grids where legible, 24–40 px gutters, responsive drawer or header only if navigation fits |
| 1024–1439 px | Full navigation if content fits, 12-column grid, 48–64 px gutters; consistent hero crops |
| ≥1440 px | Max-width container with full-bleed imagery, bounded reading width; scale imagery without stretching logo |

Use actual content-fit breakpoints and test intermediate widths, zoom 200% and reflow. Proposed 44×44 CSS px comfortable hit areas, at least meet approved accessibility criteria. No essential functionality requires hover. Do not hide legal links or access CTA on mobile. Keep meaningful headings and DOM reading order; avoid rearranging visually in a way that breaks keyboard flow.

Motion: CSS first. Menu open/close 150–220 ms, hover/focus feedback 120–180 ms, route/content reveal 180–300 ms only if not blocking content; easing `cubic-bezier(0.2,0.65,0.3,1)` proposed. Animate opacity/transform when suitable; no mandatory parallax, scroll hijack, continuous loops, animated charts before text, or heavy autoplay video. Respect `prefers-reduced-motion` by disabling nonessential transitions and displaying final states immediately. Do not conceal focus or content while animation runs. Performance and motion evidence in 04.

## 6. Asset manifest and provenance

Actual supplied reference files are bundled under `../design-references/`. These are source/design files, **not ready-to-ship web assets**. Asset owner must approve usage rights and final crops. Generated mockup images are conceptual, not photographs of verified Giantfuse facilities, investments or staff. Do not imply they depict actual mines/projects. Obtain standalone licensed or client-cleared imagery; no scraping or cropping screenshots as final UI.

| Asset ID | Use / visual subject | Status |
|---|---|---|
| A00 | Supplied `00-original-logo.webp` | Preserve exact geometry, aspect and colours; verify transparency/vector master/usage rights; derive approved sizes only |
| A01 | `01-approved-home-and-navigation.webp` | Approved concept reference; no public asset |
| A02 | `02-about-concept.png` | Batch 2 visual board, copy corrections required |
| A03 | `03-investment-approach-concept.png` | Batch 3 visual board; wrong chart figures must be corrected |
| A04 | `04-strategies-concept.png` | Batch 4 visual board; mandate copy requires approval |
| A10 | Home mountain hero, warm sunrise and deep teal negative space | Standalone image TBD, responsive wide and mobile crops |
| A11 | About/values architecture, clean concrete geometry | Standalone cleared imagery TBD |
| A12 | Approach philosophy/portfolio architecture and mountain horizons | Standalone imagery TBD |
| A13 | Multi-strategy architecture; equity glass facade; fixed-income horizon; commodities mineral texture/mine landscape | Four standalone distinct cleared images TBD |
| A14 | Insights editorial images | Batch 5 pending; subject matched to verified article |
| A15 | Responsibility river, clean water, renewable landscape | Batch 6 pending; illustrative unless verified real project image |
| A16 | Contact/investor/support | Batch 7–8 pending; restrained imagery or no image |
| A17 | Favicon and social share image | Client-approved derivatives from original logo; not regenerated brand icon |

Record each final filename, asset ID, licence/source, owner, approval version, alt text/decorative flag, dimensions, crop/focal point, format and compressed sizes. Strip unnecessary EXIF/location metadata. Use responsive images and reserve dimensions. Use SVG only when trusted/sanitised, no embedded scripts; do not invent white logo variant without approval. Do not show any fake partner logos, people, or identifiable facilities as Giantfuse without clearance.

## 7. Design requirements

| ID | Requirement / acceptance |
|---|---|
| UX-01 | Shared original logo, colours, typography, spacing and nav/footer consistent across all approved screens; visual review against A01–04. |
| UX-02 | Mobile/tablet/desktop content-fit layout, 320 px reflow, no overflow or clipped controls, readable text and images. |
| UX-03 | Accessible keyboard/touch/focus and reduced motion; no hover-only content or animation gating. |
| UX-04 | All shipped imagery, chart labels and fonts cleared; no screenshot UI, fake imagery claims or unapproved statistics. |
| UX-05 | Batch 5–8 and responsive design acceptance documented before final route release; no fabricated approval. |

All implementation/design QA `not_run`. See 07 for exact content corrections and 08 for accessibility targets.

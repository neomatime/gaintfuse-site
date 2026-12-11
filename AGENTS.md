# Agent guidance: Giantfuse website

Parent workspace rule: identify the active repository and approved task; read local instructions; consult accessible standards and decisions; inspect source; implement within scope; test and report. Do not infer permission from paths or access unrelated clients or restricted records.

## Rules for this project

- Follow HIMARK-ENG-001 and the specs in `docs/specs/`. Where specs conflict, preserve security and escalate.
- Do not deploy, change DNS, provision services, collect real investor data, transmit real enquiries, enable analytics, or publish unapproved financial or regulatory content.
- Never invent returns, AUM, fees, credentials or contact details. Allocation example is 40/30/30 per source; never 40/30/20/10.
- Do not import SIGNAL client data or marketing features. Do not modify other projects.
- No secrets in code, bundles, history, logs or docs.
- Do not disable checks, weaken controls or remove tests. Mark a test passed only after running it.
- Do not put `docs/source`, `docs/design-references` or `assets/photography` under `public/`.
- No destructive Git operations. Do not push without the user's say-so.

## Commands

`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`, `pnpm check:secrets`, `pnpm build`. After changing images, run `pnpm photos`. Use new filenames for new images: the Next image cache is keyed by URL.

## Gotchas

- Scroll-driven image effects use native CSS timelines; frames must use `overflow: clip`, not `hidden`.
- Stop any running preview server before rebuilding, then restart it.

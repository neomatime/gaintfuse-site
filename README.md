# Giantfuse Capital Partners website

Build 01, first draft, for internal and client review. Built by HIMARK SGC under HIMARK-ENG-001. **Not approved for production.** Nothing here has been deployed.

## Run it

Use pnpm 9.15.9 and Node 24. On Windows run pnpm from PowerShell.

```powershell
pnpm install
pnpm dev          # development, http://127.0.0.1:3000
pnpm build        # production build
pnpm start        # serve the build
```

## Checks

```powershell
pnpm lint
pnpm typecheck
pnpm test          # unit
pnpm test:e2e      # Playwright, accessibility (axe), headers, links
pnpm check:secrets
pnpm check:release # expected to fail until content is approved
pnpm check         # all of the above except check:release
```

The e2e suite uses the system Edge locally and Chromium in CI.

## Stack

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind 4, Zod, Lucide, Inter (self-hosted). Static first: no database, authentication, CMS or analytics. Motion is CSS only.

## Where things are

- `src/content/` typed page content, navigation, datasets, publication manifest
- `src/components/` layout, editorial sections, UI
- `src/features/` contact preview, investor access preview, insights, search
- `assets/photography/` original photographs (not served); `pnpm photos` writes web copies to `public/images/photos/`
- `docs/specs/` specifications and the requirements traceability matrix
- `docs/evidence/` screenshots and the Build 01 handover

## Governance

- Content is published only when its exact version is approved in `src/content/manifest.ts`. None is approved, so a production build shows nothing as approved.
- The contact form and investor access are inert previews. They send and collect nothing.
- Performance figures and allocation examples are illustrative and unverified.
- Original corporate documents and design boards live in `docs/source/` and `docs/design-references/`, which are git-ignored and must never be served publicly.

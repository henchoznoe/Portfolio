# Local verification

## Redesign and Arbeauté update — December 25, 2026

- Node **24.21.0** and pnpm **12.11.2**. Biome, knip, TypeScript and the 19 release tests passed. `next build` stops on its first run to report the Next.js **16.4.0** security advisory and succeeds on retry; the upgrade is left to its own dependency PR.
- Checked in headless Chrome, with no horizontal overflow or broken image: French home at 360 and 1440 px, English home at 768 and 1440 px, and the Arbeauté (360, 1440), Le Caramel Artisanal (360), NetViewer (768) and GitSetup (1440) case studies.
- The mobile menu opens, closes with Escape and restores focus. The language switch keeps the current section. Project addresses stay clickable above the card link.
- Both home pages, both Arbeauté case studies, `/og/fr` and the sitemap return 200; an unknown project and an unknown locale return 404. The sitemap lists 14 URLs.
- Lighthouse and screen readers were not run.

## Le Caramel Artisanal — November 16, 2026

- Reviewed the private source repository at `6c5816e136fcca4489c372c513268a3d17900d76`, including its GitHub Actions workflow and SSH/rsync deployment scripts. The existing `quality` and `deploy` jobs on that commit both succeeded. This delivery did not run or modify the production pipeline.
- Added the fifth selected project with French and English case studies, a capture of the public homepage and an explanatory delivery diagram. The private repository is not linked from the visitor pages.
- Used Node **24.21.0** and pnpm **12.11.2** from temporary installations. Biome, knip and TypeScript passed. The initial build stopped after generating pages to report a security advisory; `pnpm build` succeeded on retry with the warning still present. A subsequent `pnpm check:com` stopped again at that security advisory, so the full command is not reported as passing.
- Local HTTP checks passed for both new case studies and their homepage links, canonical URLs, language alternates, JSON-LD, private-source labels and optimized cover image. The sitemap now contains **12 editorial URLs**; an unknown project returns 404.
- Checked both homepages and both new case studies at **360, 768 and 1440 px**: no horizontal overflow or broken loaded images. The homepage card, language switch and next-project link from NetViewer navigate to the expected case study.
- A separate production dependency audit reports **two critical and one high** advisory in the existing Next.js **16.4.0** installation: [GHSA-2464-fhr4-w9xw](https://github.com/advisories/GHSA-2464-fhr4-w9xw), [GHSA-673q-mjm6-r5xr](https://github.com/advisories/GHSA-673q-mjm6-r5xr) and [GHSA-p3m5-59mp-jv5r](https://github.com/advisories/GHSA-p3m5-59mp-jv5r). All list **16.4.1** as patched. Dependencies were not changed for this content addition; a security update is recommended before publication. No exploitability claim or attack testing is included.
- Changes remain local on `develop`, staged for review without a commit, push, release or deployment.

The sections below preserve the October 13, 2026 verification record. Their dependency audit and route counts are historical and do not describe the current state.

## Final implementation

Node.js **24.21.0**, pnpm **12.11.2**, exact direct dependencies, and a single-document pnpm lockfile. The development environment's global Node installation was not replaced; validation used the pinned Node version from a temporary installation.

The delivery setup uses GitHub CI followed by semantic-release on `main`, alongside Vercel's existing automatic Git deployment. There is no Vercel CLI dependency, deployment script, custom staging/promotion flow, Docker setup, or additional Vercel secret requirement. Release and deployment are checked independently after publication.

## Code and workflow checks

- Frozen dependency installation: passed under the pinned Node/pnpm versions.
- `pnpm check:com`: passed (read-only Biome check, knip, TypeScript, production build).
- `pnpm test:release`: 19 tests passed without publishing. Covers functional changes, maintenance, dependency updates, `!` shorthand, breaking-change footers, documentation-only changes, generated release commits, and useful English maintenance release notes.
- actionlint 1.7.12: all four GitHub workflows passed static validation. Action references use verified commit SHAs.
- Structural inspection: all 12 components accepting props declare the corresponding interface before their arrow function and use `Readonly<ComponentProps>`. Required default exports appear last.
- `CLAUDE.md` resolves to `AGENTS.md`; the Next.js managed instruction block matches the installed version.
- Tailwind cleanup converted 172 arbitrary spacing utilities to their exact numeric equivalents, plus canonical font-weight, letter-spacing, border-width, and radius utilities where equivalent. Custom breakpoints, colors, calculations, and grids remain explicit.

Static workflow checks do not execute GitHub jobs or publish a release. Required branch checks and bot push permissions still need remote configuration and confirmation.

## Production build and HTTP checks

The final build generates both home pages, eight case studies, metadata routes, icons, and both Open Graph images statically. Only the root language-selection route is dynamic.

One-off HTTP checks against the local production server verified:

- All 10 editorial routes return 200 with the expected HTML language, canonical URL, language alternates, and valid JSON-LD.
- Eight invalid locale/path/project/image URLs return 404.
- Seven language-selection cases return 307 with the expected destination, private/no-store caching, and language/cookie variation. Saved choices override browser language; invalid cookies fall back to negotiation.
- The sitemap contains 10 editorial URLs.
- `/og/fr`, `/og/en`, `/icon`, and `/apple-icon` return PNGs with valid signatures.

The HTTP verifier was used temporarily for this delivery and is not added to the project or CI. No permanent browser-test framework was added.

## Browser checks

Both home pages were checked at **360, 768, and 1440 px** with no horizontal overflow. At a viewport height of 900 px, the introduction ends at 900 px in each checked layout. GitSetup's case study was checked at the same widths; switching from French to English preserves the project and supports a direct refresh.

Keyboard checks confirmed menu opening with Enter, closing with Escape, focus returning to the menu button, and the skip link focusing `main-content`. Reduced-motion emulation leaves content visible without reveal transforms. No browser warnings or errors were captured in the checked views. Temporary viewport and media overrides are cleared after verification.

The initial comparison build predated some existing working-tree edits, so it is not treated as a pixel-perfect baseline for the current source.

## Dependency audit

The production dependency audit reports **zero vulnerabilities**. The full audit retains one high-severity development-tooling advisory in `braces` 3.0.3, with no patched version reported: [GHSA-vfj7-8cjw-p6xm](https://github.com/advisories/GHSA-vfj7-8cjw-p6xm). No advisory is suppressed. Dependency review blocks newly introduced high/critical vulnerabilities; it is separate from the full-tree audit.

The single-document lockfile workaround is documented in the README and release guide. GitHub's dependency graph and the first actual Dependabot run must still be checked after the configuration reaches `main`.

## Earlier Lighthouse measurement

The existing verification log recorded a local mobile Lighthouse audit before this cleanup: performance 96, accessibility 100, best practices 100, SEO 100; LCP 2.9 s, CLS 0, total blocking time 10 ms. These historical measurements are retained as context; Lighthouse was not rerun during this cleanup and scores are not promised for production.

## Publication boundary

Changes remain local on `develop`, staged for review, without a commit, push, tag, release, or deployment. GitHub and Vercel settings were not changed. Detailed Vercel project inspection returned HTTP 403 during planning. Follow [releasing.md](releasing.md) to confirm the remote settings and verify the first real release and deployment separately.

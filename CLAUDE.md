# SMSApp documentation — project guidance

**Last Updated:** 2026-12-03

<!-- fleet:node-26-14-0 v1 --> Node 26.14.0 (.nvmrc), packages latest — 2026-12-03

**Last updated:** 2026-12-03
**Scope:** this public documentation repository only. Fleet-wide rules are inherited; do not copy them here.

## Start here

1. Read the sibling app's [`../sms-app/docs/features/production-readiness/00-tracker.json`](../sms-app/docs/features/production-readiness/00-tracker.json) before documenting release status or behavior.
2. Read [`../sms-app/docs/PROJECT-CONTEXT.md`](../sms-app/docs/PROJECT-CONTEXT.md) for the verified product architecture and durable decisions.
3. Inspect the relevant implementation or app documentation before changing factual public claims.
4. Read [`docs/MANUAL-TASKS.md`](docs/MANUAL-TASKS.md) before deployment, DNS, analytics, or indexing work.

| Context budget last verified | 2026-10-21 — root pair reviewed; next routine pass 2026-11-20 |
|---|---|

## Repository identity

This is the public Docusaurus documentation site for SMSApp. It explains installation, owner setup, the web admin, device registration, contact sync, eligible-recipient policy, SMS jobs, Android operation, privacy, troubleshooting, and release behavior. It ships no Android or web application code.

| Item | Value |
|---|---|
| Framework | Docusaurus 3.10.2, React 19, TypeScript ~7.0.2 |
| Build accelerator | `@docusaurus/faster` |
| Search | `@easyops-cn/docusaurus-search-local` |
| Package manager | Yarn 4.19.0 via Corepack |
| Node requirement | `>=26.14.0` |
| Deployment | GitHub Pages, manually publishing the verified build to `gh-pages` |
| Canonical site | `https://smsapp-docs.aoneahsan.com` |
| Public repository | `https://github.com/aoneahsan/smsapp-docs` |
| Product source | private sibling repository `../sms-app` |
| Android package | `com.aoneahsan.smsapp` (current executable identity; `com.zaions.smsapp` is not shipped) |

## Product truth this site must preserve

- SMSApp is an owner-operated Android SMS dispatch system with a web administration panel.
- A registered Android phone supplies contacts and sends outbound SMS through its SIM. Supabase coordinates authenticated devices, jobs, recipients, and results.
- The first production release accepts ordinary Pakistani mobile destinations only. The product rejects foreign numbers, landlines, short codes, premium/special-rate services, malformed values, and ambiguous inputs.
- Importing contacts or CSV data and creating a draft do not send. The owner reviews the eligible list and starts dispatch explicitly.
- Received SMS content is never read or uploaded. The product is not a default SMS handler.
- Carrier charges and limits still apply. Do not describe sending as free SMS; only the software may be free.
- Address-book presence does not prove consent. Documentation must tell operators to send only where they have a lawful, appropriate basis and recipient permission.
- The initial release may require the owner to enable the Android sender deliberately. Do not claim unattended/background reliability until real-device testing proves it.
- The Android sender rotates across available SIMs in configured blocks; do not promise unattended delivery before device verification.
- Each job uses one selected phone and supports at most 5,000 unique eligible recipients from that phone's completed contact sync or a CSV up to 5 MiB.
- The old Android app `com.aoneahsan.smsapp` version 1.7.0 remains on Google Play, but this product is Play-excluded for new releases. Current Android builds ship as signed sideloaded APKs with OTA. iOS was removed; no browser extension exists.
- Products speak as a team: "the SMS App team", never a personal maker line.
- Do not describe or market a volunteer/public device pool. Historical planning content about that model is not current product truth.

## Documentation architecture

The site follows Diátaxis: tutorials teach a complete learning path, how-to guides solve operational tasks, reference pages specify exact behavior, and explanation pages cover concepts and tradeoffs. Keep one clear purpose per page and maintain the sidebar when adding, moving, or removing content.

SEO/AEO infrastructure includes canonical metadata, readable `/sitemap` and `/feed` pages plus RSS `/feed.xml` (`src/plugins/site-pages.ts`; feed dates are each doc's git date), Open Graph/Twitter metadata, sitemap generation, structured data, local search, `robots.txt`, `llms.txt`, `llms-full.txt`, `ai.txt`, `humans.txt`, and a security contact file. Structured data must match visible page content. Do not refresh dates or claim freshness without a substantive review.

## Commands

```bash
yarn install --immutable
yarn typecheck
yarn build
```

Use the built-site preview for the required controlled-browser check; do not treat a dev/watch server as release evidence. `yarn indexnow` is a post-deployment external action; run it only when the canonical site has actually changed and the sitemap is live.

The historic local-build note about a parent-workspace submodule error is not a permanent exemption. Try one clean production build. If the current environment still reproduces the external workspace failure, record the exact command and error; do not modify unrelated parent Git metadata to hide it.

## Editing rules

- This repository is public. Never add secrets, private contacts, recipient numbers, message bodies, credentials, private screenshots, or private source excerpts.
- Treat the sibling app and its verified release evidence as the source of truth. Aspirational plan text is not shipped behavior.
- Update installation, permissions, privacy, troubleshooting, screenshots, limits, links, structured data, machine-readable discovery files, and release/version references together when the related behavior changes.
- Remove stale volunteer-pool/default-opt-in narratives from current documentation. Historical records may remain clearly labeled as superseded history, but they must not drive navigation, metadata, or user instructions.
- Use renderer-safe Markdown/MDX, stable heading anchors, descriptive links, and accessible images with accurate alt text.
- Keep user-facing terminology consistent: device, source device, contact sync, eligible recipient, excluded recipient, SMS job, dispatch, pause, resume, and uncertain outcome.
- Do not claim message delivery when only the Android sent callback is known.
- Keep `CLAUDE.md` and `AGENTS.md` byte-identical.
- Do not manually edit generated `build/` output.

## Verification

**2026-10-21 maintenance gate:** immutable install, typecheck, Docusaurus build, no-source-map check, and controlled Chrome desktop/mobile rendering passed after supported package and Pages-action updates.

Before publishing:

- Typecheck and build pass from an immutable install.
- Internal and external links resolve; package id, URLs, permissions, limits, and version match the app.
- Sitemap/canonical/robots and structured data refer to the canonical domain and visible content.
- No page describes received-message access, a cloud SMS gateway, a volunteer pool, default opt-in, guaranteed delivery, or unsupported platforms/features as current behavior.
- Mobile layout, navigation, search, dark mode, reduced motion, and key task pages receive a manual review.
- The production-readiness tracker records the docs commit and deployment evidence.

## Git and deployment

This is a standalone repository on `main` with remote `o`. Publish the verified `build/` artifact manually to the `gh-pages` branch with an ordinary push. Do not add GitHub Actions or Firebase Hosting configuration to this docs repository. Verify the custom domain and GitHub Pages settings against the live site.

## Links

- Canonical documentation: <https://smsapp-docs.aoneahsan.com>
- Documentation repository: <https://github.com/aoneahsan/smsapp-docs>
- Web app: <https://smsapp.aoneahsan.com>
- Google Play: <https://play.google.com/store/apps/details?id=com.aoneahsan.smsapp> (old listing; no new Play releases)

## Stop-work Git gate

<!-- RULE:stop-work-git-gate v2026-10-21 -->

Before stopping, commit every legitimate change and work-progress checkpoint in this repository and each independent nested repository, fetch and merge the designated upstream, push the documented working branch, then verify an empty worktree and `0 0` ahead/behind. Never stash, discard, reset, rebase, or force-push. If synchronization is blocked, report the exact repository, branch, blocker, and next action instead of calling the work complete. The full workflow remains authoritative in `~/.claude/rules/git-workflow.md`.

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
| 2026-12-21 | "DEPLOY THE ABOUT-DEVELOPER PAGES AS EACH FINISHES, I APPROVE" | The `/about-developer` pages (website and docs) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, #5), from `docs/OWNER-VISION.md` and the dated project history | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these pages: each deploys as it is finished. Approved words elsewhere stay as they are. |

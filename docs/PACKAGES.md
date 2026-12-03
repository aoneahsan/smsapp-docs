# Packages — SMSApp docs

## 2026-12 dependency pass plan

Scope: refresh the public Docusaurus site's `package.json`, `yarn.lock`, `.nvmrc`, and package record; correct its root guidance pair where runtime or deployment facts change. Keep TypeScript 7 only while `yarn typecheck` proves this docs-only compiler path; do not change the app's TypeScript decision. No database, schema, API, or product-copy change is planned. Check the stable registry, the global blocker ledger, and Docusaurus compatibility before editing; use Yarn for the lockfile. Preserve the site URL, CNAME, no-local-path gate, broken-link failure, and no-source-map output. Build with a fresh immutable install and typecheck; render the exact `build/` output at desktop and phone widths in a controlled browser. Publish the reviewed build to the existing GitHub Pages `gh-pages` branch with a normal push, then verify live pages and entry bytes. If a new version breaks the gate without a supported fix, record its exact reproduction and recheck trigger; the rollback is the prior clean source and `gh-pages` tips via a new forward commit, never force-push. Success means the manifest reflects latest supported stable versions, gates remain at least as strict, and the live site matches the local build. The app's later release does not change this docs package scope.

**Last Updated:** 2026-12-03

Node 26.14.0 (`.nvmrc`, `engines.node >=26.14.0`), Yarn 4.19.0 (`packageManager`), `npmMinimalAgeGate: 0`.
Upgraded with `npx -y npm-check-updates -u`, latest stable. This file is excluded from the published site
(`docusaurus.config.ts` → docs `exclude`).

| Package | Range | Kind | Purpose |
|---|---|---|---|
| `@docusaurus/core`, `faster`, `plugin-content-docs`, `preset-classic`, `theme-common` | 3.10.2 | runtime | The site generator, Rspack build, docs and theme |
| `@easyops-cn/docusaurus-search-local` | ^0.55.3 | runtime | Offline search, no third-party service |
| `@mdx-js/react` | ^3.1.1 | runtime | MDX rendering |
| `clsx` | ^2.1.1 | runtime | Class names in the custom components |
| `prism-react-renderer` | ^2.4.1 | runtime | Code highlighting |
| `react` / `react-dom` | ^19.3.1 | runtime | The UI runtime |
| `@docusaurus/module-type-aliases`, `types` | 3.10.2 | dev | Types for `yarn typecheck` |
| `@types/react` / `@types/react-dom` | ^19.3.3 / ^19.3.0 | dev | React types |
| `typescript` | ~7.0.2 | dev | `yarn typecheck`. The site runs no `typescript-eslint` and no Capacitor CLI, the two tools that hold the rest of the fleet on 6.0 |

## Workarounds

- `build` runs with `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG touches Node 26's disabled
  `localStorage` and prints an ExperimentalWarning. Upstream has no option; re-check on each Docusaurus minor and
  remove the flag when a build without it prints nothing.

## History

- 2026-12-03 — Latest stable direct-version check moved `@types/react` to 19.3.3; Docusaurus remains 3.10.2. Node 26.14.0 and Yarn 4.19.0 are current. The site now emits slash-terminated GitHub Pages routes; its sitemap date mapper and feed links follow those routes. Immutable install, TypeScript 7 typecheck, and Docusaurus build pass. Yarn still reports 39 upstream transitive peer metadata mismatches, chiefly in the Docusaurus/Algolia graph; the site's direct dependencies and build gates are intact. Recheck the graph on each Docusaurus release.
- 2026-11-16 — Node 26.13.1 LTS pass: `.nvmrc` created at 26.13.1, `engines.node` `>=20.0` → `>=26.13.1`. Every
  package was already on its latest stable (`npm-check-updates` reported nothing to move).

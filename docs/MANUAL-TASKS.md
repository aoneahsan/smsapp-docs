# Manual / User-Only Tasks — Sms App Docs

> The ONE place for everything only you (the human) can do. Fixed path: `docs/MANUAL-TASKS.md`.
> Global spec: `~/.claude/rules/manual-tasks.md`. Excluded from the published site (see
> `docusaurus.config.ts` → `docs.exclude`) because this repo is public.
> Last updated: 2026-12-03

## ⏳ Pending manual tasks

| # | Task | Why only you | Status |
|---|------|--------------|--------|
| 3 | **Approve corrected public content before publishing.** Review the removal of volunteer-pool, Play-available, dual-SIM, international-recipient, and guaranteed-background claims. | Publishing approval belongs to the owner. | ☐ Approval pending |

`static/CNAME` ships `smsapp-docs.aoneahsan.com` inside `build/`. The verified build is published manually to `gh-pages`; the main-branch push alone does not deploy it. Run IndexNow only after the corrected site and sitemap are live.

## ✅ Completed manual tasks

| # | Task | Resolution | Date |
|---|------|-----------|------|
| 1 | DNS CNAME and HTTPS | `dig` resolved `smsapp-docs.aoneahsan.com` to `aoneahsan.github.io`; the canonical URL returned HTTP 200 over HTTPS. | 2026-12-03 |
| 2 | GitHub Pages settings | The repository Pages API reported source `gh-pages` `/`, custom domain `smsapp-docs.aoneahsan.com`, and `https_enforced: true`. | 2026-12-03 |

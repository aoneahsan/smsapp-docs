# Search console fix log: smsapp-docs.aoneahsan.com

Newest entry first. Format: `aoneahsan-cccs-search-issue-remediation` (references/templates.md). This folder is
excluded from the published site (`docusaurus.config.ts` docs `exclude`).

## smsapp-docs#1 + #2, projects-finalization-record#2 (A/B): docs home, cross-links, footer contrast · 2026-12-18 · commit LIVE_COMMIT · gh-pages LIVE_PAGES
Status: LIVE_STATUS

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract test | Live proof |
|---|---|---|---|---|---|
| (A) Docs home standard | SA-P28, P29 | 576 visible words, no Start here, no popular guides, no FAQ, stale single-SIM rows | `docs/intro.mdx`: 197-word intro, Start here (5), Popular guides (11), six FAQs rendered by `src/components/DocsFaq` from the same front matter as the FAQPage (`src/theme/DocItem/Layout`), last-updated date; 1,449 words at 1440 | home: 500+ visible words, none hidden/inert/noscript (planted `hidden`, `<noscript>` and a dropped link each fail), FAQ questions on the page, live prices in the FAQ, `<time datetime>` | LIVE_PROOF |
| (B) More apps block + /ecosystem/ | SA-P22 | One sibling host linked | `src/theme/Footer` wraps every page with `src/components/MoreFromZaions` (10), `src/pages/ecosystem.tsx` (22), roster vendored in `src/data/ecosystem.json` with this site's own lines | "More from Zaions" on every page but /ecosystem/ | LIVE_PROOF |
| (B) Footer: product home, /pricing, download | SA-P22 | No pricing link | `docusaurus.config.ts` footer: Pricing, More from Zaions, Built by Ahsan Mahmood | home links product, /pricing, APK download, /ecosystem/, aoneahsan.com | LIVE_PROOF |
| Publisher entity | SA-P20 | `#org` named "SMSApp" as publisher; SoftwareApplication only on the home, no offers | `src/data/publisher.ts`: Person `https://aoneahsan.com/#person` with owner sameAs, Zaions, SMS App with the live plans (Free $0, Pro $9.99, Family $8/seat); DocItem points at the same ids | every page: Person, Zaions, offers equal the plans | LIVE_PROOF |
| Slashless canonical | SA-P26 | Live `/compare/bird/` canonical was `/compare/bird` (DocItem wrapper overrode Docusaurus's own) | `src/theme/DocItem/Layout`: wrapper no longer sets canonical/og:url; TechArticle url slashed | one self-canonical in the slashed form, sitemap == canonicals | LIVE_PROOF |
| Link law | SA-P24 | No rule for Markdown links | `plugins/external-links.ts` + `src/data/linkPolicy.ts` | third-party nofollow, ours do-follow, on every page | LIVE_PROOF |
| #2 footer contrast | a11y | Footer links used `--ifm-color-secondary` (#1f2933) on #303846 | `src/css/custom.css` `.footer--dark` own colours: 8.7:1 text, 11.8:1 titles | rendered light and dark | LIVE_PROOF |
| Facts | n/a | Docs said dual-SIM was unsupported and missed `READ_PHONE_STATE`, the audio pair and `AD_ID` | `docs/how-to/auth-and-devices/grant-sms-permissions.md`, `docs/reference/permissions.md`, from the shipped manifest | n/a | LIVE_PROOF |

Fail before: `yarn seo:contract` on the previous build reported 287 problems (no Person graph or Zaions on any page, no offers, no More from Zaions, slashless canonicals on the compare pages). Pass after: `seo-contract: build passes`. `/search/` (the local search plugin's client-side results page, noindex by the plugin, never in the sitemap) is exempt with the 404 page.

### Pending
| Box | Why not done | Who | Next action |
|---|---|---|---|
| Compare pages | Rival data past the 14/30-day refresh window | agent | `/comparison-hub` refresh |
| `/ecosystem/<id>` pages, ten locales | Outside #2 | agent | `/ecosystem`, `/languages` runs |
| Google outcome | Indexing is Google's | owner/desktop agent | URL Inspection + request indexing for `/` |

### Retest
```bash
curl -s https://smsapp-docs.aoneahsan.com/ | grep -c 'FAQPage'
curl -s https://smsapp-docs.aoneahsan.com/compare/bird/ | grep -oi '<link[^>]*canonical[^>]*>'
curl -s -o /dev/null -w '%{http_code}\n' https://smsapp-docs.aoneahsan.com/ecosystem/
```

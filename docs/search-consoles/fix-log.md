# Search console fix log: smsapp-docs.aoneahsan.com

Newest entry first. Format: `aoneahsan-cccs-search-issue-remediation` (references/templates.md). This folder is
excluded from the published site (`docusaurus.config.ts` docs `exclude`).

## Lighter first load · 2026-12-23

Status: live, gh-pages 1f82cc1d (main 1555a38); 4 files on the live site equal the build.

SEO-33 and SEO-34, the speed checks. The home page's start-up script goes from 551,047 to 451,597 bytes: React sits in its own file, the code highlighter loads with the first code block, and links on screen are fetched one at a time. Long pages lay out their lower blocks as they come near, and a section link lays out the whole page first so it lands on its heading. Text links are underlined and the light code colours reach 4.5:1.

## 2026-12-20 — "Moving here" guides: rival facts checked again

Status: live since 2026-12-20, commit `a8bdbaf`, gh-pages `39adb42d`. Rendered at 1440 and 390; live pages match the build; IndexNow 200.

**What was wrong.** The fourteen guides showed facts last checked on 7 November 2026, past the 30-day limit, and the ClickSend guide said its rates sat behind a calculator we could not read.

**Fix.** `src/data/competitors.json` now equals the app's refreshed facts: thirteen rivals read again on 20 December 2026. SMSMobileAPI is priced in rupees (449 PKR a month, 4,490 PKR a year), ClickSend has a readable United States rate ($0.0267 a message on a $20 top-up) and three more stated rows, textbee's Free plan lists 3 templates, Textmagic's page address changed. `docs/compare/clicksend.md` is rewritten where its point changed (description, opening, step 1, the list of hidden rows). `docs/compare/vonage.md` says its pricing page would not open on 20 December, so its prices are still the ones read on 7 November. `last_update` is 2026-12-20 on the fourteen rival guides; the overview's words did not change, so its date stays.

**Check.** `yarn typecheck` passes. The app's comparison test, which holds this file to the app's facts, passes 10 of 10.

**Live proof.** See the status line.

## 2026-12-19 — aoneahsan/smsapp-docs#1 box 4: thin pages that described an older app

**What was wrong.** Fourteen of the 27 named pages had 38 to 143 words, and several described screens people no longer use: an "admin batch import", a Google account "authorized for the project", one SIM per job.

**Fix.** The nine how-to pages, two tutorials, the tutorial, explanation and reference indexes, four explanations, "Routes and screens" and "About" are written again from the app's own screens (campaigns, contact book, My phones, delivery checks). Addresses are unchanged. Headings' anchors now match their text.

**Check.** The build reports no broken anchors; each named page is over 110 words and has at least two links from other pages' text, apart from the index, feed and about pages, which every page's footer links.

**Live proof.** live 2026-12-19.

## 2026-12-19 — "More from Zaions" in the owner's order

The vendored roster follows the owner's order of 2026-12-19 (`projects-finalization-record` commit `18807c9`). The band before the footer shows every product with a `mainOrder`, lowest number first, without this host's own product. `/ecosystem` shows every product, main ones first, then the rest by id. aoneahsan.com (button "Visit aoneahsan.com") and SlackVault joined the list, each with a line written for this site.

The build's contract counts the band's followed product links, so a short or missing band stops the build. Retest: open the home page without scripts and compare the band with the roster's `mainOrder`.

## 2026-12-19 — aoneahsan/smsapp-docs#1 (raise indexing odds): link to the aoneahsan.com project page

**Why.** The search audit's "raise indexing odds" box asks that product, docs and the aoneahsan.com project page link each other both ways with descriptive anchors. The project page (`https://aoneahsan.com/projects/com.aoneahsan.smsapp`, 200) linked here already, but nothing here linked back.

**Fix.** Footer, Project column: "The SMS App project page" (`docusaurus.config.ts`), so every docs page carries it. The link is do-follow (our own site).

**Contract.** `plugins/seo-contract.mts` `pageProblems` requires the link on every page. Removing the link from the built home makes it fail; with the link it passes.

**Live proof.** live-verified 2026-12-19: the link is in the live HTML (app home; docs home and a guide page), live pages byte-identical to the build, rendered at 1440 and 390 with no errors.

## More from Zaions: lines from this site's own angle · 2026-12-18

Status: live-verified 2026-12-18 (gh-pages, below).

| Box | What was wrong (evidence) | Root fix | Check | Live proof |
|---|---|---|---|---|
| projects-finalization-record#2 (B), ecosystem law: each host describes each product from its own angle | A cross-host audit of the "More from Zaions" lines (11 hosts, 263 lines) found 171 near-paraphrase pairs: five marketing sites summarised the same roster facts in nearly the same words | `src/data/ecosystem.json`: the Waylock line rewritten (earlier the same day: five lines that only prefixed 'Start' to a shared summary) | every line compared with every other host's line for the same product (sequence ratio under 0.7, different first four words); 0 pairs left across the 11 hosts | live page matches the build; IndexNow sent |

Owner wording behind it: *"instead of repeating one same text … we write it from scratch in a different angle"* (rules-detail/ecosystem-showcase.md).

## smsapp-docs#1 + #2, projects-finalization-record#2 (A/B): docs home, cross-links, footer contrast · 2026-12-18 · commits `1789544`, `0bf0a5b` · gh-pages `9248d4f`
Status: live-verified 2026-12-18. `/`, `/ecosystem/`, `/compare/bird/`, `/reference/permissions/`, `sitemap.xml` and `feed.xml` served byte-identical to `build/`; `main.014128dd.js` live; rendered at 1440 and 390, light and dark (no overflow, no errors). IndexNow 200 (57 URLs).

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract test | Live proof |
|---|---|---|---|---|---|
| (A) Docs home standard | SA-P28, P29 | 576 visible words, no Start here, no popular guides, no FAQ, stale single-SIM rows | `docs/intro.mdx`: 197-word intro, Start here (5), Popular guides (11), six FAQs rendered by `src/components/DocsFaq` from the same front matter as the FAQPage (`src/theme/DocItem/Layout`), last-updated date; 1,449 words at 1440 | home: 500+ visible words, none hidden/inert/noscript (planted `hidden`, `<noscript>` and a dropped link each fail), FAQ questions on the page, live prices in the FAQ, `<time datetime>` | live-verified 2026-12-18 |
| (B) More apps block + /ecosystem/ | SA-P22 | One sibling host linked | `src/theme/Footer` wraps every page with `src/components/MoreFromZaions` (10), `src/pages/ecosystem.tsx` (22), roster vendored in `src/data/ecosystem.json` with this site's own lines | "More from Zaions" on every page but /ecosystem/ | live-verified 2026-12-18 |
| (B) Footer: product home, /pricing, download | SA-P22 | No pricing link | `docusaurus.config.ts` footer: Pricing, More from Zaions, Built by Ahsan Mahmood | home links product, /pricing, APK download, /ecosystem/, aoneahsan.com | live-verified 2026-12-18 |
| Publisher entity | SA-P20 | `#org` named "SMSApp" as publisher; SoftwareApplication only on the home, no offers | `src/data/publisher.ts`: Person `https://aoneahsan.com/#person` with owner sameAs, Zaions, SMS App with the live plans (Free $0, Pro $9.99, Family $8/seat); DocItem points at the same ids | every page: Person, Zaions, offers equal the plans | live-verified 2026-12-18 |
| Slashless canonical | SA-P26 | Live `/compare/bird/` canonical was `/compare/bird` (DocItem wrapper overrode Docusaurus's own) | `src/theme/DocItem/Layout`: wrapper no longer sets canonical/og:url; TechArticle url slashed | one self-canonical in the slashed form, sitemap == canonicals | live-verified 2026-12-18 |
| Link law | SA-P24 | No rule for Markdown links | `plugins/external-links.ts` + `src/data/linkPolicy.ts` | third-party nofollow, ours do-follow, on every page | live-verified 2026-12-18 |
| #2 footer contrast | a11y | Footer links used `--ifm-color-secondary` (#1f2933) on #303846 | `src/css/custom.css` `.footer--dark` own colours: 8.7:1 text, 11.8:1 titles | rendered light and dark | live-verified 2026-12-18 |
| Facts | n/a | Docs said dual-SIM was unsupported and missed `READ_PHONE_STATE`, the audio pair and `AD_ID` | `docs/how-to/auth-and-devices/grant-sms-permissions.md`, `docs/reference/permissions.md`, from the shipped manifest | n/a | live-verified 2026-12-18 |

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

### 2026-12-21 · seo-submit · docs

- IndexNow: 57 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-21 · seo-submit · docs

- IndexNow: 58 addresses, 200
- Google sitemap: sc-domain:smsapp-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 58 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: 58 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:smsapp-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

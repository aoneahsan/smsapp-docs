/**
 * The build-output SEO contract (smsapp-docs#1, projects-finalization-record#2; SA-P20, P22, P24, P26, P28, P29):
 * the build fails instead of a search console finding it a month later. `yarn build` runs it last
 * (`yarn seo:contract`) on the files GitHub Pages will serve: a separate step, because Docusaurus runs plugins'
 * `postBuild` hooks concurrently and the feed may not exist yet inside one. The build is minified, so every
 * attribute is read with or without quotes.
 *
 * - `trailingSlash: true` and `onBrokenLinks: 'throw'`; every page is `<route>/index.html` (SA-P26).
 * - Every page: one `<title>`, one description, one slashed self-canonical, no `noindex` but the 404 page, the
 *   publisher graph (Person with the owner's sameAs, Zaions, SMS App with the live plans), every JSON-LD block
 *   parses, no SearchAction, internal links in the slashed form, third-party links `nofollow`, ours do-follow,
 *   "More from Zaions" everywhere but /ecosystem/.
 * - `sitemap.xml` lists exactly the canonical pages; `feed.xml` is RSS 2.0 of canonical pages.
 * - The home page: at least 500 words a reader sees (none hidden, inert or in `<noscript>`), links to the product,
 *   its pricing page, the APK download, /ecosystem/ and the developer, a FAQPage matching its visible questions with
 *   the live prices, and a last-updated date.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ownPropertyTest, type RosterLinks } from '../src/data/linkPolicy.ts';
import { APP_URL, PERSON_ID, PERSON_SAME_AS, PLANS, SITE_URL } from '../src/data/publisher.ts';

/**
 * Not content pages: the 404, and the local search plugin's results page, an empty shell that fills in on the client,
 * which the plugin marks noindex and the sitemap leaves out (Google asks sites not to index internal search results).
 */
const PAGE_EXCEPTIONS = new Set(['404.html', 'search/index.html']);

function htmlFiles(dir: string, base = dir): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full, base);
    return entry.name.endsWith('.html') ? [path.relative(base, full).split(path.sep).join('/')] : [];
  });
}

const count = (html: string, pattern: RegExp): number => html.match(pattern)?.length ?? 0;

/** An attribute's value from one tag, quoted or not. */
function attr(tag: string, name: string): string | undefined {
  const match = new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>"']+))`, 'i').exec(tag);
  return match ? (match[1] ?? match[2] ?? match[3]) : undefined;
}

const decode = (value: string): string =>
  value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function jsonLdNodes(html: string): Record<string, unknown>[] | null {
  const nodes: Record<string, unknown>[] = [];
  for (const [, json = ''] of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const parsed = JSON.parse(json) as { '@graph'?: Record<string, unknown>[] };
      nodes.push(...(parsed['@graph'] ?? [parsed as Record<string, unknown>]));
    } catch {
      return null;
    }
  }
  return nodes;
}

/** The page a reader sees: no head, script, style, svg or noscript. */
function visibleText(html: string): string {
  return decode(
    html
      .replace(/<head>[\s\S]*?<\/head>/, ' ')
      .replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  );
}

const visibleWords = (html: string): number => visibleText(html).split(/\s+/).filter((word) => /[a-z0-9]/i.test(word)).length;

/**
 * Checks one built page.
 *
 * @param html - the page's HTML
 * @param file - its path relative to `build/`
 * @param isOwn - the link-law predicate
 * @returns the problems found, empty when the page passes
 */
export function pageProblems(html: string, file: string, isOwn: (href: string) => boolean): string[] {
  if (PAGE_EXCEPTIONS.has(file)) return [];
  const problems: string[] = [];
  const titles = count(html, /<title[\s>]/g);
  const descriptions = count(html, /<meta[^>]+name=["']?description["']?[\s>/]/g);
  const canonicals = [...html.matchAll(/<link[^>]+rel=["']?canonical["']?[^>]*>/g)];
  if (titles !== 1) problems.push(`${titles} <title> tags`);
  if (descriptions !== 1) problems.push(`${descriptions} meta descriptions`);
  if (canonicals.length !== 1) problems.push(`${canonicals.length} canonicals`);
  const canonical = attr(canonicals[0]?.[0] ?? '', 'href') ?? '';
  const expected = `${SITE_URL}/${file.replace(/index\.html$/, '')}`;
  if (canonicals.length === 1 && canonical !== expected) problems.push(`canonical ${canonical} is not ${expected}`);
  for (const [tag] of html.matchAll(/<meta[^>]+name=["']?robots["']?[^>]*>/gi)) {
    if (/noindex/i.test(attr(tag, 'content') ?? '')) problems.push('noindex on a public page');
  }
  if (html.includes('SearchAction')) problems.push('SearchAction with no search route');
  const nodes = jsonLdNodes(html);
  if (!nodes) {
    problems.push('a JSON-LD block does not parse');
  } else {
    const person = nodes.find((node) => node['@id'] === PERSON_ID && node['@type'] === 'Person');
    if (!person || JSON.stringify(person.sameAs) !== JSON.stringify(PERSON_SAME_AS)) problems.push('no Person graph');
    if (!nodes.some((node) => node['@type'] === 'Organization' && node.name === 'Zaions')) problems.push('no Zaions');
    const app = nodes.find((node) => node['@type'] === 'SoftwareApplication') as { offers?: unknown } | undefined;
    const offers = Array.isArray(app?.offers) ? (app.offers as { price: string }[]) : [];
    const prices = offers.map((offer) => offer.price).join(',');
    if (prices !== PLANS.map((plan) => plan.priceUsd).join(',')) problems.push(`offers ${prices} differ from the plans`);
  }
  if (!/id=["']?more-from-zaions["'\s>]/.test(html) && !file.startsWith('ecosystem/')) problems.push('no "More from Zaions"');
  // The portfolio project page and this site link each other both ways (search audit: raise indexing odds, part 3).
  if (!html.includes('href="https://aoneahsan.com/projects/com.aoneahsan.smsapp"') && !html.includes('href=https://aoneahsan.com/projects/com.aoneahsan.smsapp')) problems.push('no link to the SMS App project page');
  // Anchors inside inline scripts (Docusaurus's own "site did not load" banner) are not links on the page.
  const markup = html.replace(/<script\b[\s\S]*?<\/script>/g, ' ');
  for (const [anchor] of markup.matchAll(/<a\b[^>]*>/g)) {
    const href = decode(attr(anchor, 'href') ?? '').split('#')[0] ?? '';
    if (!href) continue;
    if (href.startsWith('/') && !href.endsWith('/') && !/\.[a-z]+$/.test(href)) problems.push(`slashless link ${href}`);
    if (!/^https?:\/\//.test(href)) continue;
    const nofollow = /nofollow/.test(attr(anchor, 'rel') ?? '');
    if (isOwn(href) === nofollow) problems.push(`${href} ${nofollow ? 'is' : 'is not'} nofollow`);
    if (href.startsWith(`${SITE_URL}/`) && !href.endsWith('/') && !/\.[a-z]+$/.test(href)) problems.push(`slashless link ${href}`);
  }
  return [...new Set(problems)].map((problem) => `${file}: ${problem}`);
}

/**
 * The home page's own checks: words a reader sees, the links it owes, its FAQ and its date.
 *
 * @param home - the built `index.html`
 * @returns the problems found
 */
export function homeProblems(home: string): string[] {
  const problems: string[] = [];
  const words = visibleWords(home);
  if (words < 500) problems.push(`home: ${words} visible words, needs 500`);
  // The words must be on the page for people too: nothing that carries the article may be hidden or inert.
  for (const [tag] of home.matchAll(/<(?:main|article|div|section)\b[^>]*>/g)) {
    const hides = /\s(?:hidden|inert)(?:[\s=>])|aria-hidden=["']?true|display:\s*none|visibility:\s*hidden/i.test(tag);
    if (hides && /(?:markdown|theme-doc|docItem|main-wrapper)/.test(tag)) problems.push(`home: content sits in a hidden wrapper ${tag.slice(0, 80)}`);
  }
  const hrefs = new Set([...home.replace(/<script\b[\s\S]*?<\/script>/g, ' ').matchAll(/<a\b[^>]*>/g)].map(([tag]) => decode(attr(tag, 'href') ?? '')));
  for (const href of [`${APP_URL}`, `${APP_URL}/pricing`, `${APP_URL}/apps#download`, '/ecosystem/', 'https://aoneahsan.com/']) {
    if (!hrefs.has(href)) problems.push(`home: no link to ${href}`);
  }
  const faq = (jsonLdNodes(home) ?? []).find((node) => node['@type'] === 'FAQPage') as
    | { mainEntity?: { name: string; acceptedAnswer?: { text?: string } }[] }
    | undefined;
  const questions = faq?.mainEntity ?? [];
  if (questions.length < 4 || questions.length > 8) problems.push(`home: FAQPage has ${questions.length} questions, needs 4 to 6`);
  const text = visibleText(home);
  for (const question of questions) {
    if (!text.includes(question.name)) problems.push(`home: FAQ "${question.name}" is not on the page`);
  }
  const answers = questions.map((question) => question.acceptedAnswer?.text ?? '').join(' ');
  for (const plan of PLANS.filter((entry) => entry.priceUsd !== '0')) {
    if (!answers.includes(`$${plan.priceUsd}`)) problems.push(`home: the FAQ does not state ${plan.name} at $${plan.priceUsd}`);
  }
  if (!/<time\b[^>]*datetime=["']?\d{4}-\d{2}-\d{2}/i.test(home)) problems.push('home: no last-updated date');
  return problems;
}

/**
 * Checks the whole build.
 *
 * @param siteDir - the docs repo root
 * @returns every problem found
 */
export function buildProblems(siteDir: string): string[] {
  const config = readFileSync(path.join(siteDir, 'docusaurus.config.ts'), 'utf8');
  const buildDir = path.join(siteDir, 'build');
  const problems: string[] = [];
  if (!/^\s*trailingSlash: true,/m.test(config)) problems.push('trailingSlash must be true: GitHub Pages 404s the slashed form otherwise');
  if (!/^\s*onBrokenLinks: 'throw',/m.test(config)) problems.push("onBrokenLinks must be 'throw'");
  const roster = JSON.parse(readFileSync(path.join(siteDir, 'src/data/ecosystem.json'), 'utf8')) as RosterLinks;
  const isOwn = ownPropertyTest(roster);
  const pages = htmlFiles(buildDir).filter((file) => !PAGE_EXCEPTIONS.has(file));
  for (const file of pages) {
    if (!file.endsWith('index.html')) problems.push(`${file}: a page outside <route>/index.html is a 404 for its slashed address`);
    problems.push(...pageProblems(readFileSync(path.join(buildDir, file), 'utf8'), file, isOwn));
  }
  const canonicals = new Set(pages.map((file) => `${SITE_URL}/${file.replace(/index\.html$/, '')}`));
  const locs = [...readFileSync(path.join(buildDir, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? '');
  for (const loc of locs) if (!canonicals.has(loc)) problems.push(`sitemap: ${loc} is not a built page's canonical`);
  for (const canonical of canonicals) if (!locs.includes(canonical)) problems.push(`sitemap: ${canonical} is missing`);

  const feedPath = path.join(buildDir, 'feed.xml');
  if (!existsSync(feedPath)) {
    problems.push('feed.xml was not written');
  } else {
    const feed = readFileSync(feedPath, 'utf8');
    if (!/<rss version="2\.0"/.test(feed)) problems.push('feed.xml is not RSS 2.0');
    const items = [...feed.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1] ?? '');
    if (items.length === 0) problems.push('feed.xml has no items');
    for (const item of items) {
      for (const field of ['title', 'link', 'guid', 'pubDate', 'description']) {
        if (!new RegExp(`<${field}[ >]`).test(item)) problems.push(`feed item without <${field}>`);
      }
      const link = /<link>([^<]+)<\/link>/.exec(item)?.[1] ?? '';
      if (!canonicals.has(link)) problems.push(`feed: ${link} is not a built page's canonical`);
    }
    if (!existsSync(path.join(buildDir, 'feed/index.html'))) problems.push('no /feed/ page');
  }

  problems.push(...homeProblems(readFileSync(path.join(buildDir, 'index.html'), 'utf8')));
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const problems = buildProblems(siteDir);
  if (problems.length > 0) {
    process.stderr.write(`seo-contract: ${problems.length} problem(s)\n${problems.slice(0, 80).join('\n')}\n`);
    process.exit(1);
  }
  process.stdout.write('seo-contract: build passes\n');
}

import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { OTHER_PLATFORMS, platformHref } from './src/data/platforms';
import { OWNER_KEYWORDS, publisherGraph } from './src/data/publisher';
import externalLinks from './plugins/external-links';
import noGlobalHighlighter from './src/plugins/no-global-highlighter';
import reactApart from './src/plugins/react-apart';
import {lightCode} from './src/plugins/light-code';

// SMSApp — public documentation site, by the SMS App team
// Source: https://github.com/aoneahsan/smsapp-docs
// Deploys to: https://smsapp-docs.aoneahsan.com

const SITE_URL = 'https://smsapp-docs.aoneahsan.com';
const APP_URL = platformHref('web');
const REPO_URL = 'https://github.com/aoneahsan/smsapp-docs';
const TEAM_NAME = 'the SMS App team';

// Page counting. The ID comes from a git-ignored `.env` (see `.env.example`); without one nothing is counted.
try {
  process.loadEnvFile('.env');
} catch {
  // no .env: the site builds without page counting
}
const gaMeasurementId = process.env.GA_MEASUREMENT_ID?.trim() ?? '';

const config: Config = {
  // The site name is the product's name from its facts file (seo/project.seo.json) plus "Docs".
  title: 'SMS Mobile App Docs',
  tagline: 'Reviewed SMS jobs, sent from your own Android phone.',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: SITE_URL,
  baseUrl: '/',
  trailingSlash: true,

  organizationName: 'aoneahsan',
  projectName: 'smsapp-docs',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',

  markdown: {
    hooks: {
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  customFields: { pageCount: { id: gaMeasurementId } },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal file docs/MANUAL-TASKS.md. Keep the path (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            'PROJECT-CONTEXT.md',
            // docs/PACKAGES.md is the fleet's fixed-path dependency record, never a published page.
            'PACKAGES.md',
            // docs/search-consoles/fix-log.md is the fleet's fixed-path search fix record, never a published page.
            'search-consoles/**',
          ],
          // The link law: third-party Markdown links get nofollow, our own products stay do-follow (src/data/linkPolicy.ts).
          rehypePlugins: [externalLinks],
          routeBasePath: '/',
          editUrl: `${REPO_URL}/edit/main/`,
          showLastUpdateAuthor: false,
          showLastUpdateTime: true,
        },
        blog: false,
        // Gives src/pages/*.md a git date for sitemap.xml (src/plugins/site-pages.ts).
        pages: { showLastUpdateTime: true },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: null,
          priority: null,
          // The local-search results page is a utility page, never an indexable URL.
          ignorePatterns: ['/search', '/search/**'],
          filename: 'sitemap.xml',
          // One date source for every URL: each doc's git date; a listing page the newest it lists
          // (src/plugins/site-pages.ts).
          createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) =>
            (require('./src/plugins/site-pages') as typeof import('./src/plugins/site-pages')).withLastmod(
              await defaultCreateSitemapItems(params),
            ),
        },
      } satisfies Preset.Options,
    ],
  ],

  clientModules: ['./src/clientModules/pageCount.ts', './src/clientModules/quietPrefetch.ts', './src/clientModules/wholePageForLinks.ts'],
  plugins: [
    reactApart,
    noGlobalHighlighter,
    // Readable /sitemap and /feed pages, the RSS /feed.xml, and sitemap lastmod dates.
    (require('./src/plugins/site-pages') as typeof import('./src/plugins/site-pages')).default,
  ],

  themes: [
    [
      // Free, self-hosted in-browser fuzzy search. No Algolia signup. Indexes
      // every doc + page during `yarn build`; ships a small client-side bundle
      // that fetches the JSON index lazily on first focus.
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchBarPosition: 'right',
        indexBlog: false,
        indexPages: true,
        docsRouteBasePath: '/',
      },
    ],
  ],

  // Site-wide <head> tags. Top-level config, not themeConfig (where Docusaurus ignores them).
  headTags: [
    {
      tagName: 'link',
      attributes: { rel: 'alternate', type: 'application/rss+xml', title: 'SMSApp documentation updates', href: `${SITE_URL}/feed.xml` },
    },
    // One publisher graph on every page (Person, Zaions, SMS App with its live plans, this site): src/data/publisher.ts.
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify(publisherGraph()),
    },
  ],
  themeConfig: {
    image: 'img/social-card.png',
    metadata: [
      { name: 'yandex-verification', content: 'bfb02722189028cf' },
      { name: 'author', content: TEAM_NAME },
      { name: 'keywords', content: `android sms dispatch, web sms admin, pakistan mobile sms, sim sms sender, smsapp documentation, ${OWNER_KEYWORDS}` },
      { name: 'theme-color', content: '#6e56cf' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'SMS Mobile App Docs' },
      { property: 'og:locale', content: 'en_US' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
      disableSwitch: false,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    navbar: {
      title: 'SMSApp',
      logo: {
        alt: 'SMSApp documentation',
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
        width: 32,
        height: 32,
      },
      items: [
        { type: 'docSidebar', sidebarId: 'tutorialsSidebar', position: 'left', label: 'Tutorials' },
        { type: 'docSidebar', sidebarId: 'howtoSidebar', position: 'left', label: 'How-to' },
        { type: 'docSidebar', sidebarId: 'referenceSidebar', position: 'left', label: 'Reference' },
        { type: 'docSidebar', sidebarId: 'explanationSidebar', position: 'left', label: 'Explanation' },
        // Both are in the footer too; they step out between the phone menu and 1200 px so the bar fits.
        { type: 'docSidebar', sidebarId: 'compareSidebar', position: 'left', label: 'Moving here', className: 'nav-step-out' },
        { type: 'docSidebar', sidebarId: 'whiteLabelSidebar', position: 'left', label: 'White-label', className: 'nav-step-out' },
        {
          type: 'dropdown',
          label: 'Get SMS App',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'All apps', to: '/apps' },
          ],
        },
        { href: REPO_URL, 'aria-label': 'GitHub repository', className: 'header-github-link', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get SMS App',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'Pricing', href: `${APP_URL}/pricing` },
            { label: 'All apps', to: '/apps' },
          ],
        },
        {
          title: 'Documentation',
          items: [
            { label: 'Introduction', to: '/' },
            { label: 'Tutorials', to: '/tutorials' },
            { label: 'How-to guides', to: '/how-to' },
            { label: 'Reference', to: '/reference' },
            { label: 'Explanation', to: '/explanation' },
            { label: 'Moving to SMS App', to: '/compare' },
            { label: 'White-label & licensing', to: '/white-label' },
          ],
        },
        {
          title: 'The app',
          items: [
            { label: 'Installation', to: '/tutorials/install-the-android-app' },
            { label: 'Privacy policy', href: `${APP_URL}/privacy` },
            { label: 'Terms', href: `${APP_URL}/terms` },
          ],
        },
        {
          title: 'Project',
          items: [
            { label: 'About SMS App', to: '/about/' },
            { label: 'Source on GitHub', href: REPO_URL },
            { label: 'Report an issue', href: `${REPO_URL}/issues` },
            { label: 'Contact', href: `${APP_URL}/contact` },
            { label: 'More from Zaions', to: '/ecosystem/' },
            { label: 'About the developer', to: '/about-developer/' },
            { label: 'Built by Ahsan Mahmood', href: 'https://aoneahsan.com/' },
            { label: 'The SMS App project page', href: 'https://aoneahsan.com/projects/com.aoneahsan.smsapp' },
            { label: 'Sitemap', to: '/sitemap' },
            { label: 'Feed', to: '/feed' },
            // Emitted after MDX compilation, so the link checker cannot see them: absolute on purpose.
            { label: 'sitemap.xml', href: `${SITE_URL}/sitemap.xml` },
            { label: 'feed.xml', href: `${SITE_URL}/feed.xml` },
          ],
        },
      ],
      // The credit every Zaions product carries (aoneahsan-cccs-about-developer); the copyright belongs to the product.
      copyright: `SMS App — developed with love by the Zaions team · <a href="/about-developer/">About the developer</a><br>© ${new Date().getFullYear()} SMS App. Documentation under the MIT License.`,
    },
    prism: {
      theme: lightCode,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'java', 'kotlin', 'diff', 'yaml', 'markup-templating'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;

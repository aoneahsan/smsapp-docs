/**
 * The link law for this docs site (owner, 2026-11-25): every link to one of the owner's own products, docs sites
 * or profiles is do-follow; every other third-party link carries `nofollow`. One list, read by the Markdown rehype
 * plugin (`plugins/external-links.ts`) and by the build-output contract (`plugins/seo-contract.ts`).
 *
 * Hosts are listed, never wildcarded: `*.aoneahsan.com` would also bless hosts the owner never published. The
 * sibling products come from `ecosystem.json` (vendored from the fleet roster), which each caller reads and passes in:
 * this file is loaded by Docusaurus's config loader, by plain Node (the contract) and by webpack, and a JSON import
 * is not spelled the same way in all three.
 */

/** The fields this policy reads from `ecosystem.json`. */
export interface RosterLinks {
  products: { url: string; docsUrl?: string | null }[];
}

interface OwnProperty {
  host: string;
  /** When set, the path must equal it or continue it at a segment boundary. */
  pathPrefix?: string;
}

const rosterProperties = (roster: RosterLinks): OwnProperty[] =>
  roster.products.flatMap((product) =>
    [product.url, product.docsUrl].flatMap((href) => {
      if (!href) return [];
      const url = new URL(href);
      const path = url.pathname.replace(/\/+$/, '');
      return [{ host: url.hostname, ...(path ? { pathPrefix: path } : {}) }];
    }),
  );

const FIXED_PROPERTIES: readonly OwnProperty[] = [
  { host: 'smsapp.aoneahsan.com' },
  { host: 'smsapp-docs.aoneahsan.com' },
  { host: 'aoneahsan.com' },
  { host: 'zaions.com' },
  { host: 'lifewellapp.com' },
  { host: 'playrentparty.com' },
  { host: 'nativeupdate.com' },
  { host: 'emporacommerce.com' },
  { host: 'github.com', pathPrefix: '/aoneahsan' },
  { host: 'linkedin.com', pathPrefix: '/in/aoneahsan' },
  { host: 'npmjs.com', pathPrefix: '/~aoneahsan' },
  { host: 'upwork.com', pathPrefix: '/freelancers/aoneahsan' },
  { host: 'orcid.org', pathPrefix: '/0009-0006-2311-8687' },
];

const bareHost = (host: string): string => host.toLowerCase().replace(/^www\./, '');

/**
 * Builds the own-property test for this site.
 *
 * @param roster - the parsed `ecosystem.json`
 * @returns a predicate: is this absolute URL one of the owner's own products, docs sites or profiles? Relative
 *   paths, `mailto:` and unparseable input answer false.
 */
export function ownPropertyTest(roster: RosterLinks): (href: string) => boolean {
  const properties = [...FIXED_PROPERTIES, ...rosterProperties(roster)];
  return (href) => {
    if (!/^https?:\/\//i.test(href)) return false;
    let url: URL;
    try {
      url = new URL(href);
    } catch {
      return false;
    }
    const path = url.pathname.toLowerCase().replace(/\/+$/, '');
    return properties.some((entry) => {
      if (bareHost(entry.host) !== bareHost(url.hostname)) return false;
      if (!entry.pathPrefix) return true;
      const prefix = entry.pathPrefix.toLowerCase();
      return path === prefix || path.startsWith(`${prefix}/`);
    });
  };
}

/** The `rel` a third-party link must carry. */
export const REL_THIRD_PARTY = 'nofollow noopener noreferrer';

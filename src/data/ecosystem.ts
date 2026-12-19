/**
 * The other products by the same developer, for "More from Zaions" (every page) and /ecosystem/.
 *
 * `ecosystem.json` is vendored from `projects-finalization-record/ecosystem/products.json` (its `sourceCommit`), with
 * this site's own card line per product. SMS App itself is never in it, and it is filtered again here so a later
 * copy cannot slip it back in.
 */
import roster from './ecosystem.json';

export interface EcosystemProduct {
  id: string;
  name: string;
  visitName?: string;
  category: string;
  url: string;
  docsUrl?: string | null;
  line: string;
  facts: string[];
}

const CURRENT_PRODUCT_ID = 'smsapp';

export const ECOSYSTEM_PRODUCTS: readonly EcosystemProduct[] = (roster.products as EcosystemProduct[]).filter(
  (product) => product.id !== CURRENT_PRODUCT_ID,
);

export const ECOSYSTEM_FEATURED: readonly EcosystemProduct[] = roster.featured.flatMap((id) =>
  ECOSYSTEM_PRODUCTS.filter((product) => product.id === id),
);

export const ECOSYSTEM_VENDORED_ON: string = roster.vendoredOn;

export const CATEGORY_LABELS: Record<string, string> = {
  portfolio: 'Portfolio',
  'web-app': 'Web app',
  'mobile-app': 'Android app',
  package: 'npm package',
  'wordpress-plugin-saas': 'WordPress plugin',
  'desktop-app-cli': 'Desktop app and command line',
  'saas-package': 'Service and SDKs',
  'browser-extension': 'Browser extension',
};

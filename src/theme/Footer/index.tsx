import type { ReactNode } from 'react';
import Footer from '@theme-original/Footer';
import type FooterType from '@theme/Footer';
import type { WrapperProps } from '@docusaurus/types';
import { useLocation } from '@docusaurus/router';
import MoreFromZaions from '@site/src/components/MoreFromZaions';

type Props = WrapperProps<typeof FooterType>;

/**
 * Wraps the classic footer so "More from Zaions" sits above it on every page, prerendered into each page's HTML.
 * The /ecosystem/ page already lists every product, so it skips the band.
 */
export default function FooterWrapper(props: Props): ReactNode {
  const onEcosystemPage = useLocation().pathname.startsWith('/ecosystem');
  return (
    <>
      {onEcosystemPage ? null : <MoreFromZaions />}
      <Footer {...props} />
    </>
  );
}

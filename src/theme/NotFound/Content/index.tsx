import type { ReactNode } from 'react';
import Head from '@docusaurus/Head';
import Content from '@theme-original/NotFound/Content';
import type ContentType from '@theme/NotFound/Content';
import type { WrapperProps } from '@docusaurus/types';

type Props = WrapperProps<typeof ContentType>;

/**
 * The 404 page as Docusaurus draws it, marked `noindex` so an address that does not exist is never indexed. The
 * page itself is unchanged.
 */
export default function NotFoundContent(props: Props): ReactNode {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex, follow" />
      </Head>
      <Content {...props} />
    </>
  );
}

import type { ReactNode } from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import { CATEGORY_LABELS, ECOSYSTEM_PRODUCTS, ECOSYSTEM_VENDORED_ON } from '@site/src/data/ecosystem';
import styles from './ecosystem.module.css';

const longDate = (day: string): string =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** /ecosystem/: every other live product by the developer who builds SMS App, with its site and docs. */
export default function EcosystemPage(): ReactNode {
  return (
    <Layout
      title="Products from Zaions"
      description="The other live products Ahsan Mahmood builds under Zaions, beside SMS App: where to start with each one, a few facts, and links to its site and docs."
    >
      <main className="container margin-vert--xl">
        <Heading as="h1">Products from Zaions</Heading>
        <p className={styles.lead}>
          SMS App is one of {ECOSYSTEM_PRODUCTS.length + 1} products Ahsan Mahmood builds under Zaions. The other{' '}
          {ECOSYSTEM_PRODUCTS.length} are listed here with the first thing you would do in each. None of them sends SMS
          or reads your contacts; each is its own product with its own site and, where it has one, its own docs.
        </p>
        <ul className={styles.grid}>
          {ECOSYSTEM_PRODUCTS.map((product) => (
            <li key={product.id} className={styles.card}>
              <span className={styles.category}>{CATEGORY_LABELS[product.category] ?? product.category}</span>
              <Heading as="h2" className={styles.name}>
                {product.name}
              </Heading>
              <p>{product.line}</p>
              <ul className={styles.facts}>
                {product.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <p className={styles.links}>
                <a href={product.url} target="_blank" rel="noopener">
                  Open {product.visitName ?? product.name}
                </a>
                {product.docsUrl ? (
                  <a href={product.docsUrl} target="_blank" rel="noopener">
                    {product.visitName ?? product.name} documentation
                  </a>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
        <p className={styles.updated}>Taken from the Zaions product roster on {longDate(ECOSYSTEM_VENDORED_ON)}.</p>
      </main>
    </Layout>
  );
}

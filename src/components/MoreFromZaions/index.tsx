import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import { ECOSYSTEM_FEATURED } from '@site/src/data/ecosystem';
import styles from './styles.module.css';

/**
 * "More from Zaions": ten of the developer's other products, above the footer on every docs page (rendered by the
 * `src/theme/Footer` wrapper, so it is in each page's prerendered HTML). Every link is do-follow: these are our own
 * products. Never SMS App itself.
 */
export default function MoreFromZaions(): ReactNode {
  return (
    <section className={styles.band} aria-labelledby="more-from-zaions">
      <div className="container">
        <h2 id="more-from-zaions" className={styles.title}>
          More from Zaions
        </h2>
        <p className={styles.lead}>
          SMS App is one of the products Ahsan Mahmood builds under Zaions. These are some of the others. None of them
          sends SMS or touches your phone's contacts; each link opens that product's own site.
        </p>
        <ul className={styles.grid}>
          {ECOSYSTEM_FEATURED.map((product) => (
            <li key={product.id} className={styles.card}>
              <h3 className={styles.name}>{product.name}</h3>
              <p>{product.line}</p>
              <a href={product.url} target="_blank" rel="noopener">
                Open {product.visitName ?? product.name}
              </a>
            </li>
          ))}
        </ul>
        <Link className={styles.all} to="/ecosystem/">
          Every product from Zaions
        </Link>
      </div>
    </section>
  );
}

import type { ReactNode } from 'react';
import { useDoc } from '@docusaurus/plugin-content-docs/client';
import Heading from '@theme/Heading';

interface Faq {
  question: string;
  answer: string;
}

/**
 * Renders a page's `faq` front matter as visible questions and answers. The same front matter feeds the page's
 * FAQPage JSON-LD (`src/theme/DocItem/Layout`), so the structured data can never say something the page does not.
 */
export default function DocsFaq(): ReactNode {
  const faq = (useDoc().frontMatter as { faq?: Faq[] }).faq ?? [];
  return (
    <div>
      {faq.map((item) => (
        <div key={item.question}>
          <Heading as="h3">{item.question}</Heading>
          <p>{item.answer}</p>
        </div>
      ))}
    </div>
  );
}

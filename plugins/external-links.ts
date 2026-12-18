/**
 * Rehype plugin: a Markdown link to a third party gets `rel="nofollow noopener noreferrer"` and a new tab; a link
 * to one of the owner's own properties keeps do-follow (`src/data/linkPolicy.ts`). JSX anchors written in MDX
 * already set their own `rel` and are left alone; the build-output contract checks both kinds.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ownPropertyTest, REL_THIRD_PARTY, type RosterLinks } from '../src/data/linkPolicy';

const roster = JSON.parse(
  readFileSync(path.join(__dirname, '..', 'src', 'data', 'ecosystem.json'), 'utf8'),
) as RosterLinks;
const isOwnProperty = ownPropertyTest(roster);

interface HastNode {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

function visit(node: HastNode): void {
  if (node.type === 'element' && node.tagName === 'a') {
    const href = String(node.properties?.href ?? '');
    if (/^https?:\/\//i.test(href) && !isOwnProperty(href)) {
      node.properties = { ...node.properties, rel: REL_THIRD_PARTY.split(' '), target: '_blank' };
    }
  }
  for (const child of node.children ?? []) visit(child);
}

/** The rehype attacher Docusaurus calls once per document. */
export default function externalLinks() {
  return (tree: HastNode): void => {
    visit(tree);
  };
}

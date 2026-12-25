import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { shareImageOf } from '../src/lib/page-meta';
import { shareCardPath, shareCardVersion } from '../src/lib/share-card';

const DIST = join(import.meta.dirname, '..', 'dist');
const SECTIONS = ['writing', 'work'] as const;

const entries = SECTIONS.flatMap((section) => {
  const directory = join(DIST, section);
  return existsSync(directory)
    ? readdirSync(directory).filter((file) => file.endsWith('.html')).map((file) => ({ section, slug: file.replace(/\.html$/, '') }))
    : [];
});

function pointsAtBuiltCard(image: URL, card: string): boolean {
  const built = join(DIST, card);
  return image.pathname === card && existsSync(built) && image.searchParams.get('v') === shareCardVersion(readFileSync(built));
}

it('gives every post and case study its own link-preview card, versioned so a site that cached an old card fetches the new one', () => {
  const missing = entries
    .map(({ section, slug }) => ({ page: `${section}/${slug}`, card: shareCardPath(section, slug), html: readFileSync(join(DIST, section, `${slug}.html`), 'utf8') }))
    .filter(({ card, html }) => !pointsAtBuiltCard(new URL(shareImageOf(html) ?? '/', 'https://agile-7.com'), card))
    .map(({ page, card }) => `${page} should point at ${card}, versioned by the built card`);

  expect(entries.length).toBeGreaterThan(0);
  expect(missing).toEqual([]);
});

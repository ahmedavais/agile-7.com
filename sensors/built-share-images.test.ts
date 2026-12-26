import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { shareImageOf } from '../src/lib/page-meta';
import { shareCardPath, shareCardVersion } from '../src/lib/share-card';

const DIST = join(import.meta.dirname, '..', 'dist');
const ENTRY = /^(writing|work)\//;

const pages = existsSync(DIST)
  ? readdirSync(DIST, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.html')).map((file) => file.replace(/\.html$/, ''))
  : [];

function cardOf(page: string): string {
  return shareCardPath(ENTRY.test(page) ? page : 'site');
}

function pointsAtBuiltCard(page: string): boolean {
  const image = new URL(shareImageOf(readFileSync(join(DIST, `${page}.html`), 'utf8')) ?? '/', 'https://agile-7.com');
  const built = join(DIST, cardOf(page));
  return image.pathname === cardOf(page) && existsSync(built) && image.searchParams.get('v') === shareCardVersion(readFileSync(built));
}

it('gives every post and case study its own link-preview card and every other page the site’s, versioned so a site that cached an old card fetches the new one', () => {
  const missing = pages.filter((page) => !pointsAtBuiltCard(page)).map((page) => `${page} should point at ${cardOf(page)}, versioned by the built card`);

  expect(pages.filter((page) => ENTRY.test(page)).length).toBeGreaterThan(0);
  expect(missing).toEqual([]);
});

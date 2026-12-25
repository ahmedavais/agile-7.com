import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { pagesLinkedOn } from '../src/lib/site-links';
import { OWNED_PLACES } from './owned-places';

const DIST = join(import.meta.dirname, '..', 'dist');
const OTHER_SITE = 'ahmedavais.com';

const pages = existsSync(DIST)
  ? readdirSync(DIST, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.html'))
  : [];

it(`links only to ${OTHER_SITE} pages the production watch checks`, () => {
  const linked = pages.flatMap((page) =>
    pagesLinkedOn(OTHER_SITE, readFileSync(join(DIST, page), 'utf8')).map((place) => ({ page, place })),
  );
  const unwatched = linked.filter(({ place }) => !OWNED_PLACES.includes(place)).map(({ page, place }) => `${page} → ${place}`);

  expect(linked.length).toBeGreaterThan(0);
  expect([...new Set(unwatched)], 'Add these to sensors/owned-places.ts').toEqual([]);
});

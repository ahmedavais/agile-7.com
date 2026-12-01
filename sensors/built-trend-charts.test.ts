import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';

const DIST = join(import.meta.dirname, '..', 'dist');
const TREND_CHART = /<figure class="chart trend-chart">[\s\S]*?<\/figure>/g;

const pages = existsSync(DIST)
  ? readdirSync(DIST, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.html'))
  : [];

const charts = pages.flatMap((page) =>
  [...readFileSync(join(DIST, page), 'utf8').matchAll(TREND_CHART)].map(([chart]) => ({ page, chart })),
);

const countOf = (pattern: RegExp, text: string) => [...text.matchAll(pattern)].length;

it('reads out every value a trend chart draws, so screen readers reach the middle rounds too', () => {
  const unread = charts
    .map(({ page, chart }) => ({ page, drawn: countOf(/class="trend-dot"/g, chart), read: countOf(/<td>/g, chart) }))
    .filter(({ drawn, read }) => drawn !== read)
    .map(({ page, drawn, read }) => `${page} draws ${drawn} values but reads out ${read}`);

  expect(charts.length).toBeGreaterThan(0);
  expect(unread).toEqual([]);
});

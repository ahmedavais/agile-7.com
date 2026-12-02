import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { valueDrawnAt, type Scale } from '../src/lib/trend-layout';

const DIST = join(import.meta.dirname, '..', 'dist');
const TREND_CHART = /<figure class="chart trend-chart" data-scale-from="([^"]*)" data-scale-to="([^"]*)">[\s\S]*?<\/figure>/g;
const PANEL = /<li><span class="trend-label">([^<]*)<\/span>([\s\S]*?)<\/li>/g;
const DOT_HEIGHT = /class="trend-dot" style="[^"]*top: (-?[\d.]+)%/g;
const END = /<span>(\S+) ([\d.]+)<\/span>/g;
const COLUMN = /<th scope="col">([^<]*)<\/th>/g;
const ROW = /<tr><th scope="row">([^<]*)<\/th>([\s\S]*?)<\/tr>/g;
const CELL = /<td>([^<]*)<\/td>/g;
const TABLE_HIDDEN_FROM_SIGHT = /<div class="sr-only"><table>/;

interface Panel {
  label: string;
  dotHeights: number[];
  ends: { round: string; value: string }[];
}

interface Row {
  label: string;
  cells: string[];
}

const pages = existsSync(DIST)
  ? readdirSync(DIST, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.html'))
  : [];

const charts = pages.flatMap((page) =>
  [...readFileSync(join(DIST, page), 'utf8').matchAll(TREND_CHART)].map(([chart, from, to]) => ({
    page,
    chart,
    scale: { from: Number(from), to: Number(to) },
  })),
);

const captured = (pattern: RegExp, text: string) => [...text.matchAll(pattern)].map((match) => match[1] ?? '');

const panelsOf = (chart: string): Panel[] =>
  [...chart.matchAll(PANEL)].map(([, label = '', body = '']) => ({
    label,
    dotHeights: captured(DOT_HEIGHT, body).map(Number),
    ends: [...body.matchAll(END)].map(([, round = '', value = '']) => ({ round, value })),
  }));

const rowsOf = (chart: string): Row[] =>
  [...chart.matchAll(ROW)].map(([, label = '', body = '']) => ({ label, cells: captured(CELL, body) }));

interface Axes {
  rounds: string[];
  scale: Scale;
}

const valuesAsDrawn = (panel: Panel, row: Row, scale: Scale) =>
  panel.dotHeights.map((height) => valueDrawnAt(height, scale).toFixed(2)).join() === row.cells.join();

const endsMatch = (panel: Panel, row: Row, rounds: string[]) => {
  const [first, last] = panel.ends;
  return first?.value === row.cells.at(0) && last?.value === row.cells.at(-1)
    && first?.round === rounds.at(0) && last?.round === rounds.at(-1);
};

const readsAsDrawn = (panel: Panel, row: Row | undefined, { rounds, scale }: Axes) =>
  row !== undefined
  && row.label === panel.label
  && rounds.length === row.cells.length
  && endsMatch(panel, row, rounds)
  && valuesAsDrawn(panel, row, scale);

const misreadPanels = (chart: string, scale: Scale) => {
  const rows = rowsOf(chart);
  const axes = { rounds: captured(COLUMN, chart).slice(1), scale };
  const panels = panelsOf(chart);
  const unmatched = panels.filter((panel, index) => !readsAsDrawn(panel, rows[index], axes)).map((panel) => panel.label);
  return rows.length === panels.length ? unmatched : [...unmatched, `${rows.length} rows for ${panels.length} panels`];
};

it('reads out every value a trend chart draws, so screen readers reach the middle rounds too', () => {
  const misread = charts.flatMap(({ page, chart, scale }) => misreadPanels(chart, scale).map((panel) => `${page}: ${panel}`));

  expect(charts.length).toBeGreaterThan(0);
  expect(misread).toEqual([]);
});

it('keeps each trend chart\'s table inside .sr-only, so sighted readers see only the panels', () => {
  const tablesOnScreen = charts.filter(({ chart }) => !TABLE_HIDDEN_FROM_SIGHT.test(chart)).map(({ page }) => page);

  expect(charts.length).toBeGreaterThan(0);
  expect(tablesOnScreen).toEqual([]);
});

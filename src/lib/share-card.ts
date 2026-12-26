import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { Resvg } from '@resvg/resvg-js';
import satori, { type Font } from 'satori';

type Section = 'writing' | 'work';

export interface ShareCard {
  section: Section;
  title: string;
  picture?: string;
}

const require = createRequire(import.meta.url);
const LONGEST_LARGE_TITLE = 60;
const VERSION_LENGTH = 8;
const WIDTH = 1200;
const HEIGHT = 630;
const TEXT_ALREADY_DRAWN_AS_PATHS = { font: { loadSystemFonts: false } };
const COLORS = { background: '#fbfaf7', text: '#1f1d1a', muted: '#57524a', accent: '#277773', brandTeal: '#43c1bb', backgroundClear: 'rgba(251, 250, 247, 0)' };
const PICTURE = { width: 840, height: 473, sideFade: 160, topFade: 120 };

export interface CardEntry {
  title: string;
  picture?: { src: string };
}

export function shareCardOf(section: Section, entry: CardEntry): ShareCard {
  return { section, title: entry.title, picture: entry.picture && `src/content/${section}/${entry.picture.src}` };
}

export function shareCardPath(section: Section, slug: string): string {
  return `/share/${section}/${slug}.png`;
}

export async function versionedShareCardPath(card: ShareCard, slug: string): Promise<string> {
  return `${shareCardPath(card.section, slug)}?v=${shareCardVersion(await renderShareCard(card))}`;
}

export function shareCardVersion(png: Uint8Array): string {
  return createHash('sha256').update(png).digest('hex').slice(0, VERSION_LENGTH);
}

export async function renderShareCard(card: ShareCard): Promise<Uint8Array<ArrayBuffer>> {
  const svg = await satori(cardLayout(card, await brandMark(), await pictureData(card.picture)), { width: WIDTH, height: HEIGHT, fonts: await cardFonts() });
  return pngFrom(svg);
}

export function pngFrom(svg: string): Uint8Array<ArrayBuffer> {
  return new Uint8Array(new Resvg(svg, TEXT_ALREADY_DRAWN_AS_PATHS).render().asPng());
}

function box(style: Record<string, string | number>, children: unknown) {
  return { type: 'div', props: { style: { display: 'flex', ...style }, children } };
}

function cardLayout(card: ShareCard, mark: string, picture: string | undefined) {
  return picture ? pictureCardLayout(card, mark, picture) : textCardLayout(card, mark);
}

function textCardLayout({ section, title }: ShareCard, mark: string) {
  return box({ ...cardFrame(), flexDirection: 'column', padding: '64px 80px' }, [
    wordmark(mark),
    sectionLabel(section),
    box({ marginTop: 12, flexGrow: 1, fontFamily: 'Newsreader', fontSize: titleSize(title), lineHeight: 1.08, letterSpacing: '-0.01em' }, title),
    box({ justifyContent: 'space-between', borderTop: `5px solid ${COLORS.brandTeal}`, paddingTop: 24, fontSize: 24, color: COLORS.muted }, [
      box({ fontWeight: 600, color: COLORS.text }, 'Ahmed Avais'),
      box({}, 'agile-7.com'),
    ]),
  ]);
}

function pictureCardLayout({ section, title }: ShareCard, mark: string, picture: string) {
  return box({ ...cardFrame(), position: 'relative' }, [
    { type: 'img', props: { src: picture, width: PICTURE.width, height: PICTURE.height, style: { position: 'absolute', right: 0, bottom: 0 } } },
    pictureFade({ right: PICTURE.width - PICTURE.sideFade, width: PICTURE.sideFade, height: PICTURE.height }, 'to right'),
    pictureFade({ bottom: PICTURE.height - PICTURE.topFade, width: PICTURE.width, height: PICTURE.topFade }, 'to bottom'),
    box({ position: 'absolute', top: 0, left: 0, width: WIDTH, height: HEIGHT, boxSizing: 'border-box', flexDirection: 'column', padding: '64px 80px' }, [
      wordmark(mark),
      sectionLabel(section),
      box({ marginTop: 12, width: 400, flexGrow: 1, fontFamily: 'Newsreader', fontSize: pictureTitleSize(title), lineHeight: 1.08, letterSpacing: '-0.01em' }, title),
      box({ width: 120, borderTop: `5px solid ${COLORS.brandTeal}` }, ''),
      box({ marginTop: 20, flexDirection: 'column', gap: 4, fontSize: 24, color: COLORS.muted }, [
        box({ fontWeight: 600, color: COLORS.text }, 'Ahmed Avais'),
        box({}, 'agile-7.com'),
      ]),
    ]),
  ]);
}

function pictureFade(place: Record<string, number>, direction: string) {
  return box({ position: 'absolute', right: 0, bottom: 0, ...place, backgroundImage: `linear-gradient(${direction}, ${COLORS.background}, ${COLORS.backgroundClear})` }, '');
}

function cardFrame() {
  return { width: WIDTH, height: HEIGHT, boxSizing: 'border-box', background: COLORS.background, color: COLORS.text, fontFamily: 'Inter' };
}

function wordmark(mark: string) {
  return box({ alignItems: 'center', gap: 16 }, [
    { type: 'img', props: { src: mark, width: 44, height: 44 } },
    box({ fontFamily: 'IBM Plex Mono', fontWeight: 500, fontSize: 28, color: COLORS.accent }, 'agile-7'),
  ]);
}

function sectionLabel(section: Section) {
  return box({ marginTop: 56, fontFamily: 'IBM Plex Mono', fontWeight: 500, fontSize: 24, color: COLORS.muted }, section);
}

async function pictureData(path: string | undefined): Promise<string | undefined> {
  return path && `data:image/jpeg;base64,${(await readFile(path)).toString('base64')}`;
}

async function brandMark(): Promise<string> {
  const svg = await readFile('src/assets/agile7-mark.svg', 'utf8');
  return `data:image/svg+xml;base64,${Buffer.from(svg.replace('currentColor', COLORS.brandTeal)).toString('base64')}`;
}

async function cardFonts(): Promise<Font[]> {
  const font = async (name: string, file: string, weight: Font['weight']): Promise<Font> => ({ name, weight, data: await readFile(file) });
  return Promise.all([
    font('Newsreader', require.resolve('@fontsource/newsreader/files/newsreader-latin-400-normal.woff'), 400),
    font('Inter', require.resolve('@fontsource/inter/files/inter-latin-400-normal.woff'), 400),
    font('Inter', require.resolve('@fontsource/inter/files/inter-latin-600-normal.woff'), 600),
    font('IBM Plex Mono', require.resolve('@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff'), 500),
  ]);
}

export function titleSize(title: string): number {
  return title.length <= LONGEST_LARGE_TITLE ? 84 : 64;
}

export function pictureTitleSize(title: string): number {
  return title.length <= LONGEST_LARGE_TITLE ? 56 : 40;
}

export function shareCardAlt(title: string, pictureAlt?: string): string {
  const byline = `${title}, by Ahmed Avais on agile-7.com`;
  return pictureAlt ? `${byline}. ${pictureAlt}` : byline;
}

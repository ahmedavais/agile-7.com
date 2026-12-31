import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { Resvg } from '@resvg/resvg-js';
import satori, { type Font } from 'satori';

export interface ShareCard {
  title: string;
  picture?: string;
  proof?: string;
}

export interface CardEntry {
  title: string;
  picture?: { src: string };
  proof?: string;
}

interface Brand {
  tokens: string;
  wordmark: string;
  strokes: string;
}

export const SITE_CARD: ShareCard = { title: 'Learning how systems behave, from machines to teams to teams working with AI.' };

const require = createRequire(import.meta.url);
const LONGEST_POSTER_TITLE = 60;
const LONGEST_LARGE_PICTURE_TITLE = 36;
const VERSION_LENGTH = 8;
const PIXELS_PER_REM = 16;
const WIDTH = 1200;
const HEIGHT = 630;
const MARGIN = { top: 64, side: 80 };
const TEXT_ALREADY_DRAWN_AS_PATHS = { font: { loadSystemFonts: false } };
const WORDMARK = { width: 240.9, height: 48 };
const STROKES = { width: WIDTH - 2 * MARGIN.side, height: 114.7 };
const PICTURE = { width: 840, height: 473, sideFade: 160, topFade: 120 };
const TITLE_BESIDE_PICTURE = 480;
const PROOF_GAP = 20;

export function shareCardOf(section: 'writing' | 'work', entry: CardEntry): ShareCard {
  return { title: entry.title, picture: entry.picture && `src/content/${section}/${entry.picture.src}`, proof: entry.proof };
}

export function shareCardPath(page: string): string {
  return `/share/${page}.png`;
}

export async function versionedShareCardPath(card: ShareCard, page: string): Promise<string> {
  return `${shareCardPath(page)}?v=${shareCardVersion(await renderShareCard(card))}`;
}

export function shareCardVersion(png: Uint8Array): string {
  return createHash('sha256').update(png).digest('hex').slice(0, VERSION_LENGTH);
}

export async function renderShareCard(card: ShareCard): Promise<Uint8Array<ArrayBuffer>> {
  return pngFrom(await shareCardSvg(card));
}

export async function shareCardSvg(card: ShareCard): Promise<string> {
  const brand = await brandFiles();
  const layout = card.picture ? pictureCardLayout(card.title, brand, await imageData(card.picture, 'image/jpeg')) : textCardLayout(card, brand);
  return satori(layout, { width: WIDTH, height: HEIGHT, fonts: await cardFonts() });
}

export function pngFrom(svg: string): Uint8Array<ArrayBuffer> {
  return new Uint8Array(new Resvg(svg, TEXT_ALREADY_DRAWN_AS_PATHS).render().asPng());
}

function box(style: Record<string, string | number>, children: unknown) {
  return { type: 'div', props: { style: { display: 'flex', ...style }, children } };
}

function image(src: string, size: { width: number; height: number }, style: Record<string, string | number> = {}) {
  return { type: 'img', props: { src, width: size.width, height: size.height, style: { flexShrink: 0, ...style } } };
}

function textCardLayout({ title, proof }: ShareCard, brand: Brand) {
  return box({ ...cardFrame(brand), ...cardColumn() }, [
    masthead(brand),
    proof ? provenTitleBlock(title, proof, brand) : titleBlock(title, brandSize(brand.tokens, titleSize(title))),
    image(brand.strokes, STROKES),
  ]);
}

function provenTitleBlock(title: string, proof: string, { tokens }: Brand) {
  return box({ flexDirection: 'column', gap: PROOF_GAP }, [
    titleBlock(title, brandSize(tokens, 'display')),
    box({ fontFamily: 'Inter', fontWeight: 600, fontSize: brandSize(tokens, 'title'), lineHeight: 1.25, color: brandColor(tokens, 'stone') }, [
      balanced(proof),
    ]),
  ]);
}

function pictureCardLayout(title: string, brand: Brand, picture: string) {
  const paper = brandColor(brand.tokens, 'paper');
  return box({ ...cardFrame(brand), position: 'relative' }, [
    image(picture, PICTURE, { position: 'absolute', right: 0, bottom: 0 }),
    pictureFade({ right: PICTURE.width - PICTURE.sideFade, width: PICTURE.sideFade, height: PICTURE.height }, 'to right', paper),
    pictureFade({ bottom: PICTURE.height - PICTURE.topFade, width: PICTURE.width, height: PICTURE.topFade }, 'to bottom', paper),
    box({ ...cardColumn(), position: 'absolute', top: 0, left: 0 }, [
      masthead(brand),
      titleBlock(title, brandSize(brand.tokens, pictureTitleSize(title)), TITLE_BESIDE_PICTURE),
      box({ height: WORDMARK.height }, ''),
    ]),
  ]);
}

function pictureFade(place: Record<string, number>, direction: string, paper: string) {
  return box({ position: 'absolute', right: 0, bottom: 0, ...place, backgroundImage: `linear-gradient(${direction}, ${paper}, ${paper}00)` }, '');
}

function cardFrame({ tokens }: Brand) {
  return { width: WIDTH, height: HEIGHT, background: brandColor(tokens, 'paper'), color: brandColor(tokens, 'ink') };
}

function cardColumn() {
  return { width: WIDTH, height: HEIGHT, boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between', padding: `${MARGIN.top}px ${MARGIN.side}px` };
}

function masthead({ tokens, wordmark }: Brand) {
  return box({ alignItems: 'center', justifyContent: 'space-between' }, [
    image(wordmark, WORDMARK),
    box({ fontFamily: 'Inter', fontWeight: 600, fontSize: brandSize(tokens, 'heading'), color: brandColor(tokens, 'writing') }, 'Ahmed Avais'),
  ]);
}

function balanced(text: string) {
  return { type: 'div', props: { style: { width: '100%', textWrap: 'balance' }, children: text } };
}

function titleBlock(title: string, fontSize: number, width: number | string = '100%') {
  return box({ width, fontFamily: 'Newsreader', fontSize, lineHeight: 1.12 }, [
    balanced(title),
  ]);
}

async function brandFiles(): Promise<Brand> {
  const [tokens, wordmark, strokes] = await Promise.all([
    readFile('src/styles/tokens.css', 'utf8'),
    imageData('src/assets/brand/wordmark-agile-7-light.svg', 'image/svg+xml'),
    imageData('src/assets/brand/motif-writing-light.svg', 'image/svg+xml'),
  ]);
  return { tokens, wordmark, strokes };
}

async function imageData(path: string, type: string): Promise<string> {
  return `data:${type};base64,${(await readFile(path)).toString('base64')}`;
}

async function cardFonts(): Promise<Font[]> {
  const font = async (name: string, file: string, weight: Font['weight']): Promise<Font> => ({ name, weight, data: await readFile(file) });
  return Promise.all([
    font('Newsreader', require.resolve('@fontsource/newsreader/files/newsreader-latin-400-normal.woff'), 400),
    font('Inter', require.resolve('@fontsource/inter/files/inter-latin-600-normal.woff'), 600),
  ]);
}

export function brandColor(tokens: string, name: string): string {
  return brandValue(tokens, `--color-${name}`, /(#[0-9A-F]{6})/);
}

export function brandSize(tokens: string, name: string): number {
  return Number(brandValue(tokens, `--size-${name}`, /[^;]*?([\d.]+)rem\)?/)) * PIXELS_PER_REM;
}

function brandValue(tokens: string, name: string, value: RegExp): string {
  const found = new RegExp(`${name}: ${value.source};`).exec(tokens)?.[1];
  if (found === undefined) throw new Error(`tokens.css has no ${name}`);
  return found;
}

export function titleSize(title: string): 'poster' | 'display' {
  return title.length <= LONGEST_POSTER_TITLE ? 'poster' : 'display';
}

export function pictureTitleSize(title: string): 'display' | 'title' {
  return title.length <= LONGEST_LARGE_PICTURE_TITLE ? 'display' : 'title';
}

export function shareCardAlt(title: string, alsoOnCard?: string): string {
  const byline = `${title}, by Ahmed Avais on agile-7.com`;
  return alsoOnCard ? `${byline}. ${alsoOnCard}` : byline;
}

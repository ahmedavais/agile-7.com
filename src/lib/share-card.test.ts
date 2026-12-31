import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { brandColor, brandSize, pictureTitleSize, shareCardOf, pngFrom, renderShareCard, shareCardAlt, shareCardPath, shareCardSvg, shareCardVersion, titleSize, versionedShareCardPath } from './share-card';

const PICTURE = 'src/content/writing/images/too-certain-to-grow-picture.jpg';

describe('shareCardPath', () => {
  it('puts a page’s card under the page’s own path', () => {
    const path = shareCardPath('writing/the-ai-productivity-trap');

    expect(path).toBe('/share/writing/the-ai-productivity-trap.png');
  });
});

describe('shareCardOf', () => {
  it('finds an illustrated entry’s picture next to the entry', () => {
    const card = shareCardOf('writing', { title: 'Too certain to grow', picture: { src: './images/too-certain-to-grow-picture.jpg' } });

    expect(card).toEqual({ title: 'Too certain to grow', picture: 'src/content/writing/./images/too-certain-to-grow-picture.jpg' });
  });

  it('leaves the picture off an entry without one', () => {
    const card = shareCardOf('work', { title: 'Backcasting to 2035' });

    expect(card).toEqual({ title: 'Backcasting to 2035', picture: undefined });
  });

  it('carries a case study’s proof line', () => {
    const card = shareCardOf('work', { title: 'Making room to learn', proof: 'Job satisfaction rose by at least 15%.' });

    expect(card.proof).toBe('Job satisfaction rose by at least 15%.');
  });
});

describe('shareCardVersion', () => {
  it('changes when the drawn card changes, so a site that cached the old card fetches the new one', () => {
    const version = shareCardVersion(new Uint8Array([1, 2, 3]));

    const redrawnVersion = shareCardVersion(new Uint8Array([1, 2, 4]));

    expect(version).not.toBe(redrawnVersion);
  });
});

describe('versionedShareCardPath', () => {
  it('points at the page’s card, versioned by how it’s drawn', async () => {
    const card = { title: 'Too certain to grow', picture: PICTURE };

    const path = await versionedShareCardPath(card, 'writing/too-certain-to-grow');

    expect(path).toBe(`/share/writing/too-certain-to-grow.png?v=${shareCardVersion(await renderShareCard(card))}`);
  });
});

describe('brandColor', () => {
  it('takes the light value, because a card stays light in dark mode', () => {
    const color = brandColor(':root { --color-ink: #1F1D1A; } @media (prefers-color-scheme: dark) { :root { --color-ink: #EEEAE2; } }', 'ink');

    expect(color).toBe('#1F1D1A');
  });

  it('stops the build when the brand no longer has the color', () => {
    expect(() => brandColor(':root {}', 'ink')).toThrow('tokens.css has no --color-ink');
  });
});

describe('brandSize', () => {
  it('turns a brand size into pixels', () => {
    const size = brandSize('--size-poster: 5.5rem;', 'poster');

    expect(size).toBe(88);
  });

  it('takes the largest of a size that grows with the window', () => {
    const size = brandSize('--size-title: clamp(2rem, 7vw, 2.75rem);', 'title');

    expect(size).toBe(44);
  });
});

function drawingOf(file: string) {
  return readFileSync(`src/assets/brand/${file}`).toString('base64');
}

describe('shareCardSvg', () => {
  it('carries the row of strokes on a card without a picture', async () => {
    const svg = await shareCardSvg({ title: 'Backcasting to 2035' });

    expect(svg).toContain(drawingOf('motif-writing-light.svg'));
  });

  it('shows the post’s picture in place of the strokes', async () => {
    const svg = await shareCardSvg({ title: 'Too certain to grow', picture: PICTURE });

    expect(svg).toContain(readFileSync(PICTURE).toString('base64'));
    expect(svg).not.toContain(drawingOf('motif-writing-light.svg'));
  });

  it('draws a case study’s proof line under its title', async () => {
    const withoutProof = await shareCardSvg({ title: 'Making room to learn' });

    const withProof = await shareCardSvg({ title: 'Making room to learn', proof: 'Job satisfaction rose by at least 15%.' });

    expect(withProof).not.toBe(withoutProof);
  });

  it('names the site on every card', async () => {
    const cards = await Promise.all([shareCardSvg({ title: 'Backcasting to 2035' }), shareCardSvg({ title: 'Too certain to grow', picture: PICTURE })]);

    expect(cards.filter((svg) => !svg.includes(drawingOf('wordmark-agile-7-light.svg')))).toEqual([]);
  });
});

function sizeOf(png: Uint8Array) {
  const header = new DataView(png.buffer, png.byteOffset);
  return { width: header.getUint32(16), height: header.getUint32(20) };
}

describe('renderShareCard', () => {
  it('draws a link-preview card the size LinkedIn wants', async () => {
    const card = await renderShareCard({ title: 'The AI productivity trap' });

    expect(sizeOf(card)).toEqual({ width: 1200, height: 630 });
  });

  it('keeps the size LinkedIn wants when the card carries the post’s picture', async () => {
    const card = await renderShareCard({ title: 'Too certain to grow', picture: PICTURE });

    expect(sizeOf(card)).toEqual({ width: 1200, height: 630 });
  });
});

describe('pngFrom', () => {
  it('draws nothing in a font the machine happens to have, so a card looks the same wherever it’s built', () => {
    const canvas = (content: string) => `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="50">${content}</svg>`;

    const withMachineFontText = pngFrom(canvas('<text x="10" y="40" font-family="sans-serif" font-size="32">agile-7</text>'));

    expect(withMachineFontText).toEqual(pngFrom(canvas('')));
  });
});

describe('titleSize', () => {
  it('sets a title that fits in three lines at the brand’s largest size', () => {
    const size = titleSize('Beginning and Ending with Gratitude, Part 2');

    expect(size).toBe('poster');
  });

  it('sets a longer title one size down, so it stays clear of the strokes', () => {
    const size = titleSize('Learning how systems behave, from machines to teams to teams working with AI.');

    expect(size).toBe('display');
  });
});

describe('pictureTitleSize', () => {
  it('sets a title that fits in three lines large beside the picture', () => {
    const size = pictureTitleSize('Every bug teaches the system');

    expect(size).toBe('display');
  });

  it('sets a longer title smaller, so it stays off the people in the picture', () => {
    const size = pictureTitleSize('Beginning and Ending with Gratitude, Part 2');

    expect(size).toBe('title');
  });
});

describe('shareCardAlt', () => {
  it('names the title and author on a card without a picture', () => {
    const alt = shareCardAlt('Pattern Spotting Super Powers');

    expect(alt).toBe('Pattern Spotting Super Powers, by Ahmed Avais on agile-7.com');
  });

  it('describes the picture on a card that shows one', () => {
    const alt = shareCardAlt('Too certain to grow', 'A person steps off a big wooden wheel onto blue stepping stones.');

    expect(alt).toBe('Too certain to grow, by Ahmed Avais on agile-7.com. A person steps off a big wooden wheel onto blue stepping stones.');
  });

  it('reads out a case study’s proof line', () => {
    const alt = shareCardAlt('Making room to learn', 'Job satisfaction rose by at least 15%.');

    expect(alt).toBe('Making room to learn, by Ahmed Avais on agile-7.com. Job satisfaction rose by at least 15%.');
  });
});

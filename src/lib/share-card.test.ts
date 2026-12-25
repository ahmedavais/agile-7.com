import { describe, expect, it } from 'vitest';
import { pictureTitleSize, shareCardOf, pngFrom, renderShareCard, shareCardAlt, shareCardPath, shareCardVersion, titleSize, versionedShareCardPath } from './share-card';

const PICTURE = 'src/content/writing/images/too-certain-to-grow-picture.jpg';

describe('shareCardPath', () => {
  it('puts a post’s card under its section and slug', () => {
    const path = shareCardPath('writing', 'the-ai-productivity-trap');

    expect(path).toBe('/share/writing/the-ai-productivity-trap.png');
  });
});

describe('shareCardOf', () => {
  it('finds an illustrated entry’s picture next to the entry', () => {
    const card = shareCardOf('writing', { title: 'Too certain to grow', picture: { src: './images/too-certain-to-grow-picture.jpg' } });

    expect(card).toEqual({ section: 'writing', title: 'Too certain to grow', picture: 'src/content/writing/./images/too-certain-to-grow-picture.jpg' });
  });

  it('leaves the picture off an entry without one', () => {
    const card = shareCardOf('work', { title: 'Backcasting to 2035' });

    expect(card).toEqual({ section: 'work', title: 'Backcasting to 2035', picture: undefined });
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
  it('points at the card under its section and slug, versioned by how it’s drawn', async () => {
    const card = { section: 'writing' as const, title: 'Too certain to grow', picture: PICTURE };

    const path = await versionedShareCardPath(card, 'too-certain-to-grow');

    expect(path).toBe(`/share/writing/too-certain-to-grow.png?v=${shareCardVersion(await renderShareCard(card))}`);
  });
});

function sizeOf(png: Uint8Array) {
  const header = new DataView(png.buffer, png.byteOffset);
  return { width: header.getUint32(16), height: header.getUint32(20) };
}

describe('renderShareCard', () => {
  it('draws a link-preview card the size LinkedIn wants', async () => {
    const card = await renderShareCard({ section: 'writing', title: 'The AI productivity trap' });

    expect(sizeOf(card)).toEqual({ width: 1200, height: 630 });
  });

  it('keeps the size LinkedIn wants when the card carries the post’s picture', async () => {
    const card = await renderShareCard({ section: 'writing', title: 'Too certain to grow', picture: PICTURE });

    expect(sizeOf(card)).toEqual({ width: 1200, height: 630 });
  });

  it('draws the post’s picture on its card', async () => {
    const withoutPicture = await renderShareCard({ section: 'writing', title: 'Too certain to grow' });

    const withPicture = await renderShareCard({ section: 'writing', title: 'Too certain to grow', picture: PICTURE });

    expect(withPicture).not.toEqual(withoutPicture);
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
  it('sets a title that fits in three lines large', () => {
    const size = titleSize('Beginning and Ending with Gratitude, Part 2');

    expect(size).toBe(84);
  });

  it('sets a longer title smaller so the byline stays on the card', () => {
    const size = titleSize('What a long title about teams, agents and the work in between would look like');

    expect(size).toBe(64);
  });
});

describe('pictureTitleSize', () => {
  it('sets a title that fits in four lines large beside the picture', () => {
    const size = pictureTitleSize('Beginning and Ending with Gratitude, Part 2');

    expect(size).toBe(56);
  });

  it('sets a title past four lines smaller so it stays above the byline', () => {
    const size = pictureTitleSize('What a long title about teams, agents and the work in between would look like');

    expect(size).toBe(40);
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
});

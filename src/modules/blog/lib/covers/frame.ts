import { group, monogram, type Box } from './shapes.ts';
import {
  blockHeight,
  capHeight,
  escapeXml,
  fitText,
  text,
  tryFit,
  type FittedText,
} from './text.ts';

export const WIDTH = 1200;
export const HEIGHT = 630;

/** Space kept clear on the left and right, and above the headline. */
export const MARGIN = 64;

const MARK = 46;

/** Draws a cover's diagram in the space the frame leaves below the headline. */
export type Body = (box: Box) => string;

export interface CoverDesign {
  /** The headline. It wraps onto two lines when it has to; a line break in it sets where. */
  title: string;

  /** One plain sentence under the headline. */
  subtitle?: string;

  /** One line at the foot, for a caveat such as "Illustrative figures, not a forecast." */
  note?: string;

  body: Body;
}

/** Declares a cover. Each file in `src/modules/blog/covers/` exports one as its default. */
export function cover(design: CoverDesign): CoverDesign {
  return design;
}

function headline(title: string, width: number): FittedText {
  if (title.includes('\n')) return fitText(title.split('\n'), 'headline', width, { size: 60 });

  // One line is kept while it stays large; after that two lines read better than small type.
  return (
    tryFit(title, 'headline', width, { smallest: 58 }) ??
    fitText(title, 'headline', width, { size: 60, lines: 2 })
  );
}

/** Draws everything inside a cover: the mark, headline, subtitle, diagram and note. */
export function coverArt(design: CoverDesign): string {
  const width = WIDTH - MARGIN * 2;
  const title = headline(design.title, width - MARK - 40);

  const parts = [
    monogram({ x: WIDTH - MARGIN - MARK, y: MARGIN - 6, size: MARK }),
    text({ x: MARGIN - 2, y: MARGIN, lines: title.lines, role: 'headline', size: title.size }),
  ];

  // Tracks the lowest baseline so far, which the next block is spaced from.
  let cursor = MARGIN + blockHeight('headline', title.size, title.lines.length);

  if (design.subtitle) {
    const subtitle = fitText(design.subtitle, 'subtitle', width);
    const top = cursor + 26;

    parts.push(
      text({ x: MARGIN, y: top, lines: subtitle.lines, role: 'subtitle', size: subtitle.size }),
    );
    cursor = top + capHeight('subtitle', subtitle.size);
  }

  const bodyTop = cursor + 40;
  let bodyBottom = HEIGHT - 60;

  if (design.note) {
    const note = fitText(design.note, 'note', width);
    const top = HEIGHT - 56 - capHeight('note', note.size);

    parts.push(text({ x: MARGIN, y: top, lines: note.lines, role: 'note', size: note.size }));
    bodyBottom = top - 30;
  }

  parts.push(design.body({ x: MARGIN, y: bodyTop, width, height: bodyBottom - bodyTop }));

  return group(...parts);
}

/** The field as SVG gradients, for viewers that do not paint a background behind an image. */
const BACKDROP = group(
  '<defs>',
  '<linearGradient id="cover-field" x1="0.42" y1="0" x2="0.58" y2="1">',
  '<stop offset="0" style="stop-color: var(--cover-field-top)"/>',
  '<stop offset="0.48" style="stop-color: var(--color-brand-dark)"/>',
  '<stop offset="1" style="stop-color: var(--cover-field-bottom)"/>',
  '</linearGradient>',
  '<radialGradient id="cover-glow" cx="0.78" cy="0.18" r="0.7">',
  '<stop offset="0" style="stop-color: var(--cover-field-glow)"/>',
  '<stop offset="0.62" style="stop-color: var(--cover-field-glow); stop-opacity: 0"/>',
  '</radialGradient>',
  '</defs>',
  `<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#cover-field)"/>`,
  `<rect width="${WIDTH}" height="${HEIGHT}" fill="url(#cover-glow)"/>`,
);

/**
 * Writes a cover as a file that can be opened on its own. The site draws covers inline, where the
 * page supplies the styles and fonts. This copy carries the colours and layout styles but not the
 * fonts, since Roobert is licensed and must not be committed, so a preview uses whatever fonts the
 * viewer has installed. The social PNG is the faithful rendering.
 */
export function coverSvg(design: CoverDesign, stylesheet: string): string {
  const title = design.title.replace('\n', ' ');

  return group(
    `<svg xmlns="http://www.w3.org/2000/svg" class="blog-cover" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img">`,
    `<title>${escapeXml(title)}</title>`,
    `<style>\n${stylesheet.trim()}\n</style>`,
    BACKDROP,
    coverArt(design),
    '</svg>',
    '',
  );
}

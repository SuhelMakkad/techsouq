import { group, type Box } from './shapes.ts';
import {
  blockHeight,
  capHeight,
  CoverError,
  fitText,
  text,
  type FitOptions,
  type RoleName,
} from './text.ts';

/** Centres a diagram in the space it was given, and says so when it cannot fit. */
export function place(box: Box, height: number): number {
  if (height > box.height + 0.5) {
    throw new CoverError(
      `The diagram needs ${Math.ceil(height)} units of height and ${Math.floor(box.height)} are free. Shorten its text, or leave out the note or the subtitle.`,
    );
  }

  return box.y + (box.height - height) / 2;
}

/** The size every listed text can use, so matching parts of a diagram are set alike. */
export function sharedSize(
  values: (string | undefined)[],
  role: RoleName,
  width: number,
  options: FitOptions = {},
): number {
  const sizes = values
    .filter((value) => value !== undefined)
    .map((value) => fitText(value, role, width, options).size);

  return Math.min(...sizes);
}

export function clamp(value: number, low: number, high: number): number {
  return Math.min(Math.max(value, low), high);
}

/** One block in a card: an icon, a figure, or some lines of text. */
export interface Piece {
  height: number;

  /** Space below the piece when another follows it. */
  gap: number;
  draw: (x: number, y: number) => string;
}

export function linesPiece(lines: string[], role: RoleName, size: number, gap: number): Piece {
  const height = blockHeight(role, size, lines.length);

  return { height, gap, draw: (x, y) => text({ x, y, lines, role, size }) };
}

export function stackHeight(pieces: Piece[]): number {
  return pieces.reduce(
    (total, piece, index) => total + piece.height + (index < pieces.length - 1 ? piece.gap : 0),
    0,
  );
}

export function drawStack(pieces: Piece[], x: number, y: number): string {
  let cursor = y;

  const drawn = pieces.map((piece) => {
    const markup = piece.draw(x, cursor);
    cursor += piece.height + piece.gap;

    return markup;
  });

  return group(...drawn);
}

export function statementLine(value: string, box: Box, y: number): string {
  const fitted = fitText(value, 'statement', box.width);

  return text({ x: box.x, y, lines: fitted.lines, role: 'statement', size: fitted.size });
}

export const STATEMENT_GAP = 32;
export const STATEMENT_HEIGHT = STATEMENT_GAP + capHeight('statement', 28);

import { ADVANCES, CAP_HEIGHTS, CHARACTERS } from './metrics.ts';

export type Face = keyof typeof ADVANCES;

export interface Role {
  /** The class in cover.css that sets this role's family, weight, spacing and colour. */
  className: string;
  face: Face;

  /** Letter spacing in ems. It has to match the class, because text is measured with it. */
  tracking: number;

  /** Distance between baselines as a multiple of the font size. */
  leading: number;

  /** The size the role is set in when there is room, and the size it may shrink to. */
  size: number;
  smallest: number;
}

/** The only text styles a cover uses. Sizes are in cover units, on the 1200 by 630 canvas. */
export const ROLES = {
  headline: {
    className: 'cover-headline',
    face: 'display',
    tracking: -0.035,
    leading: 1.06,
    size: 68,
    smallest: 52,
  },
  subtitle: {
    className: 'cover-subtitle',
    face: 'sans',
    tracking: -0.011,
    leading: 1.3,
    size: 28,
    smallest: 24,
  },
  statement: {
    className: 'cover-statement',
    face: 'sansMedium',
    tracking: -0.011,
    leading: 1.3,
    size: 28,
    smallest: 24,
  },
  note: {
    className: 'cover-note',
    face: 'sans',
    tracking: -0.006,
    leading: 1.3,
    size: 22,
    smallest: 21,
  },
  figure: {
    className: 'cover-figure',
    face: 'display',
    tracking: -0.04,
    leading: 1,
    size: 64,
    smallest: 44,
  },
  title: {
    className: 'cover-title',
    face: 'display',
    tracking: -0.03,
    leading: 1.1,
    size: 40,
    smallest: 28,
  },
  detail: {
    className: 'cover-detail',
    face: 'sans',
    tracking: -0.011,
    leading: 1.32,
    size: 24,
    smallest: 21,
  },
  strong: {
    className: 'cover-strong',
    face: 'sansSemibold',
    tracking: -0.011,
    leading: 1.3,
    size: 24,
    smallest: 21,
  },
} satisfies Record<string, Role>;

export type RoleName = keyof typeof ROLES;

/** A problem with a cover design that its author can fix, such as text that does not fit. */
export class CoverError extends Error {}

const INDEX = new Map([...CHARACTERS].map((character, index) => [character, index]));

/** Rounds a coordinate for output, so generated files stay short and stable. */
export function unit(value: number): string {
  return String(Math.round(value * 10) / 10);
}

export function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Width of a line of text in cover units. Kerning is left out, so the result is at most a few
 * pixels wider than the browser draws it, never narrower.
 */
export function measure(value: string, role: RoleName, size: number = ROLES[role].size): number {
  const { face, tracking } = ROLES[role];
  let advance = 0;

  for (const character of value) {
    const index = INDEX.get(character);

    if (index === undefined) {
      throw new CoverError(
        `"${value}" uses "${character}", which the site's fonts cannot draw. Use plain Latin text, and the kit's shapes for arrows and ticks.`,
      );
    }

    advance += ADVANCES[face][index] / 1000 + tracking;
  }

  return advance * size;
}

/** Breaks text into lines no wider than `width`, keeping words whole. */
export function wrap(value: string, role: RoleName, size: number, width: number): string[] {
  const lines: string[] = [];

  for (const word of value.split(/\s+/).filter(Boolean)) {
    const current = lines.at(-1);
    const joined = current === undefined ? word : `${current} ${word}`;

    if (current !== undefined && measure(joined, role, size) <= width) {
      lines[lines.length - 1] = joined;
    } else {
      lines.push(word);
    }
  }

  return lines;
}

export interface FittedText {
  lines: string[];
  size: number;
}

export interface FitOptions {
  /** The size to start from, when a layout wants less than the role's usual size. */
  size?: number;

  /** The smallest size to try, when a layout wants to stop shrinking sooner than the role does. */
  smallest?: number;

  /** How many lines the text may wrap onto. Text given as a list keeps its own line breaks. */
  lines?: number;
}

/** Finds the largest size at which the text fits, or returns nothing when no allowed size does. */
export function tryFit(
  value: string | string[],
  role: RoleName,
  width: number,
  options: FitOptions = {},
): FittedText | undefined {
  const smallest = Math.max(options.smallest ?? 0, ROLES[role].smallest);
  const largest = Math.max(options.size ?? ROLES[role].size, smallest);
  const limit = Array.isArray(value) ? value.length : (options.lines ?? 1);

  for (let size = largest; size >= smallest; size -= 1) {
    const lines = Array.isArray(value) ? value : wrap(value, role, size, width);
    const widest = Math.max(0, ...lines.map((line) => measure(line, role, size)));

    if (lines.length <= limit && widest <= width) return { lines, size };
  }

  return undefined;
}

/** Fits text like `tryFit`, and explains what to change when it cannot. */
export function fitText(
  value: string | string[],
  role: RoleName,
  width: number,
  options: FitOptions = {},
): FittedText {
  const fitted = tryFit(value, role, width, options);

  if (fitted) return fitted;

  const text = Array.isArray(value) ? value.join(' / ') : value;
  const limit = Array.isArray(value) ? value.length : (options.lines ?? 1);

  throw new CoverError(
    `"${text}" does not fit ${Math.floor(width)} units on ${limit} ${limit === 1 ? 'line' : 'lines'}, even at the smallest ${role} size. Shorten it or give it more room.`,
  );
}

/** Distance from the top of the capitals to the baseline. */
export function capHeight(role: RoleName, size: number): number {
  return CAP_HEIGHTS[ROLES[role].face] * size;
}

/** Height of a block of lines, from the top of the first capital to the last baseline. */
export function blockHeight(role: RoleName, size: number, lines: number): number {
  return capHeight(role, size) + Math.max(0, lines - 1) * ROLES[role].leading * size;
}

export interface TextOptions {
  x: number;

  /** The top of the first line's capitals. */
  y: number;
  lines: string[];

  role: RoleName;
  size: number;
  anchor?: 'start' | 'middle' | 'end';

  /** An extra class from cover.css, such as `is-quiet`. */
  tint?: string;
}

/** Draws lines of text. Colour, family and weight come from the role's class. */
export function text({ x, y, lines, role, size, anchor = 'start', tint }: TextOptions): string {
  const { className, leading } = ROLES[role];

  const classes = tint ? `${className} ${tint}` : className;
  const alignment = anchor === 'start' ? '' : ` text-anchor="${anchor}"`;
  const first = y + capHeight(role, size);

  return lines
    .map((line, index) => {
      const baseline = first + index * leading * size;

      return `<text class="${classes}" x="${unit(x)}" y="${unit(baseline)}" font-size="${unit(size)}"${alignment}>${escapeXml(line)}</text>`;
    })
    .join('\n');
}

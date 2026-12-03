import { capHeight, measure, text, unit } from './text.ts';

/** The surfaces a card can have. They are styled in cover.css, which also colours the text on them. */
export type Tone = 'white' | 'ink' | 'saffron' | 'glass';

export type Point = [x: number, y: number];

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** How far a slab's shaded edge shows below its face. */
export const EDGE = 7;
export const RADIUS = 20;

/** Joins pieces of markup, leaving out the ones a layout did not need. */
export function group(...parts: (string | false | undefined)[]): string {
  return parts.filter(Boolean).join('\n');
}

/**
 * A card with a shaded lower edge, like the white towers in the homepage hero. Anything drawn on
 * the card goes in `content`, so its text takes the card's colours.
 */
export function slab(box: Box, tone: Tone = 'white', content = '', radius = RADIUS): string {
  const frame = `x="${unit(box.x)}" width="${unit(box.width)}" height="${unit(box.height)}" rx="${radius}"`;

  const edge = `<rect class="cover-slab-edge" y="${unit(box.y + EDGE)}" ${frame}/>`;
  const face = `<rect class="cover-slab-face" y="${unit(box.y)}" ${frame}/>`;

  return group(
    `<g class="cover-slab is-${tone}">`,
    tone !== 'glass' && edge,
    face,
    content,
    '</g>',
  );
}

function chevron(from: Point, to: Point): string {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]) || 1;
  const [dx, dy] = [(to[0] - from[0]) / length, (to[1] - from[1]) / length];

  const [baseX, baseY] = [to[0] - dx * 9, to[1] - dy * 9];
  const wing = 7.5;

  return `M${unit(baseX - dy * wing)} ${unit(baseY + dx * wing)}L${unit(to[0])} ${unit(to[1])}L${unit(baseX + dy * wing)} ${unit(baseY - dx * wing)}`;
}

export interface RouteOptions {
  /** Dotted, for a path that returns to an earlier step. */
  dashed?: boolean;

  /** Whether the line ends in an arrowhead. */
  head?: boolean;
}

/** A connector through the given points, with rounded corners. */
export function route(stops: Point[], { dashed = false, head = true }: RouteOptions = {}): string {
  // A stop that repeats the one before it would make a corner with no length to round.
  const points = stops.filter(
    ([x, y], index) => index === 0 || x !== stops[index - 1][0] || y !== stops[index - 1][1],
  );

  const corner = 14;
  let path = `M${unit(points[0][0])} ${unit(points[0][1])}`;

  for (let index = 1; index < points.length; index += 1) {
    const [x, y] = points[index];
    const [previousX, previousY] = points[index - 1];
    const next = points[index + 1];

    if (!next) {
      path += `L${unit(x)} ${unit(y)}`;
      break;
    }

    const arriving = Math.hypot(x - previousX, y - previousY);
    const leaving = Math.hypot(next[0] - x, next[1] - y);
    const radius = Math.min(corner, arriving / 2, leaving / 2);

    const startX = x - ((x - previousX) / arriving) * radius;
    const startY = y - ((y - previousY) / arriving) * radius;
    const endX = x + ((next[0] - x) / leaving) * radius;
    const endY = y + ((next[1] - y) / leaving) * radius;

    path += `L${unit(startX)} ${unit(startY)}Q${unit(x)} ${unit(y)} ${unit(endX)} ${unit(endY)}`;
  }

  const line = `<path class="cover-line${dashed ? ' is-dashed' : ''}" d="${path}"/>`;
  const tip = `<path class="cover-line" d="${chevron(points.at(-2)!, points.at(-1)!)}"/>`;

  return group(line, head && tip);
}

export const PILL_HEIGHT = 44;
const PILL_SIZE = 22;

export function pillWidth(value: string): number {
  return measure(value, 'strong', PILL_SIZE) + 44;
}

export interface PillOptions {
  /** The pill's centre. */
  x: number;
  y: number;

  value: string;
  tone?: Tone;
}

/** A short label on a rounded background. Saffron marks the one thing that needs attention. */
export function pill({ x, y, value, tone = 'saffron' }: PillOptions): string {
  const width = pillWidth(value);

  const label = text({
    x,
    y: y - capHeight('strong', PILL_SIZE) / 2,
    lines: [value],
    role: 'strong',
    size: PILL_SIZE,
    anchor: 'middle',
  });

  return group(
    `<g class="cover-pill is-${tone}">`,
    `<rect x="${unit(x - width / 2)}" y="${unit(y - PILL_HEIGHT / 2)}" width="${unit(width)}" height="${PILL_HEIGHT}" rx="${PILL_HEIGHT / 2}"/>`,
    label,
    '</g>',
  );
}

/** Line icons on a 24 unit grid, drawn with the stroke set in cover.css. */
const ICONS = {
  check: 'M5 12.5 9.5 17 19 7.5',
  cross: 'M6.5 6.5l11 11m0-11-11 11',
  pause: 'M9 6v12m6-12v12',
  send: 'M5 12h13.5M13 6.5l5.5 5.5-5.5 5.5',
  page: 'M6.5 3.5H14l4 4v13H6.5zM14 3.5v4h4M9.5 12.5h5M9.5 16h5',
  form: 'M4 5h16v14H4zM7.5 10h2m3 0h4m-9 4.5h2m3 0h4',
  person:
    'M12 11.5A3.75 3.75 0 1 0 12 4a3.75 3.75 0 0 0 0 7.5zM4.75 20c.9-3.4 3.7-5 7.25-5s6.35 1.6 7.25 5',
  test: 'M4 5.5h16v13H4zM7.5 10l3 2.25-3 2.25M13 14.5h3.5',
  stack:
    'M12 4 3.75 8.25 12 12.5l8.25-4.25zM3.75 12.25 12 16.5l8.25-4.25M3.75 16.25 12 20.5l8.25-4.25',
};

export type IconName = keyof typeof ICONS;

export interface IconOptions {
  /** The icon's top left corner. */
  x: number;
  y: number;
  size: number;
}

export function icon(name: IconName, { x, y, size }: IconOptions): string {
  return `<path class="cover-icon" d="${ICONS[name]}" transform="translate(${unit(x)} ${unit(y)}) scale(${unit(size / 24)})"/>`;
}

/** An icon on a round disc, for the top of a card or the start of a row. */
export function badge(name: IconName, { x, y, size }: IconOptions): string {
  const glyph = size * 0.54;
  const inset = (size - glyph) / 2;

  return group(
    '<g class="cover-badge">',
    `<circle cx="${unit(x + size / 2)}" cy="${unit(y + size / 2)}" r="${unit(size / 2)}"/>`,
    icon(name, { x: x + inset, y: y + inset, size: glyph }),
    '</g>',
  );
}

/** The Techsouq mark, as drawn by the shared monogram component. */
export const MONOGRAM = [
  'M80 356.58V272c0-35 20-66 52-82L400 56q32-16 64 0l106.53 53.27a12 12 0 0 1 0 21.46L97.37 367.32A12 12 0 0 1 80 356.58Z',
  'm86.63 436.68 184-92A12 12 0 0 1 288 355.42v257.16a12 12 0 0 1-17.37 10.74L132 554c-32-16-52-47-52-82v-24.58a12 12 0 0 1 6.63-10.74Z',
  'm406.63 276.68 40.17-20.08q25.2-12.6 50.4 1.26L668 351.8c32 17.6 52 48.2 52 84.2v132c0 32-18 57-48 72L456 748q-24 12-48 0l-1.37-.68A12 12 0 0 1 400 736.58V287.42a12 12 0 0 1 6.63-10.74Z',
];

export function monogram({ x, y, size }: IconOptions): string {
  const paths = MONOGRAM.map((path) => `<path d="${path}"/>`);

  // The mark is drawn on an 800 unit grid.
  const scale = Number((size / 800).toFixed(4));

  return group(
    `<g class="cover-mark" transform="translate(${unit(x)} ${unit(y)}) scale(${scale})">`,
    ...paths,
    '</g>',
  );
}

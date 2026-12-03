import type { Body } from './frame.ts';
import {
  clamp,
  drawStack,
  linesPiece,
  place,
  stackHeight,
  STATEMENT_GAP,
  STATEMENT_HEIGHT,
  statementLine,
  type Piece,
} from './layout.ts';
import {
  badge,
  EDGE,
  group,
  pill,
  PILL_HEIGHT,
  pillWidth,
  route,
  slab,
  type IconName,
  type Tone,
} from './shapes.ts';
import {
  capHeight,
  CoverError,
  fitText,
  text,
  tryFit,
  type FitOptions,
  type FittedText,
  type RoleName,
} from './text.ts';

export interface Step {
  title: string;
  detail?: string;

  /** A number or short code shown large above the title. */
  figure?: string;
  icon?: IconName;

  /** White unless the step is the one to notice: ink for emphasis, saffron for a hold or warning. */
  tone?: Tone;
}

export interface FlowOptions {
  /** Three or four cards read well. */
  steps: Step[];

  /** Arrows between the cards. Turn them off when the cards are cases, not a sequence. */
  arrows?: boolean;

  /** A dotted path from one step back to an earlier one, labelled with what sends work back. */
  back?: { from: number; to: number; text: string; tone?: Tone };

  /** Labels hanging under single steps: an outcome, or with `returns` a loop on that step. */
  drops?: { at: number; text: string; tone?: Tone; returns?: boolean }[];

  /** A bar tied to every step, for something all of them share. */
  under?: string;

  /** One sentence below the diagram. */
  statement?: string;
}

const UNDER_HEIGHT = 62;

/** Type and spacing for a row of cards, from roomy to tight. The first that fits is used. */
const CARD_SCALES = [
  { title: 48, titleFloor: 42, detail: 28, figure: 76, icon: 60, padding: 32, top: 36, bottom: 38 },
  { title: 40, titleFloor: 34, detail: 24, figure: 64, icon: 52, padding: 28, top: 30, bottom: 32 },
  { title: 34, titleFloor: 28, detail: 22, figure: 52, icon: 46, padding: 22, top: 26, bottom: 28 },
];

type CardScale = (typeof CARD_SCALES)[number];

interface CardRow {
  cards: Piece[][];
  height: number;
  scale: CardScale;
}

/** Lays out the cards at one scale, or returns nothing when some text is too long for it. */
function cardRow(
  steps: Step[],
  width: number,
  scale: CardScale,
  strict: boolean,
): CardRow | undefined {
  const inner = width - scale.padding * 2;
  const fit = strict ? tryFit : fitText;

  // Titles wrap only when one of them has to, so a single long title does not stand out.
  const single = { size: scale.title, smallest: scale.titleFloor };
  const wraps = steps.some((step) => !tryFit(step.title, 'title', inner, single));

  const titleOptions = {
    lines: wraps ? 2 : 1,
    size: scale.title,
    smallest: strict ? scale.titleFloor : 0,
  };
  const detailOptions = { lines: 2, size: scale.detail, smallest: strict ? scale.detail - 3 : 0 };
  const figureOptions = { size: scale.figure, smallest: strict ? scale.figure - 16 : 0 };

  // A part a card leaves out is null; a part that does not fit at this scale is undefined.
  const fitEach = (values: (string | undefined)[], role: RoleName, options: FitOptions) =>
    values.map((value) => (value === undefined ? null : fit(value, role, inner, options)));

  const titles = fitEach(
    steps.map((step) => step.title),
    'title',
    titleOptions,
  );
  const details = fitEach(
    steps.map((step) => step.detail),
    'detail',
    detailOptions,
  );
  const figures = fitEach(
    steps.map((step) => step.figure),
    'figure',
    figureOptions,
  );

  if ([...titles, ...details, ...figures].includes(undefined)) return undefined;

  // Matching parts of each card share the smallest size any of them needed.
  const sizeOf = (fitted: (FittedText | null | undefined)[]) =>
    Math.min(...fitted.map((item) => item?.size ?? Infinity));

  const titleSize = sizeOf(titles);
  const detailSize = sizeOf(details);
  const figureSize = sizeOf(figures);

  const cards = steps.map((step) => {
    const pieces: Piece[] = [];
    const { icon: name, figure, detail } = step;

    if (name) {
      pieces.push({
        height: scale.icon,
        gap: 22,
        draw: (x, y) => badge(name, { x, y, size: scale.icon }),
      });
    }

    if (figure) pieces.push(linesPiece([figure], 'figure', figureSize, 20));

    const title = fitText(step.title, 'title', inner, {
      lines: titleOptions.lines,
      size: titleSize,
    });
    pieces.push(linesPiece(title.lines, 'title', title.size, 18));

    if (detail) {
      const fitted = fitText(detail, 'detail', inner, { lines: 2, size: detailSize });
      pieces.push(linesPiece(fitted.lines, 'detail', fitted.size, 0));
    }

    return pieces;
  });

  const height = scale.top + Math.max(...cards.map(stackHeight)) + scale.bottom;

  return { cards, height, scale };
}

/** A row of cards, read left to right. */
export function flow({
  steps,
  arrows = true,
  back,
  drops = [],
  under,
  statement,
}: FlowOptions): Body {
  return (box) => {
    const count = steps.length;
    const gap = arrows ? 52 : 22;
    const width = (box.width - gap * (count - 1)) / count;

    const extras =
      EDGE +
      (back ? 44 + PILL_HEIGHT / 2 : 0) +
      (drops.length ? 40 + PILL_HEIGHT : 0) +
      (under ? 36 + UNDER_HEIGHT : 0) +
      (statement ? STATEMENT_HEIGHT : 0);

    const tightest = CARD_SCALES.at(-1)!;

    const row =
      CARD_SCALES.map((scale) => cardRow(steps, width, scale, true)).find(
        (candidate) => candidate && candidate.height + extras <= box.height,
      ) ?? cardRow(steps, width, tightest, false)!;

    const { cards, height: cardHeight, scale } = row;
    const total = cardHeight + extras;

    const top = place(box, total);
    const middle = top + cardHeight / 2;

    const cardX = (index: number) => box.x + index * (width + gap);
    const centre = (index: number) => cardX(index) + width / 2;

    const parts = steps.map((step, index) =>
      slab(
        { x: cardX(index), y: top, width, height: cardHeight },
        step.tone,
        drawStack(cards[index], cardX(index) + scale.padding, top + scale.top),
      ),
    );

    if (arrows) {
      for (let index = 0; index < count - 1; index += 1) {
        parts.push(
          route([
            [cardX(index) + width + 12, middle],
            [cardX(index + 1) - 12, middle],
          ]),
        );
      }
    }

    // Everything below hangs from the bottom of the cards, shaded edge included.
    let cursor = top + cardHeight + EDGE;

    if (back) {
      const y = cursor + 44;
      const half = pillWidth(back.text) / 2;
      const span = Math.abs(centre(back.from) - centre(back.to));

      // The label sits on the path, so the path has to stay visible on both sides of it.
      if (half * 2 > span - 80) {
        throw new CoverError(
          `"${back.text}" is too long for the path between those two steps. Shorten it, loop back across more steps, or hang it under one step with \`drops\`.`,
        );
      }
      const x = clamp(
        (centre(back.from) + centre(back.to)) / 2,
        box.x + half,
        box.x + box.width - half,
      );

      parts.push(
        route(
          [
            [centre(back.from), cursor + 8],
            [centre(back.from), y],
            [centre(back.to), y],
            [centre(back.to), cursor + 10],
          ],
          { dashed: true },
        ),
        pill({ x, y, value: back.text, tone: back.tone }),
      );

      cursor = y + PILL_HEIGHT / 2;
    }

    if (drops.length) {
      const pillTop = cursor + 40;

      for (const drop of drops) {
        const x = centre(drop.at);
        const half = pillWidth(drop.text) / 2;
        const offset = drop.returns ? 16 : 0;

        parts.push(
          route([
            [x - offset, cursor + 8],
            [x - offset, pillTop - 8],
          ]),
        );

        if (drop.returns) {
          parts.push(
            route([
              [x + offset, pillTop - 6],
              [x + offset, cursor + 10],
            ]),
          );
        }

        parts.push(
          pill({
            x: clamp(x, box.x + half, box.x + box.width - half),
            y: pillTop + PILL_HEIGHT / 2,
            value: drop.text,
            tone: drop.tone,
          }),
        );
      }

      cursor = pillTop + PILL_HEIGHT;
    }

    if (under) {
      const join = cursor + 18;
      const barTop = cursor + 36;
      const fitted = fitText(under, 'title', box.width - 56, { size: 30 });

      const label = text({
        x: box.x + box.width / 2,
        y: barTop + (UNDER_HEIGHT - capHeight('title', fitted.size)) / 2,
        lines: fitted.lines,
        role: 'title',
        size: fitted.size,
        anchor: 'middle',
      });

      for (let index = 0; index < count; index += 1) {
        parts.push(
          route(
            [
              [centre(index), cursor + 8],
              [centre(index), join],
            ],
            { head: false },
          ),
        );
      }

      parts.push(
        route(
          [
            [centre(0), join],
            [centre(count - 1), join],
          ],
          { head: false },
        ),
        route(
          [
            [box.x + box.width / 2, join],
            [box.x + box.width / 2, barTop - 6],
          ],
          { head: false },
        ),
        slab({ x: box.x, y: barTop, width: box.width, height: UNDER_HEIGHT }, 'glass', label),
      );

      cursor = barTop + UNDER_HEIGHT;
    }

    if (statement) parts.push(statementLine(statement, box, cursor + STATEMENT_GAP));

    return group(...parts);
  };
}

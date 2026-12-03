import type { Body } from './frame.ts';
import { place, sharedSize, STATEMENT_GAP, STATEMENT_HEIGHT, statementLine } from './layout.ts';
import {
  badge,
  EDGE,
  group,
  icon,
  pill,
  pillWidth,
  route,
  slab,
  type IconName,
  type Tone,
} from './shapes.ts';
import { capHeight, CoverError, measure, text } from './text.ts';

export interface Row {
  title: string;
  detail?: string;
  icon?: IconName;
  tone?: Tone;

  /** What the row leads to, shown after an arrow. */
  result?: string;

  /** The outcome at the end of the row. With a tone it is drawn as a pill. */
  status?: { text: string; icon?: 'check' | 'cross'; tone?: Tone };
}

export interface RowsOptions {
  /** Two to four rows. */
  rows: Row[];
  statement?: string;
}

const STATUS_SIZE = 26;

function statusWidth(status: Row['status']): number {
  if (!status) return 0;
  if (status.tone) return pillWidth(status.text);

  return measure(status.text, 'strong', STATUS_SIZE) + (status.icon ? STATUS_SIZE + 12 : 0);
}

/** Full-width rows, for a list of cases that each end in an outcome. */
export function rows({ rows: items, statement }: RowsOptions): Body {
  return (box) => {
    const count = items.length;
    const spacing = 14;
    const below = statement ? STATEMENT_HEIGHT : 0;

    const height = Math.min(104, (box.height - below - (count - 1) * spacing) / count - EDGE);

    if (height < 62) {
      throw new CoverError(
        `${count} rows leave ${Math.floor(height)} units each, which is too little to read. Use fewer rows, or leave out the note or the statement.`,
      );
    }

    const top = place(box, count * (height + EDGE) + (count - 1) * spacing + below);
    const pad = 28;

    const left = box.x + pad + (items.some((item) => item.icon) ? 48 + 20 : 0);
    const right = box.x + box.width - pad;

    const statusColumn = Math.max(...items.map((item) => statusWidth(item.status)));
    const end = statusColumn ? right - statusColumn - 28 : right;

    const withResult = items.some((item) => item.result);
    const stacked = withResult || items.some((item) => item.status && item.detail);

    const arrowX = box.x + box.width * 0.36;
    const resultX = arrowX + 34 + 20;

    const titles = items.map((item) => item.title);
    const details = items.map((item) => item.detail);

    // Details either sit under the title or, when a row has nothing else to show, at its far end.
    const sideDetail = stacked
      ? 0
      : Math.max(0, ...details.map((detail) => (detail ? measure(detail, 'detail', 24) : 0)));

    const titleWidth = (withResult ? arrowX - 24 : end - (sideDetail ? sideDetail + 32 : 0)) - left;
    const titleSize = sharedSize(titles, 'title', titleWidth, { size: 32 });
    const detailSize = stacked ? sharedSize(details, 'detail', titleWidth, { size: 22 }) : 24;

    const results = items.map((item) => item.result);
    const resultSize = sharedSize(results, 'title', end - resultX, { size: 32 });

    const parts = items.map((item, index) => {
      const y = top + index * (height + EDGE + spacing);
      const middle = y + height / 2;
      const content: string[] = [];

      if (item.icon) {
        content.push(badge(item.icon, { x: box.x + pad, y: middle - 24, size: 48 }));
      }

      const titleCap = capHeight('title', titleSize);
      const under = stacked && item.detail ? 15 + capHeight('detail', detailSize) : 0;
      const titleTop = middle - (titleCap + under) / 2;

      content.push(
        text({ x: left, y: titleTop, lines: [item.title], role: 'title', size: titleSize }),
      );

      if (item.detail && stacked) {
        content.push(
          text({
            x: left,
            y: titleTop + titleCap + 15,
            lines: [item.detail],
            role: 'detail',
            size: detailSize,
          }),
        );
      }

      if (item.detail && !stacked) {
        content.push(
          text({
            x: end,
            y: middle - capHeight('detail', detailSize) / 2,
            lines: [item.detail],
            role: 'detail',
            size: detailSize,
            anchor: 'end',
          }),
        );
      }

      if (item.result) {
        content.push(
          route([
            [arrowX, middle],
            [arrowX + 34, middle],
          ]),
          text({
            x: resultX,
            y: middle - capHeight('title', resultSize) / 2,
            lines: [item.result],
            role: 'title',
            size: resultSize,
          }),
        );
      }

      const { status } = item;

      if (status?.tone) {
        const x = right - pillWidth(status.text) / 2;
        content.push(pill({ x, y: middle, value: status.text, tone: status.tone }));
      }

      if (status && !status.tone) {
        const labelWidth = measure(status.text, 'strong', STATUS_SIZE);

        content.push(
          text({
            x: right,
            y: middle - capHeight('strong', STATUS_SIZE) / 2,
            lines: [status.text],
            role: 'strong',
            size: STATUS_SIZE,
            anchor: 'end',
          }),
        );

        if (status.icon) {
          content.push(
            icon(status.icon, {
              x: right - labelWidth - 12 - STATUS_SIZE,
              y: middle - STATUS_SIZE / 2,
              size: STATUS_SIZE,
            }),
          );
        }
      }

      return slab({ x: box.x, y, width: box.width, height }, item.tone, group(...content));
    });

    if (statement) {
      const y = top + count * (height + EDGE) + (count - 1) * spacing + STATEMENT_GAP;
      parts.push(statementLine(statement, box, y));
    }

    return group(...parts);
  };
}

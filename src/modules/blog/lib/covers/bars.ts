import type { Body } from './frame.ts';
import { clamp } from './layout.ts';
import { EDGE, group, pill, PILL_HEIGHT, pillWidth, slab } from './shapes.ts';
import { capHeight, CoverError, fitText, measure, text, unit } from './text.ts';

/** The fills a bar can have. Brand is the default measure; saffron marks the part to notice. */
export type BarTone = 'brand' | 'soft' | 'ink' | 'saffron';

export interface BarRow {
  title: string;
  detail?: string;

  /** The row's total, written out at the end of its bar. */
  total?: string;

  /** Parts of the bar from left to right. A `gap` is empty space, for a bar that starts late. */
  segments: { value: number; label?: string; tone?: BarTone | 'gap' }[];
}

export interface BarsOptions {
  /** Two or three rows. */
  rows: BarRow[];

  /** What the bars measure, such as "36-month cost". */
  caption?: string;
  legend?: { text: string; tone: BarTone }[];

  /** Values named along the top of the track, such as times of day. */
  ticks?: { value: number; text: string }[];

  /** A limit drawn across every bar, such as a quota. */
  marker?: { value: number; text: string };

  /** The value at the right end of the track. Defaults to the largest total, tick or marker. */
  max?: number;
}

const BAR_HEIGHT = 44;
const LABEL_SIZE = 22;
const TITLE_SIZE = 30;
const TOTAL_SIZE = 34;

/** Horizontal bars on one white panel, for comparing quantities on an honest shared scale. */
export function bars({ rows, caption, legend = [], ticks = [], marker, max }: BarsOptions): Body {
  return (box) => {
    const pad = 30;
    const panel = { x: box.x, y: box.y, width: box.width, height: box.height - EDGE };

    const inner = {
      x: panel.x + pad,
      y: panel.y + 24,
      width: panel.width - pad * 2,
      height: panel.height - 46,
    };

    // The legend shares the top row with the caption unless ticks or a marker need that row.
    const legendBelow = legend.length > 0 && (ticks.length > 0 || marker !== undefined);
    const topRow = marker ? PILL_HEIGHT : caption || ticks.length || legend.length ? 24 : 0;

    const header = topRow ? topRow + 14 : 0;
    const footer = legendBelow ? 40 : 0;
    const rowHeight = (inner.height - header - footer) / rows.length;

    if (rowHeight < 64) {
      throw new CoverError(
        `${rows.length} bars leave ${Math.floor(rowHeight)} units each, which is too little to read. Use fewer bars, or leave out the note.`,
      );
    }

    const labelWidth = (row: BarRow) =>
      Math.max(
        measure(row.title, 'title', TITLE_SIZE),
        row.detail ? measure(row.detail, 'detail', LABEL_SIZE) : 0,
      );

    const labelColumn = Math.min(340, Math.max(...rows.map(labelWidth)) + 30);
    const widestTotal = Math.max(
      ...rows.map((row) => (row.total ? measure(row.total, 'title', TOTAL_SIZE) : 0)),
    );
    const totalColumn = widestTotal ? widestTotal + 26 : 0;

    const trackX = inner.x + labelColumn;
    const trackWidth = inner.width - labelColumn - totalColumn;

    const sums = rows.map((row) => row.segments.reduce((sum, { value }) => sum + value, 0));
    const peak = max ?? Math.max(marker?.value ?? 0, ...ticks.map(({ value }) => value), ...sums);
    const scale = trackWidth / peak;

    const rowsTop = inner.y + header;
    const rowsBottom = rowsTop + rowHeight * rows.length;
    const topMiddle = inner.y + topRow / 2;

    const content: string[] = [];

    const label = (value: string, x: number, middle: number, anchor: 'start' | 'middle' | 'end') =>
      text({
        x,
        y: middle - capHeight('detail', LABEL_SIZE) / 2,
        lines: [value],
        role: 'detail',
        size: LABEL_SIZE,
        anchor,
      });

    if (caption) content.push(label(caption, inner.x, topMiddle, 'start'));

    ticks.forEach((tick, index) => {
      const x = trackX + tick.value * scale;
      const anchor = index === 0 ? 'start' : index === ticks.length - 1 ? 'end' : 'middle';

      content.push(
        `<path class="cover-rule" d="M${unit(x)} ${unit(rowsTop - 4)}V${unit(rowsBottom)}"/>`,
        label(tick.text, x, topMiddle, anchor),
      );
    });

    if (legend.length) {
      const middle = legendBelow ? rowsBottom + footer - 12 : topMiddle;
      const dot = 9;

      const widths = legend.map(
        (entry) => dot * 2 + 10 + measure(entry.text, 'detail', LABEL_SIZE),
      );
      const spacing = 30;
      const total = widths.reduce((sum, width) => sum + width, 0) + spacing * (legend.length - 1);

      // Below the bars the legend lines up with the track; in the top row it sits at the right.
      let x = legendBelow ? trackX : inner.x + inner.width - total;

      legend.forEach((entry, index) => {
        content.push(
          `<g class="cover-bar is-${entry.tone}"><circle cx="${unit(x + dot)}" cy="${unit(middle)}" r="${dot}"/></g>`,
          label(entry.text, x + dot * 2 + 10, middle, 'start'),
        );

        x += widths[index] + spacing;
      });
    }

    rows.forEach((row, index) => {
      const middle = rowsTop + rowHeight * (index + 0.5);
      const title = fitText(row.title, 'title', labelColumn - 30, { size: TITLE_SIZE });

      const titleCap = capHeight('title', title.size);
      const under = row.detail ? 14 + capHeight('detail', LABEL_SIZE) : 0;
      const titleTop = middle - (titleCap + under) / 2;

      content.push(
        text({ x: inner.x, y: titleTop, lines: title.lines, role: 'title', size: title.size }),
      );

      if (row.detail) {
        const detail = fitText(row.detail, 'detail', labelColumn - 30, { size: LABEL_SIZE });

        content.push(
          text({
            x: inner.x,
            y: titleTop + titleCap + 14,
            lines: detail.lines,
            role: 'detail',
            size: detail.size,
          }),
        );
      }

      let x = trackX;

      for (const segment of row.segments) {
        const width = segment.value * scale;

        if (segment.tone !== 'gap') {
          // A sliver of the track stays clear between neighbouring parts.
          const drawn = Math.max(0, width - 3);
          const fits =
            segment.label !== undefined && measure(segment.label, 'strong', 22) + 20 <= drawn;

          const name = fits
            ? text({
                x: x + drawn / 2,
                y: middle - capHeight('strong', 22) / 2,
                lines: [segment.label!],
                role: 'strong',
                size: 22,
                anchor: 'middle',
              })
            : '';

          content.push(
            group(
              `<g class="cover-bar is-${segment.tone ?? 'brand'}">`,
              `<rect x="${unit(x)}" y="${unit(middle - BAR_HEIGHT / 2)}" width="${unit(drawn)}" height="${BAR_HEIGHT}" rx="9"/>`,
              name,
              '</g>',
            ),
          );
        }

        x += width;
      }

      if (row.total) {
        content.push(
          text({
            x: inner.x + inner.width,
            y: middle - capHeight('title', TOTAL_SIZE) / 2,
            lines: [row.total],
            role: 'title',
            size: TOTAL_SIZE,
            anchor: 'end',
          }),
        );
      }
    });

    if (marker) {
      const x = trackX + marker.value * scale;
      const half = pillWidth(marker.text) / 2;

      content.push(
        `<path class="cover-marker" d="M${unit(x)} ${unit(inner.y + PILL_HEIGHT)}V${unit(rowsBottom)}"/>`,
        pill({
          x: clamp(x, inner.x + half, inner.x + inner.width - half),
          y: inner.y + PILL_HEIGHT / 2,
          value: marker.text,
          tone: 'ink',
        }),
      );
    }

    return slab(panel, 'white', group(...content));
  };
}

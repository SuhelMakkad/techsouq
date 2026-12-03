import type { Body } from './frame.ts';
import { drawStack, linesPiece, place, sharedSize, stackHeight } from './layout.ts';
import { EDGE, group, route, slab, type Tone } from './shapes.ts';
import { capHeight, CoverError, fitText, measure, text } from './text.ts';

export interface BranchOptions {
  /** The thing being decided, on the left. */
  start: { title: string; detail?: string; tone?: Tone };

  /** Three or four outcomes, each a short name and what it means. */
  options: { title: string; detail?: string; tone?: Tone }[];
}

const CARD_TOP = 28;
const CARD_BOTTOM = 30;

/** One starting point that leads to several outcomes. */
export function branch({ start, options }: BranchOptions): Body {
  return (box) => {
    const count = options.length;
    const spacing = 12;

    const startWidth = 290;
    const gap = 84;
    const rowX = box.x + startWidth + gap;
    const rowWidth = box.width - startWidth - gap;

    const rowHeight = Math.min(78, (box.height - (count - 1) * spacing) / count - EDGE);

    if (rowHeight < 58) {
      throw new CoverError(
        `${count} outcomes leave ${Math.floor(rowHeight)} units each, which is too little to read. Use fewer, or leave out the note.`,
      );
    }

    const total = count * (rowHeight + EDGE) + (count - 1) * spacing;
    const top = place(box, total);

    const pad = 26;
    const title = fitText(start.title, 'title', startWidth - pad * 2, { lines: 2, size: 38 });
    const detail = start.detail
      ? fitText(start.detail, 'detail', startWidth - pad * 2, { lines: 2, size: 23 })
      : undefined;

    const pieces = [linesPiece(title.lines, 'title', title.size, 18)];
    if (detail) pieces.push(linesPiece(detail.lines, 'detail', detail.size, 0));

    const startHeight = Math.min(total - EDGE, CARD_TOP + stackHeight(pieces) + CARD_BOTTOM);
    const startTop = top + (total - EDGE - startHeight) / 2;
    const startMiddle = startTop + startHeight / 2;

    const titles = options.map((option) => option.title);
    const titleSize = sharedSize(titles, 'title', rowWidth * 0.4, { size: 28 });
    const titleColumn = Math.max(...titles.map((value) => measure(value, 'title', titleSize))) + 28;

    const details = options.map((option) => option.detail);
    const detailSize = sharedSize(details, 'detail', rowWidth - 24 * 2 - titleColumn, { size: 22 });

    const parts = [
      slab(
        { x: box.x, y: startTop, width: startWidth, height: startHeight },
        start.tone ?? 'ink',
        drawStack(pieces, box.x + pad, startTop + CARD_TOP),
      ),
    ];

    options.forEach((option, index) => {
      const y = top + index * (rowHeight + EDGE + spacing);
      const middle = y + rowHeight / 2;
      const bend = box.x + startWidth + gap / 2;

      const content = [
        text({
          x: rowX + 24,
          y: middle - capHeight('title', titleSize) / 2,
          lines: [option.title],
          role: 'title',
          size: titleSize,
        }),
      ];

      if (option.detail) {
        content.push(
          text({
            x: rowX + 24 + titleColumn,
            y: middle - capHeight('detail', detailSize) / 2,
            lines: [option.detail],
            role: 'detail',
            size: detailSize,
          }),
        );
      }

      parts.push(
        route([
          [box.x + startWidth + 12, startMiddle],
          [bend, startMiddle],
          [bend, middle],
          [rowX - 12, middle],
        ]),
        slab({ x: rowX, y, width: rowWidth, height: rowHeight }, option.tone, group(...content)),
      );
    });

    return group(...parts);
  };
}

import type { Body } from './frame.ts';
import { place, STATEMENT_GAP, STATEMENT_HEIGHT, statementLine } from './layout.ts';
import { badge, EDGE, group, pill, pillWidth, route, slab, type Tone } from './shapes.ts';
import { capHeight, fitText, text, unit } from './text.ts';

export interface Panel {
  heading: string;
  icon?: 'check' | 'cross';
  tone?: Tone;

  /** Short lines set large. A quiet line recedes; a flag pins a saffron label to its end. */
  lines: { text: string; quiet?: boolean; flag?: string }[];
}

export interface CompareOptions {
  /** Two panels. */
  panels: Panel[];

  /** An arrow from each panel to the next, when one produces the other. */
  arrow?: boolean;
  statement?: string;
}

/** Panels side by side, for two results of the same test or two versions of the same list. */
export function compare({ panels, arrow = false, statement }: CompareOptions): Body {
  return (box) => {
    const count = panels.length;
    const gap = arrow ? 64 : 28;

    const width = (box.width - gap * (count - 1)) / count;
    const pad = 30;
    const inner = width - pad * 2;

    const lineWidth = (line: Panel['lines'][number]) =>
      inner - (line.flag ? pillWidth(line.flag) + 20 : 0);

    const sizes = panels.flatMap((panel) =>
      panel.lines.map((line) => fitText(line.text, 'title', lineWidth(line), { size: 44 }).size),
    );

    const lineSize = Math.min(...sizes);
    const pitch = capHeight('title', lineSize) + 24;
    const most = Math.max(...panels.map((panel) => panel.lines.length));

    const headingRow = 40;
    const height = 26 + headingRow + 20 + 30 + most * pitch - 24 + 32;

    const top = place(box, height + EDGE + (statement ? STATEMENT_HEIGHT : 0));

    const parts = panels.map((panel, index) => {
      const x = box.x + index * (width + gap);
      const headingMiddle = top + 26 + headingRow / 2;
      const content: string[] = [];

      if (panel.icon) {
        content.push(badge(panel.icon, { x: x + pad, y: headingMiddle - 20, size: 40 }));
      }

      const rule = top + 26 + headingRow + 20;

      content.push(
        text({
          x: x + pad + (panel.icon ? 40 + 14 : 0),
          y: headingMiddle - capHeight('strong', 24) / 2,
          lines: [panel.heading],
          role: 'strong',
          size: 24,
        }),
        `<path class="cover-rule" d="M${unit(x + pad)} ${unit(rule)}H${unit(x + width - pad)}"/>`,
      );

      panel.lines.forEach((line, row) => {
        const y = rule + 30 + row * pitch;

        content.push(
          text({
            x: x + pad,
            y,
            lines: [line.text],
            role: 'title',
            size: lineSize,
            tint: line.quiet ? 'is-quiet' : undefined,
          }),
        );

        if (line.flag) {
          content.push(
            pill({
              x: x + width - pad - pillWidth(line.flag) / 2,
              y: y + capHeight('title', lineSize) / 2,
              value: line.flag,
            }),
          );
        }
      });

      return slab({ x, y: top, width, height }, panel.tone, group(...content));
    });

    if (arrow) {
      for (let index = 0; index < count - 1; index += 1) {
        const x = box.x + index * (width + gap) + width;

        parts.push(
          route([
            [x + 14, top + height / 2],
            [x + gap - 14, top + height / 2],
          ]),
        );
      }
    }

    if (statement) parts.push(statementLine(statement, box, top + height + EDGE + STATEMENT_GAP));

    return group(...parts);
  };
}

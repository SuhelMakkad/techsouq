interface Props {
  children: string;
  x: number;
  y: number;
  size: number;
  color?: string;
  align?: 'start' | 'middle' | 'end';
  display?: boolean;
  weight?: number;
}

// Explicit line breaks keep short headings in the same position across preview and export.
export function Label({
  children,
  x,
  y,
  size,
  color = '#101a34',
  align = 'start',
  display = false,
  weight = 550,
}: Props) {
  return children.split('\n').map((line, i) => (
    <text
      key={i}
      x={x}
      y={y + i * size * (display ? 1.01 : 1.23)}
      fill={color}
      fontFamily={
        display ? "Roobert, 'Figtree Variable', sans-serif" : "'Inter Variable', sans-serif"
      }
      fontSize={size}
      fontWeight={weight}
      letterSpacing={size * (display ? -0.048 : -0.028)}
      textAnchor={align}
    >
      {line}
    </text>
  ));
}

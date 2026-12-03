export interface FontFaces {
  /** `@font-face` rules for every recognised file, or an empty string when there are none. */
  css: string;

  /** The file worth preloading: the variable font if there is one, otherwise the medium weight. */
  preload?: string;
}

const WEIGHTS: [pattern: RegExp, weight: string][] = [
  [/variable|vf\b|wght/i, '300 800'],
  [/semi-?bold|demi/i, '600'],
  [/extra-?bold|heavy/i, '800'],
  [/bold/i, '700'],
  [/medium/i, '500'],
  [/light/i, '300'],
  [/regular|book|roman/i, '400'],
];

/** Reads the weight a font file covers from its name, such as `Roobert-SemiBold.woff2`. */
export function fontWeight(fileName: string): string | undefined {
  return WEIGHTS.find(([pattern]) => pattern.test(fileName))?.[1];
}

/**
 * Builds `@font-face` rules for a family from a map of source paths to served URLs. Italic files
 * and files whose weight cannot be read from the name are left out.
 */
export function fontFaceRules(family: string, files: Record<string, string>): FontFaces {
  const faces = Object.entries(files)
    .map(([path, url]) => ({ url, name: path.split('/').pop() ?? path }))
    .filter(({ name }) => !/italic|oblique/i.test(name))
    .map(({ url, name }) => ({ url, weight: fontWeight(name) }))
    .filter((face): face is { url: string; weight: string } => face.weight !== undefined)
    .sort((a, b) => a.weight.localeCompare(b.weight));

  const css = faces
    .map(
      ({ url, weight }) =>
        `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:swap;src:url('${url}') format('woff2')}`,
    )
    .join('');

  const preferred =
    faces.find(({ weight }) => weight.includes(' ')) ??
    faces.find(({ weight }) => weight === '500') ??
    faces[0];

  return { css, preload: preferred?.url };
}

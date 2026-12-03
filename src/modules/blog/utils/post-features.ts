export interface PostFeatures {
  /** The article embeds one of the interactive tools from the blog components directory. */
  tool: boolean;

  /** The article links to a worksheet in `public/downloads/`. */
  worksheet: boolean;
}

const TOOL_IMPORT = /^import\s+\w+\s+from\s+['"]@\/modules\/blog\/components\/[\w-]+\.astro['"]/m;
const WORKSHEET_LINK = /["'(](\/downloads\/[\w-]+\.\w+)/;

/** Every interactive tool carries this id, so an article can link straight to the one it embeds. */
export const TOOL_ANCHOR = 'interactive-tool';

/** The path of the first worksheet the article links to, if it has one. */
export function worksheetPath(body = ''): string | undefined {
  return WORKSHEET_LINK.exec(body)?.[1];
}

export function postFeatures(body = ''): PostFeatures {
  return { tool: TOOL_IMPORT.test(body), worksheet: worksheetPath(body) !== undefined };
}

/** Turns a category name into the value used by the blog's `?topic=` filter. */
export function topicSlug(category: string): string {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

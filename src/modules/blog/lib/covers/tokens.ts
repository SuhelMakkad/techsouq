/**
 * Reads the custom properties declared in a stylesheet's `@theme` block, so a cover drawn outside
 * the site uses the same colours and font stacks as the pages.
 */
export function themeTokens(stylesheet: string): Record<string, string> {
  const theme = stylesheet.match(/@theme\s*\{([\s\S]*?)\n\}/)?.[1] ?? '';
  const withoutComments = theme.replace(/\/\*[\s\S]*?\*\//g, '');

  const tokens: Record<string, string> = {};

  for (const [, name, value] of withoutComments.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    tokens[name] = value.replace(/\s+/g, ' ').trim();
  }

  return tokens;
}

/** Writes tokens back out as declarations for a `:root` rule. */
export function tokenDeclarations(tokens: Record<string, string>): string {
  return Object.entries(tokens)
    .map(([name, value]) => `${name}: ${value};`)
    .join('\n');
}

/** Lists the custom properties a stylesheet reads with `var()`. */
export function tokensUsed(stylesheet: string): string[] {
  const names = [...stylesheet.matchAll(/var\(\s*(--[\w-]+)/g)].map(([, name]) => name);

  return [...new Set(names)].sort();
}

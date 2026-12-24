/**
 * Length of the longest unbreakable word in a heading (HTML allowed). Passed to CSS as
 * --longest-word so .display-2 and .display-3 can shrink just enough to fit the screen.
 */
export function longestWord(html: string): number {
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+|(?<=-)/);
  return Math.max(1, ...words.map((w) => w.length));
}

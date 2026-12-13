/**
 * Which station card a sideways-scrolled row is showing (phones only, where the three cards sit
 * in a row of `count`, `stride` px apart). A row scrolled to its end shows the last card even
 * when that card cannot reach the left edge.
 */
export function shownCard(
  scrollLeft: number,
  stride: number,
  maxScroll: number,
  count: number,
): number {
  if (count <= 0 || stride <= 0) return 0;
  if (scrollLeft >= maxScroll - 2) return count - 1;
  return Math.min(count - 1, Math.max(0, Math.round(scrollLeft / stride)));
}

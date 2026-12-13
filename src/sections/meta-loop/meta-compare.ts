/*
 * The Meta before/after toggle. It rests on "after" (With Onlyfold AI): the first render, reduced
 * motion and no-JS state. While the panel is on screen and motion is allowed it flips every 4s
 * until the visitor picks a side.
 */

export const COMPARE_FLIP_MS = 4000;

export type CompareSide = "before" | "after";

export const INITIAL_SIDE: CompareSide = "after";

export const otherSide = (side: CompareSide): CompareSide =>
  side === "after" ? "before" : "after";

/** Whether the 4s flip runs: motion allowed, on screen, and not yet picked. */
export function compareFlipping({
  animated,
  inView,
  held,
}: {
  readonly animated: boolean;
  readonly inView: boolean;
  readonly held: boolean;
}): boolean {
  return animated && inView && !held;
}

/** The grid of `count` people: which are buyers. */
export function buyerGrid(
  count: number,
  buyers: readonly number[],
): readonly boolean[] {
  return Array.from({ length: count }, (_, index) => buyers.includes(index));
}

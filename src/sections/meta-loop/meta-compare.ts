/*
 * The Meta before/after toggle. It rests on "after" (With Onlyfold AI): the first render, reduced
 * motion and no-JS state. The first time the panel is on screen with motion allowed it switches to
 * "before", then flips every 4s (paused under focus or pointer) until the visitor picks a side.
 */

export const COMPARE_FLIP_MS = 4000;

export type CompareSide = "before" | "after";

export const INITIAL_SIDE: CompareSide = "after";

/** Where the loop starts its first run, so the first flip reads before → after. */
export const START_SIDE: CompareSide = "before";

export const otherSide = (side: CompareSide): CompareSide =>
  side === "after" ? "before" : "after";

/** Whether the 4s flip runs: motion allowed, on screen, not paused, and not yet picked. */
export function compareFlipping({
  animated,
  inView,
  paused,
  held,
}: {
  readonly animated: boolean;
  readonly inView: boolean;
  readonly paused: boolean;
  readonly held: boolean;
}): boolean {
  return animated && inView && !paused && !held;
}

/** The grid of `count` people: which are buyers. */
export function buyerGrid(
  count: number,
  buyers: readonly number[],
): readonly boolean[] {
  return Array.from({ length: count }, (_, index) => buyers.includes(index));
}

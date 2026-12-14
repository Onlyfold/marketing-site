/*
 * The race animation as pure functions. Every 1400ms the step advances 0-7 and wraps. Timeline
 * row i shows once the step passes i, the outcome rows from step 5, the AI's bar fills at step 1,
 * and the team's bar crawls 20% per step. FINISHED_STEP is the rest state (first render and
 * reduced motion): everything shown, both endings visible.
 */

export const RACE_TICK_MS = 1400;
export const LAST_STEP = 7;
export const FINISHED_STEP = 9;
export const OUTCOME_STEP = 5;

/** Full 0-7 passes the race plays before it holds the finished state. */
export const RACE_LOOPS = 2;
/** Ticks in the whole run; at this tick the race rests finished for good. */
export const RACE_TOTAL_TICKS = (LAST_STEP + 1) * RACE_LOOPS;

/** The step shown `tick` ticks after the race started: 0-7 per loop, then FINISHED_STEP. */
export function stepAtTick(tick: number): number {
  return tick >= RACE_TOTAL_TICKS ? FINISHED_STEP : tick % (LAST_STEP + 1);
}

export function rowVisible(step: number, index: number): boolean {
  return step > index;
}

export function outcomeVisible(step: number): boolean {
  return step >= OUTCOME_STEP;
}

export function fastFilled(step: number): boolean {
  return step >= 1;
}

/** Fill of the team's bar, 0-100: five steps to full. */
export function slowPercent(step: number): number {
  return Math.min(100, Math.min(step, LAST_STEP) * 20);
}

/** Index into the team's wait labels. */
export function slowLabelIndex(step: number): number {
  return Math.min(step, LAST_STEP);
}

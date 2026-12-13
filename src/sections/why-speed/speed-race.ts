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

/** The step after `step`, wrapping from 7 back to 0. */
export function nextStep(step: number): number {
  return step + 1 > LAST_STEP ? 0 : step + 1;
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

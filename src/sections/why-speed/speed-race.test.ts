import { describe, expect, it } from "vitest";
import {
  FINISHED_STEP,
  fastFilled,
  RACE_TOTAL_TICKS,
  outcomeVisible,
  rowVisible,
  slowLabelIndex,
  slowPercent,
  stepAtTick,
} from "./speed-race";

describe("speed race steps", () => {
  it("plays two 0 to 7 loops then holds the finished step", () => {
    expect(RACE_TOTAL_TICKS).toBe(16);
    expect([0, 1, 7, 8, 9, 15].map(stepAtTick)).toEqual([0, 1, 7, 0, 1, 7]);
    expect(stepAtTick(RACE_TOTAL_TICKS)).toBe(FINISHED_STEP);
    expect(stepAtTick(RACE_TOTAL_TICKS + 100)).toBe(FINISHED_STEP);
  });

  it("reveals timeline rows one per step and outcomes from step 5", () => {
    expect([0, 1, 2, 3, 4].map((s) => rowVisible(s, 0))).toEqual([
      false,
      true,
      true,
      true,
      true,
    ]);
    expect(rowVisible(3, 3)).toBe(false);
    expect(rowVisible(4, 3)).toBe(true);
    expect(outcomeVisible(4)).toBe(false);
    expect(outcomeVisible(5)).toBe(true);
  });

  it("fills the AI bar at step 1 and the team's bar 20% a step", () => {
    expect(fastFilled(0)).toBe(false);
    expect(fastFilled(1)).toBe(true);
    expect([0, 1, 4, 5, 7].map(slowPercent)).toEqual([0, 20, 80, 100, 100]);
    expect(slowLabelIndex(7)).toBe(7);
  });

  it("shows everything at the finished step", () => {
    expect(outcomeVisible(FINISHED_STEP)).toBe(true);
    expect(rowVisible(FINISHED_STEP, 3)).toBe(true);
    expect(fastFilled(FINISHED_STEP)).toBe(true);
    expect(slowPercent(FINISHED_STEP)).toBe(100);
    expect(slowLabelIndex(FINISHED_STEP)).toBe(7);
  });
});

import { describe, expect, it } from "vitest";
import { isSideways } from "./use-row-swipe";

describe("row swipe", () => {
  it("counts only gestures that move more sideways than vertically", () => {
    expect(isSideways(-120, 10)).toBe(true);
    expect(isSideways(40, -40)).toBe(false);
    expect(isSideways(5, 300)).toBe(false);
  });
});

import { describe, expect, it } from "vitest";
import { isRealMouseMove } from "./use-hover-focus-pause";

describe("isRealMouseMove", () => {
  it("counts a mouse that moved", () => {
    expect(isRealMouseMove("mouse", 3, 0)).toBe(true);
    expect(isRealMouseMove("mouse", 0, -2)).toBe(true);
  });

  it("ignores a resting mouse the page scrolled under, and touch or pen", () => {
    expect(isRealMouseMove("mouse", 0, 0)).toBe(false);
    expect(isRealMouseMove("touch", 4, 4)).toBe(false);
    expect(isRealMouseMove("pen", 4, 4)).toBe(false);
  });
});

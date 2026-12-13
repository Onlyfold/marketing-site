import { describe, expect, it } from "vitest";
import {
  buyerGrid,
  compareFlipping,
  INITIAL_SIDE,
  otherSide,
  START_SIDE,
} from "./meta-compare";

describe("meta compare toggle", () => {
  it("rests on With Onlyfold AI and starts its loop on the before side", () => {
    expect(INITIAL_SIDE).toBe("after");
    expect(START_SIDE).toBe("before");
    expect(otherSide(START_SIDE)).toBe("after");
    expect(otherSide("after")).toBe("before");
  });

  it("flips only with motion, on screen, unpaused, and before the visitor picks", () => {
    const on = { animated: true, inView: true, paused: false, held: false };
    expect(compareFlipping(on)).toBe(true);
    expect(compareFlipping({ ...on, animated: false })).toBe(false);
    expect(compareFlipping({ ...on, inView: false })).toBe(false);
    expect(compareFlipping({ ...on, paused: true })).toBe(false);
    expect(compareFlipping({ ...on, held: true })).toBe(false);
  });

  it("marks the listed people as buyers", () => {
    expect(buyerGrid(4, [1, 3])).toEqual([false, true, false, true]);
  });
});

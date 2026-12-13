import { describe, expect, it } from "vitest";
import { trustBadgeLabels } from "@/components/ui/trust-badges.content";
import {
  buyerGrid,
  compareFlipping,
  INITIAL_SIDE,
  otherSide,
} from "./meta-compare";
import { metaLoopContent } from "./meta-loop.content";

const { compare } = metaLoopContent;

describe("meta ads content", () => {
  it("credits the Meta Partner badge", () => {
    expect(trustBadgeLabels[metaLoopContent.badge]).toBe("Meta Partner");
  });

  it("has the board's title and three benefits", () => {
    expect(metaLoopContent.title).toBe(
      "Stop paying Meta to find form-fillers.",
    );
    expect(metaLoopContent.benefits).toHaveLength(3);
  });

  it("labels the toggle buttons as the board does", () => {
    expect([compare.before.label, compare.after.label]).toEqual([
      "Reporting form fills",
      "With Onlyfold AI",
    ]);
  });

  it("reports four events per side: only form fills before, buying signals after", () => {
    expect(compare.before.events).toHaveLength(4);
    expect(compare.after.events).toHaveLength(4);
    expect(compare.before.events.every((e) => e.tone === "plain")).toBe(true);
    expect(
      compare.after.events.filter((e) => e.tone === "signal"),
    ).toHaveLength(3);
  });

  it("finds 2 buyers in 12 before and 9 after", () => {
    for (const side of [compare.before, compare.after]) {
      expect(new Set(side.buyers).size).toBe(side.buyers.length);
      expect(side.buyers.every((i) => i >= 0 && i < compare.people)).toBe(true);
    }
    expect(
      buyerGrid(compare.people, compare.before.buyers).filter(Boolean),
    ).toHaveLength(2);
    expect(
      buyerGrid(compare.people, compare.after.buyers).filter(Boolean),
    ).toHaveLength(9);
    expect(buyerGrid(compare.people, compare.after.buyers)).toHaveLength(12);
  });
});

describe("meta compare toggle", () => {
  it("rests on With Onlyfold AI and flips between the two sides", () => {
    expect(INITIAL_SIDE).toBe("after");
    expect(otherSide("after")).toBe("before");
    expect(otherSide("before")).toBe("after");
  });

  it("flips only with motion, on screen, and before the visitor picks", () => {
    expect(compareFlipping({ animated: true, inView: true, held: false })).toBe(
      true,
    );
    expect(
      compareFlipping({ animated: false, inView: true, held: false }),
    ).toBe(false);
    expect(
      compareFlipping({ animated: true, inView: false, held: false }),
    ).toBe(false);
    expect(compareFlipping({ animated: true, inView: true, held: true })).toBe(
      false,
    );
  });
});

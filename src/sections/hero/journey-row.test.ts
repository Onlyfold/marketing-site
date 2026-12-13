import { describe, expect, it } from "vitest";
import { shownCard } from "./journey-row";

describe("shownCard", () => {
  it("picks the card nearest the left edge", () => {
    expect(shownCard(0, 300, 640, 3)).toBe(0);
    expect(shownCard(140, 300, 640, 3)).toBe(0);
    expect(shownCard(160, 300, 640, 3)).toBe(1);
    expect(shownCard(310, 300, 640, 3)).toBe(1);
  });

  it("shows the last card once the row is scrolled to its end", () => {
    expect(shownCard(640, 300, 640, 3)).toBe(2);
    expect(shownCard(639, 300, 640, 3)).toBe(2);
  });

  it("stays in range on overscroll and on an unmeasured row", () => {
    expect(shownCard(-40, 300, 640, 3)).toBe(0);
    expect(shownCard(0, 0, 0, 3)).toBe(0);
    expect(shownCard(10, 300, 640, 0)).toBe(0);
  });
});

import { describe, expect, it } from "vitest";
import { formatInrCompact, formatLeadsCount } from "./format-number";

describe("formatInrCompact", () => {
  it.each([
    [48000, "₹48,000"],
    [99999.6, "₹1L"],
    [288000, "₹2.9L"],
    [1200000, "₹12L"],
    [9_995_000, "₹1Cr"],
    [12_000_000, "₹1.2Cr"],
    [240_000_000, "₹24Cr"],
  ])("%d → %s", (value, expected) =>
    expect(formatInrCompact(value)).toBe(expected),
  );
});

describe("formatLeadsCount", () => {
  it.each([
    [0, "0"],
    [0.1, "<1"],
    [3, "3"],
    [2.5, "3"],
  ])("%d → %s", (value, expected) =>
    expect(formatLeadsCount(value)).toBe(expected),
  );
});

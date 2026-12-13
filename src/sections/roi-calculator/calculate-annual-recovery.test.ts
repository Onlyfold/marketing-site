import { expect, it } from "vitest";
import {
  calculateAnnualRecovery,
  calculateMonthlyLeadsRecovered,
} from "./calculate-annual-recovery";

it("matches the default sliders", () => {
  const v = { leadsPerMonth: 50, averageDealValue: 8000, recoveryRate: 6 };
  expect(calculateMonthlyLeadsRecovered(v)).toBe(3);
  expect(calculateAnnualRecovery(v)).toBeCloseTo(288000);
});

it("handles the slider extremes", () => {
  expect(
    calculateMonthlyLeadsRecovered({
      leadsPerMonth: 10,
      averageDealValue: 500,
      recoveryRate: 1,
    }),
  ).toBeCloseTo(0.1);
  expect(
    calculateAnnualRecovery({
      leadsPerMonth: 1000,
      averageDealValue: 100000,
      recoveryRate: 20,
    }),
  ).toBeCloseTo(240_000_000);
});

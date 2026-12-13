import { expect, it } from "vitest";
import { storyContent } from "./story.content";

it("tells four beats in order with an outcome each", () => {
  expect(storyContent.beats.map((b) => b.id)).toEqual([
    "capture",
    "qualify",
    "alert",
    "followup",
  ]);
  for (const beat of storyContent.beats) {
    expect(beat.outcome.length).toBeGreaterThan(0);
    expect(beat.title.split(" ").length).toBeLessThanOrEqual(8);
  }
  expect(storyContent.beats[3]?.outcome).toBe(
    "Booked: Goa, 4 nights, ₹48,000.",
  );
});

import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { whySpeedContent } from "./why-speed.content";

const { heading, stats, cta, without, withOnlyfold, race } = whySpeedContent;

describe("why-speed content", () => {
  it("uses the board's heading", () => {
    expect(heading.title).toBe("Your ad buys the click. Speed wins the sale.");
    expect(heading.description).toBe(
      "Same lead. Same night. Two different endings.",
    );
  });

  it("has the three stats with no source text", () => {
    expect(stats.map((s) => s.value)).toEqual(["7×", "21×", "40%"]);
    expect(stats[0]?.text).toBe(
      "more likely to qualify a lead when you reply within the hour.",
    );
    expect(stats[1]?.text).toBe(
      "more likely to qualify when you reply in 5 minutes, not 30.",
    );
    expect(stats[2]?.text).toBe("of meetings are booked after office hours.");
    for (const stat of stats)
      expect(Object.keys(stat)).toEqual(["value", "text"]);
  });

  it("links the leak report to its own WhatsApp message", () => {
    expect(cta.label).toBe("Get my leak report");
    expect(cta.href).toBe(siteConfig.links.leakReport);
  });

  it("tells one Tuesday night in four rows per ending", () => {
    expect(without.rows).toHaveLength(4);
    expect(withOnlyfold.rows).toHaveLength(4);
    expect(withOnlyfold.rows[0]?.time).toBe("Tue 9:02 PM");
    expect(race.slowLabels).toHaveLength(8);
  });
});

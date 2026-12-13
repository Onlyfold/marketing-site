import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { heroContent, journeyContent } from "./hero.content";

describe("hero content", () => {
  it("links the CTAs to the demo and the story", () => {
    expect(heroContent.primaryCta.href).toBe(siteConfig.links.demo);
    expect(heroContent.secondaryCta.href).toBe(siteConfig.links.story);
  });

  it("has one station and one clock label per step", () => {
    expect(journeyContent.stations).toHaveLength(3);
    expect(journeyContent.clocks).toHaveLength(journeyContent.stations.length);
    expect(journeyContent.stations.map((s) => s.id)).toEqual([
      "capture",
      "qualify",
      "close",
    ]);
    expect(journeyContent.clocks.at(-1)).toBe("30 min to booked");
  });
});

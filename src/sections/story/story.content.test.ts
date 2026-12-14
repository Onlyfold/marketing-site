import { describe, expect, it } from "vitest";
import {
  alertContent,
  captureContent,
  chatContent,
  followUpContent,
  storyContent,
} from "./story.content";

describe("story content", () => {
  it("tells four beats in order, night to day", () => {
    expect(storyContent.beats.map((b) => [b.id, b.step, b.tone])).toEqual([
      ["capture", 1, "night"],
      ["qualify", 2, "night"],
      ["alert", 3, "night"],
      ["followup", 4, "day"],
    ]);
    expect(storyContent.heading).toBe("How it works · Meet Rohan");
  });

  it("keeps every title and body short enough for two lines", () => {
    for (const beat of storyContent.beats) {
      expect(beat.title.length).toBeLessThanOrEqual(40);
      expect(beat.body.length).toBeLessThanOrEqual(70);
      expect(beat.outcome.length).toBeGreaterThan(0);
    }
  });

  it("follows one Tuesday night: tap 9:02, qualified 9:04, alert 9:06, call 9:30", () => {
    const [capture, qualify, alert, followup] = storyContent.beats;
    expect(capture?.time).toBe("Tue, 9:02 PM");
    expect(capture?.outcome).toBe("Replied in 3 seconds.");
    expect(qualify?.time).toBe("Tue, 9:04 PM");
    expect(qualify?.outcome).toBe("Qualified in 2 minutes.");
    expect(captureContent.lead.sync.time).toBe("9:04 PM");
    expect(alert?.time).toBe("Tue, 9:06 PM");
    expect(alertContent.clock).toBe("9:06");
    expect(alert?.outcome).toContain("9:30 PM");
    expect(alertContent.summary).toContain("9:30 PM");
    expect(followup?.time).toBe("Tue, 9:32 PM");
    expect(followup?.outcome).toBe("Booked: Goa, 4 nights, ₹48,000.");
  });

  it("draws six sources into a record with four answered fields", () => {
    expect(captureContent.sources.map((s) => s.label)).toEqual([
      "Instagram",
      "Facebook",
      "Google",
      "Website",
      "JustDial",
      "Missed call",
    ]);
    expect(captureContent.lead.fields).toHaveLength(4);
    expect(captureContent.lead.status.label).toBe("Hot");
  });

  it("qualifies in five messages and labels the lead hot", () => {
    expect(chatContent.messages).toHaveLength(5);
    expect(chatContent.messages[0]?.from).toBe("in");
    expect(chatContent.chips.map((c) => c.label)).toEqual([
      "Hot lead",
      "Qualified",
    ]);
    // The amber and heat chips always carry the word "Hot".
    for (const chip of chatContent.chips) {
      if (chip.variant === "heat") expect(chip.label).toMatch(/Hot/);
    }
  });

  it("ends the follow-ups booked, at the same price as beat 4", () => {
    expect(followUpContent.steps).toHaveLength(4);
    expect(followUpContent.steps.at(-1)?.status).toBe("Paid");
    expect(followUpContent.booked.deal).toContain("₹48,000");
  });
});

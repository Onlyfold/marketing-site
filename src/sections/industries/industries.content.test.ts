import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { chatTranscript } from "./chat-transcript";
import { industriesContent } from "./industries.content";

const { industries, notListed, chat } = industriesContent;

describe("industries content", () => {
  it("lists the board's eight industries in order", () => {
    expect(industries.map((i) => i.name)).toEqual([
      "Tour & Travel",
      "Real Estate",
      "Coaching & EdTech",
      "Fintech",
      "Healthcare",
      "B2B Services",
      "Consulting",
      "Events & Ticketing",
    ]);
  });

  it("gives every industry a full chat and two-letter initials", () => {
    for (const industry of industries) {
      expect(industry.initials).toMatch(/^[A-Z]{2}$/);
      for (const text of [
        industry.moment,
        industry.business,
        industry.question,
        industry.answer,
        industry.outcome,
        industry.icon,
      ]) {
        expect(text.length).toBeGreaterThan(0);
      }
    }
  });

  it("sends 'Book a demo' to the shared demo link", () => {
    expect(notListed.cta.href).toBe(siteConfig.links.demo);
  });

  it("writes the whole chat into the screen-reader transcript", () => {
    const [first] = industries;
    const text = chatTranscript(first, chat);
    for (const part of [
      first.business,
      first.question,
      first.answer,
      first.outcome,
    ]) {
      expect(text).toContain(part);
    }
  });
});

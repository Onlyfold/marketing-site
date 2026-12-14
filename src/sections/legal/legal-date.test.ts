import { describe, expect, it } from "vitest";
import { dataDeletionContent } from "./data-deletion.content";
import { parseLegalDate } from "./legal-date";
import { privacyContent } from "./privacy.content";
import { termsContent } from "./terms.content";

describe("parseLegalDate", () => {
  it("reads the page's own date as UTC", () => {
    expect(parseLegalDate("November 11, 2026").toISOString()).toBe(
      "2026-11-11T00:00:00.000Z",
    );
  });
  it("rejects anything else", () => {
    expect(() => parseLegalDate("11/11/2026")).toThrow();
  });
  it("parses every legal page's last-updated date", () => {
    for (const page of [privacyContent, termsContent, dataDeletionContent]) {
      expect(() => parseLegalDate(page.lastUpdated)).not.toThrow();
    }
  });
});

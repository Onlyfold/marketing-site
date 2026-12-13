import { describe, expect, it } from "vitest";
import { dataDeletionContent } from "./data-deletion.content";
import { privacyContent } from "./privacy.content";
import { termsContent } from "./terms.content";

describe("legal content", () => {
  it.each([
    ["privacy", privacyContent],
    ["terms", termsContent],
    ["data deletion", dataDeletionContent],
  ])("never spells the brand OnlyFold in %s", (_name, content) => {
    expect(JSON.stringify(content)).not.toContain("OnlyFold");
  });
});

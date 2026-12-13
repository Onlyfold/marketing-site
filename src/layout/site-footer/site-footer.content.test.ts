import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { footerColumns, footerContent } from "./site-footer.content";

describe("footer content", () => {
  it("carries the one tagline and both trust badges", () => {
    expect(footerContent.tagline).toBe("Your AI sales rep on WhatsApp.");
    expect(footerContent.badges).toEqual(["meta", "whatsapp"]);
  });

  it("has only Contact and Legal columns", () => {
    expect(footerColumns.map((c) => c.heading)).toEqual(["Contact", "Legal"]);
  });

  it("links the demo, the support email and the two legal pages", () => {
    const hrefs = footerColumns.flatMap((c) => c.links.map((l) => l.href));
    expect(hrefs).toEqual([
      siteConfig.links.demo,
      `mailto:${siteConfig.contact.email}`,
      siteConfig.links.privacy,
      siteConfig.links.terms,
    ]);
  });

  it("drops the phone number, data-deletion link and made-in line", () => {
    const text = JSON.stringify([footerColumns, footerContent]);
    expect(text).not.toContain("tel:");
    expect(text).not.toContain(siteConfig.links.dataDeletion);
    expect(text).not.toMatch(/Made in India/);
  });

  it("states the copyright", () => {
    expect(footerContent.copyright).toBe(
      "© 2026 Onlyfold AI. All rights reserved.",
    );
  });
});

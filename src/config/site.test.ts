import { describe, expect, it } from "vitest";
import { organizationSchema } from "@/lib/seo/organization.schema";
import { softwareApplicationSchema } from "@/lib/seo/software-application.schema";
import { siteConfig } from "./site";
import { whatsAppChatUrl } from "./whatsapp-chat-url";

describe("whatsAppChatUrl", () => {
  it("keeps digits only and encodes the message", () => {
    expect(whatsAppChatUrl("+91 72096-09521", "I'd like a demo")).toBe(
      "https://wa.me/917209609521?text=I'd%20like%20a%20demo",
    );
  });
});

describe("siteConfig", () => {
  it("uses the official brand name", () => {
    expect(siteConfig.name).toBe("Onlyfold AI");
    expect(organizationSchema().name).toBe("Onlyfold AI");
    expect(softwareApplicationSchema().name).toBe("Onlyfold AI");
  });
  it("sends every demo CTA to the official WhatsApp number", () => {
    expect(siteConfig.contact.phone).toBe("+15558668845");
    for (const link of [siteConfig.links.demo, siteConfig.links.leakReport]) {
      expect(link.startsWith("https://wa.me/15558668845?text=")).toBe(true);
    }
    expect(siteConfig.links.demo).toBe(
      "https://wa.me/15558668845?text=I'd%20like%20a%20demo%20of%20Onlyfold%20AI",
    );
  });
  it("never spells the brand OnlyFold", () => {
    expect(JSON.stringify(siteConfig)).not.toContain("OnlyFold");
  });
});

describe("seo copy", () => {
  it("uses the one tagline in the title, description and OG alt", () => {
    expect(siteConfig.tagline).toBe("Your AI sales rep on WhatsApp.");
    expect(siteConfig.title).toContain(siteConfig.tagline.replace(/\.$/, ""));
    expect(siteConfig.description).toContain(siteConfig.tagline);
    expect(siteConfig.seo.ogImageAlt).toContain(
      siteConfig.tagline.replace(/\.$/, ""),
    );
  });
});

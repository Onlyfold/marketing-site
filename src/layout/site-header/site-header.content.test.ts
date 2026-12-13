import { describe, expect, it } from "vitest";
import { trustBadgeLabels } from "@/components/ui/trust-badges.content";
import { siteConfig } from "@/config/site";
import { menuAction, navAction, navItems } from "./site-header.content";

describe("site header content", () => {
  it("lists the four v2 links in order", () => {
    expect(navItems.map((item) => [item.label, item.href])).toEqual([
      ["How it works", "#story"],
      ["Industries", "#industries"],
      ["Meta ads", "#meta-loop"],
      ["FAQ", "#faq"],
    ]);
  });

  it("sends both demo buttons to the shared demo link", () => {
    expect(navAction).toEqual({
      label: "Book a demo",
      href: siteConfig.links.demo,
    });
    expect(menuAction.href).toBe(siteConfig.links.demo);
  });

  it("uses the v2 trust badge label and tagline", () => {
    expect(trustBadgeLabels.meta).toBe("Meta Partner");
    expect(siteConfig.tagline).toBe("Your AI sales rep on WhatsApp.");
  });
});

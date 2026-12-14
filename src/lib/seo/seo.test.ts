import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import { faqContent } from "@/sections/faq";
import { industriesContent } from "@/sections/industries";
import { buildLlmsTxt } from "./llms-txt";
import { ORGANIZATION_LOGO, organizationSchema } from "./organization.schema";

describe("organizationSchema", () => {
  const org = organizationSchema() as unknown as {
    logo: { url: string };
    contactPoint: { telephone: string; email: string };
    email: string;
  };

  it("points at a PNG logo that exists", () => {
    expect(org.logo.url).toMatch(/\.png$/);
    const file = new URL(
      `../../../public${ORGANIZATION_LOGO.path}`,
      import.meta.url,
    );
    expect(existsSync(fileURLToPath(file))).toBe(true);
  });

  it("carries the contact details the site shows", () => {
    expect(org.contactPoint.telephone).toBe(siteConfig.contact.phone);
    expect(org.contactPoint.email).toBe(siteConfig.contact.email);
    expect(org.email).toBe(siteConfig.contact.email);
  });
});

describe("buildLlmsTxt", () => {
  const text = buildLlmsTxt({
    industries: industriesContent.industries,
    faq: faqContent.items,
  });

  it("starts with the name and the one-line description", () => {
    expect(
      text.startsWith(`# ${siteConfig.name}\n\n> ${siteConfig.description}`),
    ).toBe(true);
  });

  it("lists every industry and every FAQ answer the page renders", () => {
    for (const industry of industriesContent.industries) {
      expect(text).toContain(`- ${industry.name}: ${industry.moment}`);
    }
    for (const item of faqContent.items) {
      expect(text).toContain(`### ${item.question}\n\n${item.answer}`);
    }
  });

  it("never spells the brand OnlyFold", () => {
    expect(text).not.toContain("OnlyFold");
  });
});

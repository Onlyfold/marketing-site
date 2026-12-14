import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  dataDeletionContent,
  parseLegalDate,
  privacyContent,
  termsContent,
} from "@/sections/legal";

/**
 * The home page has no `lastModified`: a build timestamp would claim it changed on every
 * deploy. Legal pages use the "Last Updated" date they print.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const { url, links } = siteConfig;
  const legal = [
    [links.privacy, privacyContent],
    [links.terms, termsContent],
    [links.dataDeletion, dataDeletionContent],
  ] as const;

  return [
    { url, priority: 1 },
    ...legal.map(([path, content]) => ({
      url: `${url}${path}`,
      lastModified: parseLegalDate(content.lastUpdated),
      priority: 0.3,
    })),
  ];
}

import { siteConfig } from "@/config/site";
import { schemaIds } from "./ids";
import type { JsonLdNode } from "./json-ld";

/** Square PNG logo (Google wants a raster logo of at least 112×112). */
export const ORGANIZATION_LOGO = {
  path: "/images/brand/onlyfold-icon-512.png",
  size: 512,
} as const;

export function organizationSchema(): JsonLdNode {
  const { name, url, tagline, description, contact, about } = siteConfig;
  const sameAs = siteConfig.socials
    .map((social) => social.href)
    .filter((href): href is Exclude<typeof href, "#"> => href !== "#");
  const areaServed = { "@type": "Country", name: about.areaServed.name };

  return {
    "@type": "Organization",
    "@id": schemaIds.organization,
    name,
    url,
    slogan: tagline,
    description,
    email: contact.email,
    logo: {
      "@type": "ImageObject",
      url: `${url}${ORGANIZATION_LOGO.path}`,
      width: ORGANIZATION_LOGO.size,
      height: ORGANIZATION_LOGO.size,
    },
    areaServed,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: contact.phone,
      email: contact.email,
      areaServed,
      availableLanguage: about.languages,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

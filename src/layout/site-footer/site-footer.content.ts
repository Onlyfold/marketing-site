import { siteConfig } from "@/config/site";
import type { LinkGroup } from "@/types/links";

/** Year is a constant so the footer stays static (no `new Date()` at render). */
const COPYRIGHT_YEAR = 2026;

/** "+917209609521" -> "+91 72096 09521". */
function displayPhone(phone: string): string {
  return phone.replace(/^(\+91)(\d{5})(\d{5})$/, "$1 $2 $3");
}

export const footerContent = {
  tagline:
    "AI sales and support on WhatsApp, for businesses that close deals in chat.",
  badge: "meta",
  contact: {
    phone: {
      label: displayPhone(siteConfig.contact.phone),
      href: `tel:${siteConfig.contact.phone}`,
    },
    email: {
      label: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
    },
  },
  copyright: `© ${COPYRIGHT_YEAR} Onlyfold AI. All rights reserved.`,
  madeIn: "Made in India for teams that sell on WhatsApp.",
  navLabel: "Footer",
} as const;

/**
 * Footer link columns. Anchors use the `/#…` form so they reach the home sections from the
 * legal pages too. "About" and "Customer stories" are placeholders until those pages exist.
 */
export const footerLinkGroups: readonly LinkGroup[] = [
  {
    id: "product",
    heading: "Product",
    links: [
      { label: "How it works", href: "/#story" },
      { label: "Meta Conversions API", href: "/#meta-loop" },
      { label: "Why speed wins", href: "/#why-speed" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    id: "company",
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Customer stories", href: "#" },
      { label: "Contact", href: `mailto:${siteConfig.contact.email}` },
    ],
  },
  {
    id: "legal",
    heading: "Legal",
    links: [
      { label: "Privacy policy", href: siteConfig.links.privacy },
      { label: "Terms of service", href: siteConfig.links.terms },
      { label: "Data deletion", href: siteConfig.links.dataDeletion },
    ],
  },
];

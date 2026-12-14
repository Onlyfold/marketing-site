import { siteConfig } from "@/config/site";
import type { LinkItem } from "@/types/links";

/** Year is a constant so the footer stays static (no `new Date()` at render). */
const COPYRIGHT_YEAR = 2026;

export interface FooterLink extends LinkItem {
  readonly icon?: "whatsapp" | "email";
}

export interface FooterColumn {
  readonly id: string;
  readonly heading: string;
  readonly links: readonly FooterLink[];
}

export const footerContent = {
  tagline: siteConfig.tagline,
  badges: ["meta", "whatsapp"],
  copyright: `© ${COPYRIGHT_YEAR} Onlyfold AI. All rights reserved.`,
  navLabel: "Footer",
} as const;

export const footerColumns: readonly FooterColumn[] = [
  {
    id: "contact",
    heading: "Contact",
    links: [
      { label: "Book a demo", href: siteConfig.links.demo, icon: "whatsapp" },
      {
        label: siteConfig.contact.email,
        href: `mailto:${siteConfig.contact.email}`,
        icon: "email",
      },
    ],
  },
  {
    id: "legal",
    heading: "Legal",
    links: [
      { label: "Privacy policy", href: siteConfig.links.privacy },
      { label: "Terms of service", href: siteConfig.links.terms },
    ],
  },
];

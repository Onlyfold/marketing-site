import { siteConfig } from "@/config/site";
import type { NavAction, NavItem } from "./site-header.types";

/** Primary navigation. Targets are the page's section anchors (see `siteConfig.links`). */
export const navItems: readonly NavItem[] = [
  { label: "How it works", href: siteConfig.links.story },
  { label: "Industries", href: siteConfig.links.industries },
  { label: "Meta ads", href: siteConfig.links.metaLoop },
  { label: "FAQ", href: siteConfig.links.faq },
];

export const navAction: NavAction = {
  label: "Book a demo",
  href: siteConfig.links.demo,
};

/** The full-width demo button at the foot of the open mobile menu. */
export const menuAction: NavAction = {
  label: "Book a free demo",
  href: siteConfig.links.demo,
};

export const menuNote = "Live in 12–24 hours · No code";

export const headerLabels = {
  primaryNav: "Primary",
  mobileNav: "Mobile",
  openMenu: "Open menu",
  closeMenu: "Close menu",
} as const;

import { siteConfig } from "@/config/site";
import type { NavAction, NavItem } from "./site-header.types";

/** Primary navigation. Targets are the page's section anchors (see `siteConfig.links`). */
export const navItems: readonly NavItem[] = [
  { label: "How it works", href: siteConfig.links.story },
  { label: "Meta Ads", href: siteConfig.links.metaLoop },
  { label: "FAQ", href: siteConfig.links.faq },
];

export const navAction: NavAction = {
  label: "Book a demo",
  href: siteConfig.links.demo,
};

export const headerLabels = {
  primaryNav: "Primary",
  mobileNav: "Mobile",
  openMenu: "Open menu",
  closeMenu: "Close menu",
} as const;

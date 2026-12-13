import type { Route } from "next";

/** Any href the site links to: internal routes, same-page anchors or absolute URLs. */
export type Href = Route;

/** Ids of the on-page sections. */
export type SectionId =
  | "hero"
  | "story"
  | "industries"
  | "meta-loop"
  | "roi"
  | "faq"
  | "closing-cta"
  | LegacySectionId;

/** Ids still used by sections that have not been rebuilt yet. Removed in Task 12. */
type LegacySectionId = "features" | "integrations" | "pricing" | "trial";

/** Colour theme of a surface: dark (night) or light (day). */
export type ThemeName = "night" | "day";

export interface LinkItem {
  readonly label: string;
  readonly href: Href;
}

export interface LinkGroup {
  readonly id: string;
  readonly heading: string;
  readonly links: readonly LinkItem[];
}

export type SocialId = "linkedin" | "x" | "youtube" | "facebook";

export interface SocialLink extends LinkItem {
  readonly id: SocialId;
}

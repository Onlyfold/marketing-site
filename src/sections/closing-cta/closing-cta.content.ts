import { siteConfig } from "@/config/site";
import type { CtaContent } from "@/types/content";

export const closingCtaContent = {
  title: "Every lead you don't close, a competitor will.",
  body: "See Onlyfold AI on your own leads in a 15-minute demo.",
  cta: {
    label: "Book your demo",
    href: siteConfig.links.demo,
  } satisfies CtaContent,
  trust: ["meta", "whatsapp", "setup"],
} as const;

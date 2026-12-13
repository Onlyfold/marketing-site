import { siteConfig } from "@/config/site";
import type { CtaContent } from "@/types/content";

export const closingCtaContent = {
  title: {
    lead: "Every lead you don’t close,",
    accent: "a competitor will.",
  },
  body: "First to reply. First to follow up. First to close.",
  cta: {
    label: "Book a free demo",
    href: siteConfig.links.demo,
  } satisfies CtaContent,
  micro: "Opens WhatsApp · Live in 12–24 hours · No code",
} as const;

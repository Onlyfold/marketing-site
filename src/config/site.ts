import type { Href, SocialLink } from "@/types/links";
import { env } from "./env";
import { whatsAppChatUrl } from "./whatsapp-chat-url";

const contact = {
  phone: "+917209609521",
  email: "support@onlyfold.com",
} as const;

/**
 * Cross-cutting site configuration: identity, canonical URL, shared links and
 * SEO defaults. Section copy lives next to each section in `*.content.ts`.
 */
export const siteConfig = {
  name: "Onlyfold AI",
  url: env.siteUrl,
  title: "Onlyfold AI | Don't lose leads you've already paid for",
  description:
    "AI that replies, qualifies and follows up on WhatsApp, so your team only talks to buyers.",
  locale: "en_US",
  /** Locale used for every number shown on the page (deterministic across server and client). */
  numberLocale: "en-US",

  contact,

  /**
   * Shared destinations used by CTAs across sections.
   * `demo` is the WhatsApp click-to-chat link every "Book a demo" CTA uses.
   */
  links: {
    home: "/",
    demo: whatsAppChatUrl(contact.phone, "I'd like a demo of Onlyfold AI"),
    story: "#story",
    metaLoop: "#meta-loop",
    roi: "#roi",
    faq: "#faq",
    privacy: "/privacy",
    terms: "/terms",
    dataDeletion: "/data-deletion",
  } satisfies Record<string, Href>,

  video: {
    /** Placeholder id from the reference site — replace with the real product video. */
    youtubeId: "dQw4w9WgXcQ",
    title: "Onlyfold product demo",
    /** ISO 8601 date. When set, a VideoObject schema is emitted for rich results. */
    uploadDate: undefined as string | undefined,
  },

  socials: [
    { id: "linkedin", label: "LinkedIn", href: "#" },
    { id: "x", label: "X (Twitter)", href: "#" },
    { id: "youtube", label: "YouTube", href: "#" },
    { id: "facebook", label: "Facebook", href: "#" },
  ] satisfies readonly SocialLink[],

  seo: {
    keywords: [
      "WhatsApp Business API",
      "WhatsApp CRM",
      "AI sales assistant",
      "lead qualification",
      "lead follow-up automation",
      "WhatsApp automation",
      "sales pipeline automation",
    ],
    /** e.g. "@onlyfold" — omitted from twitter cards when undefined. */
    twitterHandle: undefined as string | undefined,
    ogImageAlt: "Onlyfold AI — Don't lose leads you've already paid for.",
  },

  smoothScroll: {
    lerp: 0.1,
    duration: 1.5,
    syncTouch: false,
  },
} as const;

export type SiteConfig = typeof siteConfig;

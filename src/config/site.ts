import type { Href, SocialLink } from "@/types/links";
import { env } from "./env";
import { whatsAppChatUrl } from "./whatsapp-chat-url";

const contact = {
  /** Onlyfold AI's official WhatsApp number: every demo CTA opens a chat with it. */
  phone: "+15558668845",
  email: "support@onlyfold.com",
} as const;

/**
 * Cross-cutting site configuration: identity, canonical URL, shared links and
 * SEO defaults. Section copy lives next to each section in `*.content.ts`.
 */
export const siteConfig = {
  name: "Onlyfold AI",
  url: env.siteUrl,
  title: "Onlyfold AI | Your AI sales rep on WhatsApp",
  /** The one-line pitch used wherever a tagline is shown. */
  tagline: "Your AI sales rep on WhatsApp.",
  description:
    "Your AI sales rep on WhatsApp. It replies in seconds, qualifies in minutes and follows up until they buy, so your team only talks to buyers.",
  locale: "en_US",

  contact,

  /**
   * Shared destinations used by CTAs across sections.
   * `demo` is the WhatsApp click-to-chat link every "Book a demo" CTA (and "Get my leak
   * report") uses.
   */
  links: {
    home: "/",
    demo: whatsAppChatUrl(contact.phone, "I'd like a demo of Onlyfold AI"),
    story: "#story",
    industries: "#industries",
    metaLoop: "#meta-loop",
    whySpeed: "#why-speed",
    faq: "#faq",
    privacy: "/privacy",
    terms: "/terms",
    dataDeletion: "/data-deletion",
  } satisfies Record<string, Href>,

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
    ogImageAlt: "Onlyfold AI — Your AI sales rep on WhatsApp.",
  },

  smoothScroll: {
    lerp: 0.1,
    duration: 1.5,
    syncTouch: false,
  },
} as const;

export type SiteConfig = typeof siteConfig;

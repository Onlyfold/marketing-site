import { siteConfig } from "@/config/site";
import type { ChipVariant } from "@/components/ui/Chip";
import type { CtaContent, ImageAsset } from "@/types/content";

interface CardStatus {
  readonly variant: ChipVariant;
  readonly label: string;
}

export const heroContent = {
  badges: ["meta", "whatsapp"],
  headline: {
    highlighted: "Don't lose leads",
    rest: " you've already paid for.",
  },
  description:
    "AI that replies, qualifies and follows up on WhatsApp, so your team only talks to buyers.",
  primaryCta: {
    label: "Book a free demo",
    href: siteConfig.links.demo,
  } satisfies CtaContent,
  secondaryCta: {
    label: "See what you're losing",
    href: siteConfig.links.roi,
  } satisfies CtaContent,
  cards: [
    { id: "inbox", tag: "CAPTURE", title: "Every lead in one place." },
    { id: "qualified", tag: "QUALIFY", title: "Qualified on WhatsApp." },
    { id: "followup", tag: "FOLLOW UP", title: "Never miss a follow-up." },
  ],
} as const;

export const leadInboxContent = {
  leads: [
    {
      source: {
        src: "/images/lead-sources/instagram.png",
        alt: "",
        width: 18,
        height: 18,
      } satisfies ImageAsset,
      name: "Rohan M.",
      detail: "Instagram ad · 9:02 PM",
      status: { variant: "accent", label: "New" } satisfies CardStatus,
    },
    {
      source: {
        src: "/images/lead-sources/google.svg",
        alt: "",
        width: 18,
        height: 18,
      } satisfies ImageAsset,
      name: "Priya S.",
      detail: "Google Ads · 8:47 PM",
      status: { variant: "neutral", label: "Replied" } satisfies CardStatus,
    },
    {
      source: {
        src: "/images/lead-sources/justdial.png",
        alt: "",
        width: 18,
        height: 18,
      } satisfies ImageAsset,
      name: "Arjun K.",
      detail: "JustDial · 8:31 PM",
      status: { variant: "neutral", label: "Replied" } satisfies CardStatus,
    },
  ],
} as const;

export const qualifiedChatContent = {
  incoming: { text: "Goa trip for 4, kitne ka padega?", time: "9:03 PM" },
  outgoing: {
    text: "4 nights from ₹48,000. Which dates suit you?",
    time: "9:03 PM",
    ticks: "✓✓",
  },
  chips: [
    { variant: "hot", label: "Hot lead" },
    { variant: "done", label: "Budget fits" },
  ],
} as const;

export const followUpContent = {
  steps: [
    {
      title: "WhatsApp reminder sent",
      detail: "Wed · 10:00 AM",
      status: { variant: "done", label: "Read" } satisfies CardStatus,
    },
    {
      title: "Call Rohan",
      detail: "Thu · 6:30 PM · Neha",
      status: { variant: "accent", label: "Due" } satisfies CardStatus,
    },
  ],
} as const;

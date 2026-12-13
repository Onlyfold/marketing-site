import { siteConfig } from "@/config/site";
import type { CtaContent, ImageAsset } from "@/types/content";

export const heroContent = {
  badges: ["meta", "whatsapp"],
  headline: {
    highlighted: "Don't lose leads",
    rest: " you've already paid for.",
  },
  description:
    "Onlyfold AI replies in seconds, qualifies in minutes, and follows up until they buy.",
  primaryCta: {
    label: "Book a free demo",
    href: siteConfig.links.demo,
  } satisfies CtaContent,
  secondaryCta: {
    label: "Watch one lead close",
    arrow: "→",
    href: siteConfig.links.story,
  } satisfies CtaContent,
  micro: "Live in 12–24 hours · No code",
} as const;

/** The lead-journey stage under the hero: one lead, three stations, one clock. */
export const journeyContent = {
  label:
    "One lead travels from an Instagram ad, to a qualifying WhatsApp chat, to a booking",
  live: "Live: one lead, start to booked",
  traveller: { initials: "RM", name: "Rohan" },
  /** Advance interval in ms. */
  intervalMs: 3200,
  /** Clock label per station; reduced motion shows the last one. */
  clocks: ["3 sec to first reply", "2 min to qualified", "30 min to booked"],
  stations: [
    {
      id: "capture",
      tag: "Capture",
      time: "Tue 9:02 PM",
      title: "Rohan taps your ad.",
    },
    {
      id: "qualify",
      tag: "Qualify",
      time: "Tue 9:04 PM",
      title: "Qualified in two minutes.",
    },
    {
      id: "close",
      tag: "Close",
      time: "Tue 9:32 PM",
      title: "Booked in 30 minutes.",
    },
  ],
  capture: {
    source: {
      src: "/images/lead-sources/instagram.png",
      alt: "",
      width: 28,
      height: 28,
    } satisfies ImageAsset,
    name: "Rohan Mehta",
    detail: "Instagram ad · Goa Winter",
    status: "New",
    reply: "WhatsApp reply sent in 3 seconds",
  },
  qualify: {
    incoming: "4 log, January end. Budget 50k",
    outgoing: "4 nights, North Goa from ₹48,000. Block 24–28 Jan?",
    chips: [
      { variant: "amber", label: "Hot lead" },
      { variant: "done", label: "Budget fits" },
    ],
  },
  close: { amount: "₹48,000", detail: "Paid · Goa, 4 nights" },
} as const;

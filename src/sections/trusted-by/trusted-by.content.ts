import type { ImageAsset } from "@/types/content";

/** Client logos shown in the marquee. Each renders in a fixed 120×48 tile. */
const logos: readonly ImageAsset[] = [
  {
    src: "/images/clients/clat-prep.png",
    alt: "Clat Prep",
    width: 120,
    height: 60,
  },
  { src: "/images/clients/aim.png", alt: "AIM", width: 100, height: 60 },
  {
    src: "/images/clients/raw-defence.png",
    alt: "RAW Defence",
    width: 120,
    height: 60,
  },
  {
    src: "/images/clients/epic-tickets.png",
    alt: "Epic Tickets",
    width: 140,
    height: 60,
  },
  {
    src: "/images/clients/andromeda.png",
    alt: "Andromeda",
    width: 150,
    height: 60,
  },
];

export const trustedByContent = {
  label: "Trusted by teams who sell on WhatsApp",
  logos,
} as const;

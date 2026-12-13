import type { ImageAsset } from "@/types/content";

export interface BenefitContent {
  readonly title: string;
  readonly body: string;
}

export const metaLoopContent = {
  eyebrow: "Meta Conversions API",
  title: "Tell Meta who actually bought.",
  body: "Meta optimises for whatever you report. Report form fills and it finds more form fillers. Onlyfold AI reports who qualified, booked and paid, so Meta finds more buyers.",
  badge: "meta",
  diagram: {
    label:
      "Leads flow from Meta to Onlyfold AI; qualified, booked and paid events flow back to Meta Conversions API.",
    outbound: "Leads",
    inbound: "Qualified · Booked · Paid",
    arrows: { outbound: "→", inbound: "←" },
    nodes: ["Meta", "Onlyfold AI"],
    mark: {
      src: "/images/brand/onlyfold-mark-sage.svg",
      alt: "",
      width: 202,
      height: 202,
    } satisfies ImageAsset,
  },
  benefits: [
    {
      title: "Live the same day",
      body: "Connect your Pixel and Ad Account during onboarding. No code.",
    },
    {
      title: "Real buying signals",
      body: "Qualified, booked and closed events reach Meta in real time.",
    },
    {
      title: "Lower cost per qualified lead",
      body: "Ad spend shifts to people who look like your buyers.",
    },
  ] satisfies readonly BenefitContent[],
} as const;

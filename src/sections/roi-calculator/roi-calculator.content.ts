import { siteConfig } from "@/config/site";
import type { CtaContent } from "@/types/content";
import type { SliderDefinition, StatContent } from "./roi-calculator.types";

export const roiCalculatorContent = {
  heading: {
    eyebrow: "What it adds up to",
    title: "See what you're leaving on the table.",
    description:
      "Move the sliders. The numbers are what Onlyfold AI recovers from leads you already pay for.",
  },
  stats: {
    leads: {
      label: "Leads recovered",
      unit: "/ month",
      caption:
        "Leads that would have gone cold, brought back by instant replies and follow-ups.",
    },
    revenue: {
      label: "Revenue recovered",
      unit: "/ year",
      caption: "Money already spent on ads, earned back instead of lost.",
    },
    reply: {
      label: "Reply time",
      value: "3s",
      unit: "24/7",
      caption: "Every lead answered in seconds, nights and Sundays included.",
    },
  } satisfies Record<string, StatContent>,
  slidersTitle: "Now try your own numbers",
  sliders: [
    {
      id: "leadsPerMonth",
      label: "Leads per month",
      unit: "count",
      min: 10,
      max: 1000,
      step: 1,
      defaultValue: 50,
    },
    {
      id: "averageDealValue",
      label: "Average deal value (₹)",
      unit: "currency",
      min: 500,
      max: 100000,
      step: 500,
      defaultValue: 8000,
    },
    {
      id: "recoveryRate",
      label: "Leads recovered (%)",
      unit: "percent",
      min: 1,
      max: 20,
      step: 1,
      defaultValue: 6,
    },
  ] satisfies readonly SliderDefinition[],
  note: "Estimate for illustration.",
  cta: {
    label: "Book a demo to plug the leak",
    href: siteConfig.links.demo,
  } satisfies CtaContent,
} as const;

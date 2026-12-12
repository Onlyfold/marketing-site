import type { SectionHeadingContent } from "@/types/content";

export interface IntegrationBenefitContent {
  readonly title: string;
  readonly description: string;
}

export interface MetaCapiLoopContent {
  readonly ariaLabel: string;
  readonly topBadge: string;
  readonly leftNodeLabel: string;
  readonly rightNodeLabel: string;
  readonly outboundPill: string;
  readonly inboundPill: string;
  readonly headline: {
    readonly prefix: string;
    readonly heartSymbol: string;
    readonly heartAlt: string;
    readonly suffix: string;
  };
  readonly trustSignals: readonly [string, string];
}

export const integrationsContent = {
  heading: {
    badge: "INTEGRATION",
    title: "Enhance your Meta Ads lead quality automatically.",
    description:
      "Stop letting Meta optimize for low-intent clicks and junk forms. Onlyfold sends verified WhatsApp qualification and conversion signals straight back to Meta Conversions API—teaching your ad campaigns to attract higher-intent buyers.",
  } satisfies SectionHeadingContent,
  benefitIcon: "✅",
  benefits: [
    {
      title: "Same-day CAPI activation:",
      description:
        "Connect your Meta Pixel and Ad Account during onboarding with zero code or engineering setup.",
    },
    {
      title: "Closed-loop conversion signals:",
      description:
        "Feed qualified leads, booked appointments, and closed deals back to Meta CAPI in real time.",
    },
    {
      title: "Smarter ad optimization:",
      description:
        "Shift Meta's delivery algorithm away from window-shoppers toward lookalike audiences ready to buy.",
    },
    {
      title: "Lower cost per qualified lead:",
      description:
        "Cut wasted ad spend on unreachable inquiries while steadily boosting campaign ROAS.",
    },
  ] satisfies readonly IntegrationBenefitContent[],
  capiLoop: {
    ariaLabel:
      "Closed-loop diagram showing leads flowing from Meta to Onlyfold AI and verified conversion data syncing back to Meta Conversions API.",
    topBadge: "Same day CAPI activation",
    leftNodeLabel: "Meta",
    rightNodeLabel: "Onlyfold AI",
    outboundPill: "Leads",
    inboundPill: "Conversion Data",
    headline: {
      prefix: "Onlyfold AI",
      heartSymbol: "❤️",
      heartAlt: "loves",
      suffix: "Meta Conversions API",
    },
    trustSignals: ["No Code", "No Gimmicks"],
  } satisfies MetaCapiLoopContent,
} as const;

import type { Benefit, CompareMode, MetaEvent } from "./meta-loop.types";

const formFill: MetaEvent = { label: "Lead", detail: "Form", tone: "plain" };

export const metaLoopContent = {
  badge: "meta",
  eyebrow: "Meta ads + Conversions API",
  title: "Stop paying Meta to find form-fillers.",
  description:
    "Onlyfold AI tells Meta who actually bought. Your ads find more buyers.",
  benefits: [
    {
      title: "Better leads from the same budget",
      body: "Spend shifts to people like your buyers.",
      icon: "M4 17l5-5 4 4 7-8",
    },
    {
      title: "Sales closed on WhatsApp finally count",
      body: "Bookings and payments reach Meta in real time.",
      icon: "M5 12l5 5L20 7",
    },
    {
      title: "Connected on day one, no code",
      body: "We connect your Pixel during onboarding.",
      icon: "M12 6v6l4 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
    },
  ],
  compare: {
    /** Accessible name of the two-button toggle. */
    label: "Compare",
    hearsTitle: "What Meta hears",
    findsTitle: "Who Meta finds next",
    /** People in the "Who Meta finds next" grid. */
    people: 12,
    before: {
      label: "Reporting form fills",
      events: [formFill, formFill, formFill, formFill],
      buyers: [3, 9],
      verdict: "Mostly form-fillers.",
    },
    after: {
      label: "With Onlyfold AI",
      events: [
        formFill,
        { label: "Qualified", detail: "Budget fits", tone: "signal" },
        { label: "Booked", detail: "Site visit", tone: "signal" },
        { label: "Purchase", detail: "₹48,000", tone: "signal" },
      ],
      buyers: [0, 1, 2, 4, 5, 6, 8, 9, 10],
      verdict: "Mostly buyers. Same budget.",
    },
  },
} as const satisfies {
  readonly badge: "meta";
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly benefits: readonly Benefit[];
  readonly compare: {
    readonly label: string;
    readonly hearsTitle: string;
    readonly findsTitle: string;
    readonly people: number;
    readonly before: CompareMode;
    readonly after: CompareMode;
  };
};

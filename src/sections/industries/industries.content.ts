export const industriesContent = {
  title: "Built for teams that close on WhatsApp",
  industries: [
    "Tour & Travel",
    "Real Estate",
    "Coaching & EdTech",
    "Fintech",
    "Healthcare",
    "B2B Services",
    "Consulting",
    "Events & Ticketing",
  ],
} as const satisfies {
  readonly title: string;
  readonly industries: readonly string[];
};

export type WordmarkDecoration = "arc" | "triangle";

export interface ClientWordmark {
  readonly name: string;
  readonly text: string;
  /** Tailwind classes for the wordmark's own type style. */
  readonly className: string;
  readonly decoration?: WordmarkDecoration;
}

/** Client wordmarks, set as styled text. Each sits in a 208x56 cell. */
const clients: readonly ClientWordmark[] = [
  {
    name: "Clat Prep",
    text: "CLAT PREP.",
    className: "font-serif text-[22px] font-bold tracking-[0.5px]",
  },
  {
    name: "AiM",
    text: "AiM",
    className: "text-[30px] font-extrabold tracking-[-0.5px]",
    decoration: "arc",
  },
  {
    name: "RAW Defence",
    text: "RAW DEFENCE",
    className: "text-[20px] font-extrabold tracking-[2.5px] italic",
  },
  {
    name: "Epic Tickets",
    text: "EPIC TICKETS",
    className: "text-[21px] font-extrabold tracking-[-0.3px]",
  },
  {
    name: "Andromeda",
    text: "ANDROMEDA",
    className: "text-base font-medium tracking-[4px]",
    decoration: "triangle",
  },
];

export const trustedByContent = {
  regionLabel: "Customers",
  label: "Trusted by brands who sell on WhatsApp",
  clients,
} as const;

export const trustBadgeLabels = {
  meta: "Meta Partner",
  whatsapp: "Official WhatsApp Business API",
  setup: "Done-for-you setup",
} as const;

export type TrustBadgeKind = keyof typeof trustBadgeLabels;

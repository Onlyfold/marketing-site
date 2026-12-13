export const trustBadgeLabels = {
  meta: "Meta Tech Provider",
  whatsapp: "Official WhatsApp Business API",
  setup: "Done-for-you setup",
} as const;

export type TrustBadgeKind = keyof typeof trustBadgeLabels;

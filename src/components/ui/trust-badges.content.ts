export const trustBadgeLabels = {
  meta: "Meta Partner",
  whatsapp: "Official WhatsApp Business API",
} as const;

export type TrustBadgeKind = keyof typeof trustBadgeLabels;

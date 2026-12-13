import type { Href } from "@/types/links";

/**
 * WhatsApp click-to-chat link: digits-only phone plus a pre-filled message.
 * The return is cast to `Href` because typed routes cannot see that a computed
 * absolute URL is valid.
 */
export function whatsAppChatUrl(phone: string, message: string): Href {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}` as Href;
}

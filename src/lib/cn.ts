import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** Merges class names and resolves conflicting Tailwind utilities (last one wins). */
const twMerge = extendTailwindMerge({
  extend: {
    // Custom tokens from theme.css, registered in the theme scales their groups read.
    theme: {
      tracking: [
        "display",
        "h2",
        "label",
        "eyebrow",
        "eyebrow-wide",
        "caps",
        "caps-wide",
        "beat",
        "lock-clock",
        "stat",
        "amount",
      ],
      radius: [
        "pill",
        "card",
        "card-md",
        "card-lg",
        "icon",
        "bubble",
        "message",
        "tile",
        "alert",
        "screen",
        "phone",
      ],
      shadow: [
        "stage",
        "traveller",
        "header-pill",
        "header-pill-day",
        "story-card",
        "story-card-day",
        "story-phone",
        "story-alert",
        "industry-card",
        "chat-panel",
      ],
    },
    classGroups: {
      // Custom `--text-*` sizes from theme.css; without them twMerge reads `text-h2` as a colour.
      "font-size": [
        {
          text: [
            "hero",
            "display-sm",
            "h2",
            "h2-sm",
            "body-lg",
            "body",
            "label",
            "beat",
            "beat-sm",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

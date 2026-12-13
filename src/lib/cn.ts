import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** Merges class names and resolves conflicting Tailwind utilities (last one wins). */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      // Custom `--text-*` sizes from theme.css; without them twMerge reads `text-h2` as a colour.
      "font-size": [
        {
          text: [
            "display",
            "display-sm",
            "h2",
            "h2-sm",
            "h3",
            "body-lg",
            "body",
            "label",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

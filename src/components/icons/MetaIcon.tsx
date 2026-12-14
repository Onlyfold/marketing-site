import type { ComponentProps } from "react";

/**
 * Meta infinity mark as one closed stroke that stays inside its 40×24 box (drawn 20×12 or 18×11),
 * so no edge of the loop is clipped.
 * Strokes with `currentColor`; use `text-meta-blue` for Meta's own colour.
 */
export function MetaIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 40 24" aria-hidden="true" {...props}>
      <path
        d="M20 12C16.5 6.5 13.5 3.5 10 3.5 6 3.5 3.5 7.5 3.5 12s2.5 8.5 6.5 8.5c3.5 0 6.5-3 10-8.5S26.5 3.5 30 3.5c4 0 6.5 4 6.5 8.5s-2.5 8.5-6.5 8.5c-3.5 0-6.5-3-10-8.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

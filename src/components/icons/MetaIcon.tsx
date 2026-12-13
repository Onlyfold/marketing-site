import type { ComponentProps } from "react";

/**
 * Meta infinity mark, the boards' single-stroke version (a 40×24 box, drawn 20×12 or 18×11).
 * Strokes with `currentColor`; use `text-meta-blue` for Meta's own colour.
 */
export function MetaIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 40 24" aria-hidden="true" {...props}>
      <path
        d="M4 19c0-9 4-15 8-15 5 0 8 8 11 12s5 7 8 7c3 0 5-3 5-8 0-6-3-11-7-11-4 0-6 4-9 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

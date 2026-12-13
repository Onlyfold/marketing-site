import type { ComponentProps } from "react";

/** Meta infinity mark. Fills with `currentColor`; use `text-meta-blue` for Meta's own colour. */
export function MetaIcon(props: ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fill="currentColor"
        d="M6.9 5C4 5 2 8.6 2 12.2 2 15 3.3 17 5.6 17c1.8 0 3-1.2 4.7-4l1.2-2 .4.7c1.9 3.3 3.3 5.3 6 5.3 2.6 0 4.1-2.2 4.1-5.4C22 8 20 5 17 5c-2 0-3.5 1.5-4.9 3.6C10.6 6.4 9 5 6.9 5zm-.1 2.3c1.2 0 2.1.9 3.8 3.4l-1 1.6c-1.5 2.4-2.2 2.9-3.2 2.9-1.1 0-1.9-1-1.9-3 0-2.6 1-4.9 2.3-4.9zm10.2 0c1.6 0 2.6 2 2.6 4.6 0 2.1-.8 3-1.8 3-1.2 0-2-1-3.7-3.8l-.8-1.4c1.3-1.9 2.3-2.4 3.7-2.4z"
      />
    </svg>
  );
}

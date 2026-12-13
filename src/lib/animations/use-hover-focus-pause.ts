import { useState, type FocusEvent, type PointerEvent } from "react";

export interface PauseHandlers {
  readonly onFocus: () => void;
  readonly onBlur: (event: FocusEvent<HTMLElement>) => void;
  readonly onPointerEnter: (event: PointerEvent<HTMLElement>) => void;
  readonly onPointerLeave: (event: PointerEvent<HTMLElement>) => void;
}

/**
 * Pauses an auto-advancing control while focus is inside it or a mouse hovers it. Spread
 * `handlers` on the control's wrapper; touch pointers never pause (they have no "leave").
 */
export function useHoverFocusPause(): {
  readonly paused: boolean;
  readonly handlers: PauseHandlers;
} {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);

  return {
    paused: focused || hovered,
    handlers: {
      onFocus: () => setFocused(true),
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      },
      onPointerEnter: (event) => {
        if (event.pointerType === "mouse") setHovered(true);
      },
      onPointerLeave: (event) => {
        if (event.pointerType === "mouse") setHovered(false);
      },
    },
  };
}

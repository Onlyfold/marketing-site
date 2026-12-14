import { useState, type FocusEvent, type PointerEvent } from "react";

export interface PauseHandlers {
  readonly onFocus: () => void;
  readonly onBlur: (event: FocusEvent<HTMLElement>) => void;
  readonly onPointerMove: (event: PointerEvent<HTMLElement>) => void;
  readonly onPointerLeave: (event: PointerEvent<HTMLElement>) => void;
}

/** A mouse that actually moved, not one the page scrolled underneath. */
export const isRealMouseMove = (
  pointerType: string,
  movementX: number,
  movementY: number,
): boolean => pointerType === "mouse" && (movementX !== 0 || movementY !== 0);

/**
 * Pauses an auto-advancing control while focus is inside it or a mouse hovers it. Spread
 * `handlers` on the control's wrapper. Hover starts only when the mouse moves over the control:
 * a resting pointer that the page scrolls underneath (browsers report it as entering) never
 * pauses it, nor does touch (it has no "leave").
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
      onPointerMove: (event) => {
        if (
          !hovered &&
          isRealMouseMove(event.pointerType, event.movementX, event.movementY)
        ) {
          setHovered(true);
        }
      },
      onPointerLeave: (event) => {
        if (event.pointerType === "mouse") setHovered(false);
      },
    },
  };
}

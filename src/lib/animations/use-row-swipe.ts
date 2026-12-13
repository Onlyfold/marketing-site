import { useRef, type TouchEvent, type WheelEvent } from "react";

/** A gesture moved more sideways than up or down: the visitor is browsing the row. */
export const isSideways = (dx: number, dy: number): boolean =>
  Math.abs(dx) > Math.abs(dy);

/**
 * Remembers whether the visitor has swiped or wheeled the card row sideways. A vertical page
 * scroll that merely starts on the row does not count. Spread `handlers` on the row.
 */
export function useRowSwipe() {
  const swiped = useRef(false);
  const start = useRef<{ x: number; y: number } | null>(null);

  const handlers = {
    onTouchStart: (event: TouchEvent<HTMLElement>) => {
      const touch = event.touches[0];
      start.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchMove: (event: TouchEvent<HTMLElement>) => {
      const touch = event.touches[0];
      const from = start.current;
      if (!touch || !from) return;
      if (isSideways(touch.clientX - from.x, touch.clientY - from.y)) {
        swiped.current = true;
      }
    },
    onWheel: (event: WheelEvent<HTMLElement>) => {
      if (isSideways(event.deltaX, event.deltaY)) swiped.current = true;
    },
  };

  return { swiped, handlers };
}

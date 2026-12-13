import { useRef, type RefObject } from "react";
import { gsap, useGSAP, ScrollTrigger } from "./gsap";
import { MOTION_OK } from "./reveal-presets";

interface CountUpOptions {
  /** Formats the tweened value for display, e.g. formatInrCompact. Must be referentially stable. */
  readonly format: (value: number) => string;
  readonly duration?: number;
}

/**
 * Owns the text of the referenced element. With motion allowed, it counts up from 0 the first
 * time the element scrolls into view, then re-tweens from the current value whenever `target`
 * changes. With reduced motion it writes `format(target)` straight away. The element must render
 * a fixed initial string (the server value) so React never rewrites the text mid-tween.
 */
export function useCountUp<T extends HTMLElement>(
  target: number,
  { format, duration = 0.8 }: CountUpOptions,
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const counter = useRef({ value: 0 });
  const entered = useRef(false);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;

      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        const tween = () =>
          gsap.to(counter.current, {
            value: target,
            duration,
            ease: "power2.out",
            overwrite: "auto",
            onUpdate: () => {
              element.textContent = format(counter.current.value);
            },
            onComplete: () => {
              element.textContent = format(target);
            },
          });

        if (entered.current) {
          tween();
          return;
        }

        counter.current.value = 0;
        element.textContent = format(0);
        ScrollTrigger.create({
          trigger: element,
          start: "top 90%",
          once: true,
          onEnter: () => {
            entered.current = true;
            tween();
          },
        });
      });

      media.add(`not all and ${MOTION_OK}`, () => {
        element.textContent = format(target);
      });

      return () => media.revert();
    },
    { dependencies: [target, format, duration] },
  );

  return ref;
}

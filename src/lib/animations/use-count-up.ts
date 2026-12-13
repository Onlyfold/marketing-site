import { useEffect, useRef, type RefObject } from "react";
import { gsap, useGSAP, ScrollTrigger } from "./gsap";
import { MOTION_OK } from "./reveal-presets";

interface CountUpOptions {
  /** Formats the tweened value for display, e.g. formatInrCompact. The latest function is always used. */
  readonly format: (value: number) => string;
  readonly duration?: number;
}

/**
 * Owns the text of the referenced element. With motion allowed, it counts up from 0 the first
 * time the element scrolls into view, then re-tweens from the current value whenever `target`
 * changes. With reduced motion it writes `format(target)` straight away. The element must render
 * a fixed initial string (the server value) so React never rewrites the text mid-tween.
 *
 * One matchMedia and at most one pending ScrollTrigger exist per instance, created on mount;
 * the latest target, format and duration are read from refs, so slider steps never add more.
 */
export function useCountUp<T extends HTMLElement>(
  target: number,
  { format, duration = 0.8 }: CountUpOptions,
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const counter = useRef({ value: 0 });
  const entered = useRef(false);
  const latest = useRef({ target, format, duration });

  // Keep the refs current; the effects below read them instead of closing over props.
  useEffect(() => {
    latest.current = { target, format, duration };
  });

  const tweenToTarget = () => {
    const element = ref.current;
    if (!element) return;
    const { target: to, format: fmt, duration: seconds } = latest.current;
    gsap.to(counter.current, {
      value: to,
      duration: seconds,
      ease: "power2.out",
      overwrite: "auto",
      onUpdate: () => {
        element.textContent = fmt(counter.current.value);
      },
      onComplete: () => {
        element.textContent = fmt(to);
      },
    });
  };

  // Mount only: the single matchMedia and the single first-entry trigger.
  useGSAP(
    () => {
      const element = ref.current;
      if (!element) return;
      const media = gsap.matchMedia();

      media.add(MOTION_OK, () => {
        if (entered.current) return;
        counter.current.value = 0;
        element.textContent = latest.current.format(0);
        ScrollTrigger.create({
          trigger: element,
          start: "top 90%",
          once: true,
          onEnter: () => {
            entered.current = true;
            tweenToTarget();
          },
        });
      });

      media.add(`not all and ${MOTION_OK}`, () => {
        element.textContent = latest.current.format(latest.current.target);
      });

      return () => {
        media.revert();
        gsap.killTweensOf(counter.current);
      };
    },
    { dependencies: [] },
  );

  // Target changes: tween (after first entry) or write the final text under reduced motion.
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!window.matchMedia(MOTION_OK).matches) {
      element.textContent = format(target);
    } else if (entered.current) {
      tweenToTarget();
    }
    // tweenToTarget reads only refs; re-run solely when the target moves.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return ref;
}

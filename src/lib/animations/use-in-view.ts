import { useEffect, useState, type RefObject } from "react";

/**
 * Whether any part of `ref`'s element is on screen. `false` until the observer first reports,
 * so loops that depend on it never start on the server or before hydration.
 */
export function useInView(ref: RefObject<Element | null>): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setInView(entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return inView;
}

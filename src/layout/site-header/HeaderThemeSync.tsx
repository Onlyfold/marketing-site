"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { HEADER_LINE_PX, setHeaderTheme } from "./header-theme";

/**
 * Keeps the header legible: whichever `[data-header-theme]` element sits under the
 * header line (`HEADER_LINE_PX` from the top) decides night or day. With none (a page with no themed
 * element), the header stays night. The value is read when a trigger toggles, so a section may
 * rewrite it as it scrolls (the story does as it scrubs from night to day).
 */
export function HeaderThemeSync() {
  const pathname = usePathname();

  useGSAP(
    () => {
      setHeaderTheme("night");

      for (const element of gsap.utils.toArray<HTMLElement>(
        "[data-header-theme]",
      )) {
        ScrollTrigger.create({
          trigger: element,
          start: `top ${HEADER_LINE_PX}px`,
          end: `bottom ${HEADER_LINE_PX}px`,
          onToggle: (self) => {
            if (self.isActive) {
              setHeaderTheme(
                element.dataset.headerTheme === "day" ? "day" : "night",
              );
            }
          },
        });
      }
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}

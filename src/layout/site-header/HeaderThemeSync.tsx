"use client";

import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { setHeaderTheme } from "./header-theme";

/**
 * Keeps the header legible: whichever `[data-header-theme]` element sits under the
 * header line (40px from the top) decides night or day. With none, the header stays night.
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
          start: "top 40px",
          end: "bottom 40px",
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

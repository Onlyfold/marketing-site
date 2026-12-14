"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/animations/gsap";
import { MOTION_OK } from "@/lib/animations/reveal-presets";

/** Staggered entrance for every `data-reveal="hero"` element inside (about 0.5s of delay in total). */
export function HeroIntro({ children }: { readonly children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-reveal='hero']",
          { y: 24, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.07,
            ease: "power3.out",
            delay: 0.05,
          },
        );
      });
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}

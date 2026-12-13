"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, type ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { gsap, ScrollTrigger } from "@/lib/animations/gsap";

/**
 * Drives Lenis from GSAP's ticker so ScrollTrigger reveals stay in sync with the
 * interpolated scroll position. Rendered inside <ReactLenis>, because the instance
 * is only available through context once Lenis has been created.
 */
function GsapScrollBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      gsap.ticker.remove(tick);
    };
  }, [lenis]);

  return null;
}

/**
 * Same-page anchor links (`#story`, `#faq`, …) scroll through Lenis. Left to the browser, a
 * click during Lenis's momentum is overridden by it (the page glides back to where the wheel
 * was heading), and a click on the hash already in the address bar does nothing at all.
 */
function AnchorScroll() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target === "_blank")
        return;

      const url = new URL(link.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        url.hash.length < 2
      ) {
        return;
      }
      const target = document.getElementById(
        decodeURIComponent(url.hash.slice(1)),
      );
      if (!target) return;

      // Capture phase, so next/link sees `defaultPrevented` and leaves the scroll to us.
      event.preventDefault();
      if (url.hash !== window.location.hash) {
        window.history.pushState(window.history.state, "", url.hash);
      }
      // Wait two frames: a link in the mobile menu closes it, and the page has to be scrollable
      // (and Lenis started again) before the scroll can run.
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          lenis.scrollTo(target, {
            force: true,
            onComplete: () => target.focus({ preventScroll: true }),
          }),
        ),
      );
    };

    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, [lenis]);

  return null;
}

/** Lenis smooth scrolling for the whole document. */
export function SmoothScrollProvider({
  children,
}: {
  readonly children: ReactNode;
}) {
  return (
    <ReactLenis root options={{ ...siteConfig.smoothScroll, autoRaf: false }}>
      <GsapScrollBridge />
      <AnchorScroll />
      {children}
    </ReactLenis>
  );
}

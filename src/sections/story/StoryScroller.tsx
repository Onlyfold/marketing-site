"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { isUnderHeaderLine, setHeaderTheme } from "@/layout/site-header";
import type { ThemeName } from "@/types/links";

/** Same condition as the `story-pin:` CSS variant in story.css; keep them identical. */
const PIN_QUERY =
  "(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference) and (scripting: enabled)";

/** Timeline length: one unit per beat, boundaries at 1, 2 and 3. */
const BEATS = 4;

/** Beat cross-fades start this far before each boundary and last `FADE`. */
const FADE_LEAD = 0.2;
const FADE = 0.3;

/**
 * Night to morning happens inside the beat 3 to 4 cross-fade, so beat 3 rests on ink
 * and beat 4 on mist; no beat is read on a mid-grey ground.
 */
const GROUND_FROM = 3 - FADE_LEAD;
const GROUND_TO = GROUND_FROM + FADE;

/** Progress at which the stage, and the header over it, turn day: the scrub's midpoint. */
const DAY_FROM = (GROUND_FROM + GROUND_TO) / 2 / BEATS;

/**
 * Pins the story for four viewports on wide screens with motion allowed: beat texts
 * cross-fade, the visual swaps per beat, and the ground scrubs from ink to mist between
 * beats 3 and 4. Elsewhere it renders the stacked beats untouched.
 *
 * Beat texts fade with `opacity` only, never `visibility`, so all four stay in the
 * accessibility tree while pinned; the aria-hidden visuals use `autoAlpha`.
 *
 * Night or day is written to the stage (`data-story-tone`, read by the colour classes)
 * and to the section's `data-header-theme`, so HeaderThemeSync reads the current value
 * when the section re-enters from either side; while the section is under the header
 * the header is set directly.
 */
export function StoryScroller({ children }: { readonly children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const element = stage.current;
      const section = element?.closest<HTMLElement>("[data-header-theme]");
      if (!element || !section) return;

      const media = gsap.matchMedia();

      media.add(PIN_QUERY, () => {
        const q = gsap.utils.selector(element);
        const beats = q("[data-story-beat]");
        const [capture, qualify, repAlert, followup] = q("[data-story-visual]");
        if (!capture || !qualify || !repAlert || !followup) return;

        let tone: ThemeName | undefined;
        const applyTone = (progress: number, force = false) => {
          const next: ThemeName = progress >= DAY_FROM ? "day" : "night";
          if (next === tone && !force) return;
          tone = next;
          element.dataset.storyTone = next;
          section.dataset.headerTheme = next;
          if (isUnderHeaderLine(section)) setHeaderTheme(next);
        };

        // One unit per beat; boundaries at 1, 2 and 3.
        const timeline = gsap.timeline({
          defaults: { duration: FADE, ease: "power2.inOut" },
          onUpdate: () => applyTone(timeline.progress()),
          scrollTrigger: {
            trigger: element,
            start: "top top",
            end: () => `+=${window.innerHeight * BEATS}`,
            pin: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
            // Refresh before the header's section triggers so they measure the pin spacing.
            refreshPriority: 1,
          },
        });

        timeline.fromTo(
          q("[data-story-ground]"),
          { opacity: 0 },
          { opacity: 1, duration: GROUND_TO - GROUND_FROM, ease: "none" },
          GROUND_FROM,
        );

        beats.forEach((beat, index) => {
          const previous = beats[index - 1];
          if (!previous) return;
          timeline
            .to(previous, { opacity: 0, y: -24 }, index - FADE_LEAD)
            .fromTo(
              beat,
              { opacity: 0, y: 24 },
              { opacity: 1, y: 0 },
              index - FADE_LEAD + FADE / 2,
            );
        });

        // Beat 2: the phone replaces the record, then the chat plays out.
        timeline
          .to(capture, { autoAlpha: 0, scale: 0.96 }, 0.8)
          .fromTo(
            qualify,
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0 },
            0.95,
          )
          .fromTo(
            q("[data-story-bubble]"),
            { autoAlpha: 0, y: 12 },
            { autoAlpha: 1, y: 0, duration: 0.15, stagger: 0.12 },
            1.1,
          )
          .fromTo(
            q("[data-story-lead-tag]"),
            { autoAlpha: 0, scale: 0.8 },
            { autoAlpha: 1, scale: 1, ease: "back.out(2)" },
            1.75,
          );

        // Beat 3: the rep's alert drops in over the dimmed phone.
        timeline
          .to(qualify, { autoAlpha: 0.35, scale: 0.94 }, 1.8)
          .fromTo(
            repAlert,
            { autoAlpha: 0, y: -48 },
            { autoAlpha: 1, y: 0, ease: "back.out(1.6)" },
            1.95,
          );

        // Beat 4: the follow-ups tick over and the deal closes.
        timeline
          .to([qualify, repAlert], { autoAlpha: 0 }, 2.8)
          .fromTo(
            followup,
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0 },
            2.95,
          )
          .fromTo(
            q("[data-story-step]"),
            { autoAlpha: 0, x: -12 },
            { autoAlpha: 1, x: 0, duration: 0.15, stagger: 0.15 },
            3.15,
          )
          .fromTo(
            q("[data-story-closed]"),
            { autoAlpha: 0, scale: 0.6 },
            { autoAlpha: 1, scale: 1, duration: 0.2, ease: "back.out(2.5)" },
            3.8,
          )
          .set({}, {}, BEATS);

        // Layout settles only once every trigger has refreshed (load, resize, re-pin):
        // re-apply then, so the header matches a stage that was already mid-scrub.
        const applyAfterRefresh = () =>
          applyTone(timeline.scrollTrigger?.progress ?? 0, true);
        ScrollTrigger.addEventListener("refresh", applyAfterRefresh);

        return () => {
          ScrollTrigger.removeEventListener("refresh", applyAfterRefresh);
          delete element.dataset.storyTone;
          section.dataset.headerTheme = "night";
          if (isUnderHeaderLine(section)) setHeaderTheme("night");
        };
      });
    },
    { scope: stage },
  );

  return (
    <div
      ref={stage}
      className="relative mt-24 below-md:mt-16 story-pin:flex story-pin:h-screen story-pin:items-center story-pin:pt-16"
    >
      <div
        data-story-ground
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-mist opacity-0"
      />
      <div className="relative w-full">{children}</div>
    </div>
  );
}

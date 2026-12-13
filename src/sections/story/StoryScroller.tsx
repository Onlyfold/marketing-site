"use client";

import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { isUnderHeaderLine, setHeaderTheme } from "@/layout/site-header";
import type { ThemeName } from "@/types/links";
import { StoryPlayContext } from "./story-play-context";
import type { StoryStep } from "./story.types";

/** Same condition as the `story-pin:` CSS variant in story.css; keep them identical. */
const PIN_QUERY =
  "(min-width: 64rem) and (min-height: 40rem) and (prefers-reduced-motion: no-preference) and (scripting: enabled)";

const BEATS = 4;

/** Scroll distance each beat holds the stage for, in viewport heights. */
const SCROLL_PER_BEAT = 0.85;

/** Widest and tallest visual (beat 1's sources, the phones); the stage scales them to fit. */
const VISUAL_WIDTH = 560;
const VISUAL_HEIGHT = 600;
/** Vertical room kept for the header pill and breathing space around the visual. */
const HEADER_ROOM = 160;

function subscribe(onChange: () => void) {
  const query = window.matchMedia(PIN_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const getPinned = () => window.matchMedia(PIN_QUERY).matches;
const getServerPinned = () => false;

/** Beat on screen at `progress` through the pinned distance: an equal share each. */
function beatAt(progress: number): StoryStep {
  return Math.min(BEATS, Math.floor(progress * BEATS) + 1) as StoryStep;
}

/**
 * The story's stage. On wide screens with motion allowed it is a full-height stage that GSAP
 * pins (not CSS sticky: `overflow-x: hidden` on `body` would make it the sticky container) for
 * `SCROLL_PER_BEAT` viewports per beat: scrolling steps it through the beats (`data-beat`), the ground
 * steps with them (`data-ground`, 0 = ink until the stage locks), and the copy and visuals
 * cross-fade in CSS. Elsewhere it is a plain wrapper and the beats stack.
 *
 * It also provides which beat's visual may play (`data-play` and StoryPlayContext): only
 * the beat on screen, only while the section is in view, only when pinned.
 *
 * The header reads the story as day on beat 4: the section's `data-header-theme` is
 * rewritten as the ground (pinned) or the stacked beat 4 (elsewhere) crosses the header
 * line, so HeaderThemeSync reads the current value when the section re-enters.
 */
export function StoryScroller({ children }: { readonly children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const animated = useSyncExternalStore(subscribe, getPinned, getServerPinned);
  const [beat, setBeat] = useState<StoryStep>(1);
  const [ground, setGround] = useState<StoryStep | 0>(0);
  const [live, setLive] = useState(false);

  useGSAP(
    () => {
      const element = stage.current;
      const section = element?.closest<HTMLElement>("[data-header-theme]");
      if (!element || !section) return;

      const applyTheme = (theme: ThemeName) => {
        if (section.dataset.headerTheme === theme) return;
        section.dataset.headerTheme = theme;
        if (isUnderHeaderLine(section)) setHeaderTheme(theme);
      };

      const media = gsap.matchMedia();

      media.add(PIN_QUERY, () => {
        const step = (progress: number) => {
          const next = beatAt(progress);
          const nextGround = progress > 0 ? next : 0;
          setBeat(next);
          setGround(nextGround);
          applyTheme(nextGround === BEATS ? "day" : "night");
        };

        const fit = () => {
          const column = element.querySelector<HTMLElement>(
            "[data-story-visual]",
          );
          const width = column?.clientWidth ?? VISUAL_WIDTH;
          const scale = Math.min(
            1,
            width / VISUAL_WIDTH,
            (window.innerHeight - HEADER_ROOM) / VISUAL_HEIGHT,
          );
          element.style.setProperty("--story-fit", scale.toFixed(3));
        };

        const steps = ScrollTrigger.create({
          trigger: element,
          start: "top top",
          end: () => `+=${window.innerHeight * SCROLL_PER_BEAT * BEATS}`,
          pin: true,
          invalidateOnRefresh: true,
          // Refresh before the header's section triggers so they measure the pin spacing.
          refreshPriority: 1,
          onUpdate: (self) => step(self.progress),
          onRefresh: (self) => step(self.progress),
        });

        // "In view" once the section fills a good part of the screen, so beat 1's
        // one-shot fill plays where it can be seen.
        const view = ScrollTrigger.create({
          trigger: section,
          start: "top 70%",
          end: "bottom 30%",
          onToggle: (self) => setLive(self.isActive),
        });

        fit();
        step(steps.progress);
        setLive(view.isActive);
        ScrollTrigger.addEventListener("refresh", fit);

        return () => {
          ScrollTrigger.removeEventListener("refresh", fit);
          element.style.removeProperty("--story-fit");
          setBeat(1);
          setGround(0);
          setLive(false);
          applyTheme("night");
        };
      });

      media.add(`not all and ${PIN_QUERY}`, () => {
        const day = section.querySelector<HTMLElement>(
          `[data-story-beat="${BEATS}"]`,
        );
        if (!day) return;

        const sync = () => applyTheme(isUnderHeaderLine(day) ? "day" : "night");

        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onUpdate: sync,
          onToggle: sync,
          onRefresh: sync,
        });

        return () => applyTheme("night");
      });
    },
    { scope: stage },
  );

  const play = animated && live ? beat : null;

  return (
    <div
      ref={stage}
      data-beat={beat}
      data-ground={ground}
      data-play={play ?? undefined}
      className="group/story relative story-pin:flex story-pin:h-svh story-pin:items-center story-pin:overflow-hidden story-pin:bg-ink story-pin:transition-colors story-pin:duration-450 story-pin:data-[ground=1]:bg-story-1 story-pin:data-[ground=2]:bg-story-2 story-pin:data-[ground=3]:bg-story-3 story-pin:data-[ground=4]:bg-story-4"
    >
      {/* Pinned only: one glow that drifts and turns green with the ground. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[calc(50%-280px)] hidden size-[560px] -translate-y-1/2 rounded-pill bg-sage opacity-16 blur-[75px] transition-[left,background-color] duration-500 group-data-[ground=1]/story:left-[calc(50%-170px)] group-data-[ground=2]/story:left-[calc(50%-152px)] group-data-[ground=3]/story:left-[calc(50%-232px)] group-data-[ground=4]/story:left-[calc(50%-200px)] group-data-[ground=4]/story:bg-green story-pin:block"
      />
      <StoryPlayContext value={{ animated, play }}>{children}</StoryPlayContext>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/animations/gsap";
import { MOTION_OK } from "@/lib/animations/reveal-presets";
import { useMotionOk } from "@/lib/animations/use-motion-ok";
import { isUnderHeaderLine, setHeaderTheme } from "@/layout/site-header";
import type { ThemeName } from "@/types/links";
import { StoryPlayContext } from "./story-play-context";
import type { StoryStep } from "./story.types";

/** Same condition as the `story-pin:` CSS variant in story.css; keep them identical. */
const PIN_QUERY =
  "(prefers-reduced-motion: no-preference) and (scripting: enabled) and (((width >= 64rem) and (height >= 40rem)) or ((width < 64rem) and (height >= 34rem)))";

/** Narrow pinned stage (`story-pin-phone:`): each visual is fitted to its own cell. */
const PHONE_QUERY = "(width < 64rem)";

const BEATS = 4;

/** Scroll distance each beat holds the stage for, in viewport heights. */
const SCROLL_PER_BEAT = 0.85;

/** Widest and tallest visual (beat 1's sources, the phones); the stage scales them to fit. */
const VISUAL_WIDTH = 560;
const VISUAL_HEIGHT = 600;
/**
 * Each visual's size (width, height) at full scale, for the narrow stage. The phones (beats 2
 * and 3) count only their top 470px: on a short screen their empty lower half is cropped
 * (`data-cropped`, faded out in CSS) rather than shrinking the whole phone to fit.
 */
const VISUAL_SIZE: Record<StoryStep, readonly [number, number]> = {
  1: [560, 440],
  2: [330, 470],
  3: [330, 470],
  4: [420, 418],
};
/** The phones' full height, to tell whether the narrow stage crops them. */
const PHONE_HEIGHT = 600;
/**
 * Vertical room kept for the header pill and breathing space around the visual (80px each
 * side). Where the screen has more to spare, the wide stage's bottom padding (up to 80px) lifts
 * the content up to 40px above centre, so less dark space shows above it as the story scrolls
 * in under the logo strip; its top never comes nearer than 80px to the screen top.
 */
const HEADER_ROOM = 160;

const REDUCED = "(prefers-reduced-motion: reduce)";

/** Share of a stacked visual that must be on screen for it to play. */
const IN_VIEW_SHARE = 0.25;

const NONE: readonly StoryStep[] = [];
/** One array per beat, so the pinned stage re-renders only when the playing beat changes. */
const SOLO: Record<StoryStep, readonly StoryStep[]> = {
  1: [1],
  2: [2],
  3: [3],
  4: [4],
};

const stepOf = (element: Element): StoryStep =>
  Number(
    element.closest<HTMLElement>("[data-story-beat]")?.dataset.storyBeat,
  ) as StoryStep;

/** Beat on screen at `progress` through the pinned distance: an equal share each. */
function beatAt(progress: number): StoryStep {
  return Math.min(BEATS, Math.floor(progress * BEATS) + 1) as StoryStep;
}

/**
 * The story's stage. With motion allowed on a tall-enough screen it is a full-height stage
 * that GSAP pins (not CSS sticky: `overflow-x: hidden` on `body` would make it the sticky
 * container) for `SCROLL_PER_BEAT` viewports per beat: scrolling steps it through the beats
 * (`data-beat`), the ground steps with them (`data-ground`, 0 = ink until the stage locks),
 * and the copy and visuals cross-fade in CSS. Wide screens set copy and visual side by side;
 * narrow ones put the copy on top and fit each visual into the room left below it.
 * Elsewhere it is a plain wrapper and the beats stack, each on its own ground.
 *
 * It also decides which visuals play (StoryPlayContext, and `data-playing` on the beat for
 * the CSS sequences), only with motion allowed: pinned, the beat on stage while the section
 * is in view; stacked, every beat whose visual is in view. Otherwise they rest finished.
 *
 * The header reads the story as day on beat 4: the section's `data-header-theme` is
 * rewritten as the ground (pinned) or the stacked beat 4 (elsewhere) crosses the header
 * line, so HeaderThemeSync reads the current value when the section re-enters.
 */
export function StoryScroller({ children }: { readonly children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const animated = useMotionOk();
  const [beat, setBeat] = useState<StoryStep>(1);
  const [ground, setGround] = useState<StoryStep | 0>(0);
  const [playing, setPlaying] = useState<readonly StoryStep[]>(NONE);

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

      const pinned = () => {
        let current: StoryStep = 1;
        let live = false;
        const play = () => setPlaying(live ? SOLO[current] : NONE);

        const step = (progress: number) => {
          current = beatAt(progress);
          const nextGround = progress > 0 ? current : 0;
          setBeat(current);
          setGround(nextGround);
          play();
          applyTheme(nextGround === BEATS ? "day" : "night");
        };

        const fit = () => {
          if (window.matchMedia(PHONE_QUERY).matches) {
            for (const cell of element.querySelectorAll<HTMLElement>(
              "[data-story-visual]",
            )) {
              const visualStep = stepOf(cell);
              const [width, height] = VISUAL_SIZE[visualStep];
              const scale = Math.min(
                1,
                cell.clientWidth / width,
                cell.clientHeight / height,
              );
              cell.style.setProperty("--story-fit", scale.toFixed(3));
              cell.toggleAttribute(
                "data-cropped",
                (visualStep === 2 || visualStep === 3) &&
                  PHONE_HEIGHT * scale > cell.clientHeight + 1,
              );
            }
            return;
          }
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
          onToggle: (self) => {
            live = self.isActive;
            play();
          },
        });

        fit();
        live = view.isActive;
        step(steps.progress);
        ScrollTrigger.addEventListener("refresh", fit);

        return () => {
          ScrollTrigger.removeEventListener("refresh", fit);
          element.style.removeProperty("--story-fit");
          for (const cell of element.querySelectorAll<HTMLElement>(
            "[data-story-visual]",
          )) {
            cell.style.removeProperty("--story-fit");
            cell.removeAttribute("data-cropped");
          }
          setBeat(1);
          setGround(0);
          setPlaying(NONE);
          applyTheme("night");
        };
      };

      const stacked = (motion: boolean) => {
        const day = section.querySelector<HTMLElement>(
          `[data-story-beat="${BEATS}"]`,
        );
        const sync = () =>
          applyTheme(day && isUnderHeaderLine(day) ? "day" : "night");

        ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          onUpdate: sync,
          onToggle: sync,
          onRefresh: sync,
        });

        // Each visual plays while a quarter of it is on screen, so beat 1's one-shot fill
        // runs where it can be seen.
        let observer: IntersectionObserver | undefined;
        if (motion) {
          const inView = new Set<StoryStep>();
          observer = new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                const visualStep = stepOf(entry.target);
                if (entry.isIntersecting) inView.add(visualStep);
                else inView.delete(visualStep);
              }
              setPlaying([...inView].sort());
            },
            { threshold: IN_VIEW_SHARE },
          );
          for (const visual of section.querySelectorAll(
            "[data-story-visual]",
          )) {
            observer.observe(visual);
          }
        }

        return () => {
          observer?.disconnect();
          setPlaying(NONE);
          applyTheme("night");
        };
      };

      gsap
        .matchMedia()
        // `reduce` keeps one condition always true: GSAP skips the callback when none match,
        // and the stacked branch must still flip the header over beat 4 with reduced motion.
        .add(
          { pin: PIN_QUERY, motion: MOTION_OK, reduce: REDUCED },
          (context) => {
            const { pin, motion } = context.conditions ?? {};
            return pin ? pinned() : stacked(Boolean(motion));
          },
        );
    },
    { scope: stage },
  );

  // Mark the playing beats for their CSS sequences (beat 1's fill, beat 4's ticks).
  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    for (const beatElement of element.querySelectorAll<HTMLElement>(
      "[data-story-beat]",
    )) {
      beatElement.toggleAttribute(
        "data-playing",
        animated && playing.includes(stepOf(beatElement)),
      );
    }
  }, [animated, playing]);

  return (
    <div
      ref={stage}
      data-beat={beat}
      data-ground={ground}
      className="group/story relative story-pin:flex story-pin:h-svh story-pin:items-center story-pin:overflow-hidden story-pin:bg-ink story-pin:transition-colors story-pin:duration-450 story-pin:data-[ground=1]:bg-story-1 story-pin:data-[ground=2]:bg-story-2 story-pin:data-[ground=3]:bg-story-3 story-pin:data-[ground=4]:bg-story-4 story-pin:lg:pb-[clamp(0px,calc(100svh-760px),80px)] story-pin-phone:items-stretch"
    >
      {/* Pinned only: one glow that drifts and turns green with the ground. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[calc(50%-280px)] hidden size-[560px] -translate-y-1/2 rounded-pill bg-sage opacity-16 blur-[75px] transition-[left,background-color] duration-500 group-data-[ground=1]/story:left-[calc(50%-170px)] group-data-[ground=2]/story:left-[calc(50%-152px)] group-data-[ground=3]/story:left-[calc(50%-232px)] group-data-[ground=4]/story:left-[calc(50%-200px)] group-data-[ground=4]/story:bg-green story-pin:block"
      />
      <StoryPlayContext value={{ animated, playing }}>
        {children}
      </StoryPlayContext>
    </div>
  );
}

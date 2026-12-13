"use client";

import { useEffect, useRef, useState } from "react";
import { useHoverFocusPause } from "@/lib/animations/use-hover-focus-pause";
import { useInView } from "@/lib/animations/use-in-view";
import { useMotionOk } from "@/lib/animations/use-motion-ok";
import { cn } from "@/lib/cn";
import {
  FINISHED_STEP,
  RACE_TICK_MS,
  RACE_TOTAL_TICKS,
  fastFilled,
  slowLabelIndex,
  slowPercent,
  stepAtTick,
} from "./speed-race";
import { TimelineCard } from "./TimelineCard";
import { TwoEndings } from "./TwoEndings";
import type { whySpeedContent } from "./why-speed.content";

interface SpeedRaceProps {
  readonly race: typeof whySpeedContent.race;
  readonly without: typeof whySpeedContent.without;
  readonly withOnlyfold: typeof whySpeedContent.withOnlyfold;
}

/**
 * The race strip and the two timelines, stepping together every 1400ms while the section is on
 * screen, motion is allowed and the pointer or focus is not on it. After two full loops, and on
 * first render and with reduced motion, they rest finished: both bars full, both endings visible.
 */
export function SpeedRace({ race, without, withOnlyfold }: SpeedRaceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const animated = useMotionOk();
  const inView = useInView(ref);
  const { paused, handlers } = useHoverFocusPause();
  const [tick, setTick] = useState(RACE_TOTAL_TICKS);
  const [started, setStarted] = useState(false);

  // First time on screen with motion: play from the top.
  if (animated && inView && !started) {
    setStarted(true);
    setTick(0);
  }

  const running = animated && inView && !paused && tick < RACE_TOTAL_TICKS;
  useEffect(() => {
    if (!running) return;
    const timer = setInterval(
      () => setTick((current) => Math.min(current + 1, RACE_TOTAL_TICKS)),
      RACE_TICK_MS,
    );
    return () => clearInterval(timer);
  }, [running]);

  // Without motion everything rests finished, even if motion was switched off mid-loop.
  const shown = animated ? stepAtTick(tick) : FINISHED_STEP;
  const crawling = shown !== 0 && shown !== FINISHED_STEP;
  const fastDone = fastFilled(shown);

  return (
    <div ref={ref} {...handlers}>
      <div
        aria-hidden="true"
        className="mt-11 grid grid-cols-[150px_1fr_120px] items-center gap-x-[18px] gap-y-3.5 rounded-card bg-white px-6 py-5 ring-1 ring-forest/10 ring-inset below-md:mt-7 below-md:grid-cols-[84px_1fr_56px] below-md:gap-x-2.5 below-md:gap-y-3 below-md:rounded-card-md below-md:px-3.5 below-md:py-3.5"
      >
        <span className="text-sm font-semibold text-forest/80">
          {race.slowName}
        </span>
        <span className="h-2.5 overflow-hidden rounded-pill bg-forest/8">
          <span
            className={cn(
              "block h-full rounded-pill bg-amber ease-linear motion-reduce:transition-none",
              crawling ? "transition-[width] duration-1400" : "transition-none",
            )}
            style={{ width: `${slowPercent(shown)}%` }}
          />
        </span>
        <span className="text-right text-sm font-semibold text-amber-ink tabular-nums">
          {shown === 0
            ? race.slowPending
            : race.slowLabels[slowLabelIndex(shown)]}
        </span>
        <span className="text-sm font-semibold text-forest">
          {race.fastName}
        </span>
        <span className="h-2.5 overflow-hidden rounded-pill bg-forest/8">
          <span
            className="block h-full rounded-pill bg-green-deep transition-[width] duration-500 ease-nav motion-reduce:transition-none"
            style={{ width: fastDone ? "100%" : "0%" }}
          />
        </span>
        <span className="text-right text-sm font-semibold text-green-deep tabular-nums">
          {fastDone ? race.fastDone : race.fastPending}
        </span>
      </div>

      {/* Two full cards from `md`; on phones the short side-by-side version, so the race and
          both endings fit on one screen. */}
      <div className="mt-5 grid grid-cols-2 gap-5 below-md:hidden">
        <TimelineCard tone="without" {...without} step={shown} />
        <TimelineCard tone="with" {...withOnlyfold} step={shown} />
      </div>
      <div className="mt-2.5 hidden below-md:block">
        <TwoEndings
          without={without.compact}
          withOnlyfold={withOnlyfold.compact}
          step={shown}
        />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useHoverFocusPause } from "@/lib/animations/use-hover-focus-pause";
import { useInView } from "@/lib/animations/use-in-view";
import { useMotionOk } from "@/lib/animations/use-motion-ok";
import { cn } from "@/lib/cn";
import {
  buyerGrid,
  COMPARE_FLIP_MS,
  compareFlipping,
  INITIAL_SIDE,
  otherSide,
  START_SIDE,
  type CompareSide,
} from "./meta-compare";
import type { metaLoopContent } from "./meta-loop.content";

interface MetaCompareProps {
  readonly compare: (typeof metaLoopContent)["compare"];
}

const SIDES: readonly CompareSide[] = ["before", "after"];

const EVENT_TONES = {
  plain: { row: "bg-forest/6 text-forest/75", dot: "bg-forest/35" },
  signal: { row: "bg-green/12 text-green-deep", dot: "bg-green" },
} as const;

const PERSON_PATH =
  "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6";

/**
 * Before/after panel: a two-button toggle, what Meta hears and who it finds next. The first time
 * it is on screen it starts on "before", then flips every 4s (paused under focus or a mouse on
 * the toggle) until the visitor picks a side; with reduced motion it rests on "after".
 */
export function MetaCompare({ compare }: MetaCompareProps) {
  const ref = useRef<HTMLDivElement>(null);
  const animated = useMotionOk();
  const inView = useInView(ref);
  const [side, setSide] = useState<CompareSide>(INITIAL_SIDE);
  const [held, setHeld] = useState(false);
  const [started, setStarted] = useState(false);
  const { paused, handlers } = useHoverFocusPause();

  // First time on screen with motion: start from "before" so the first flip is before → after.
  if (animated && inView && !started) {
    setStarted(true);
    if (!held) setSide(START_SIDE);
  }

  const flipping = compareFlipping({ animated, inView, paused, held });

  useEffect(() => {
    if (!flipping) return;
    const timer = setInterval(
      () => setSide((current) => otherSide(current)),
      COMPARE_FLIP_MS,
    );
    return () => clearInterval(timer);
  }, [flipping]);

  const mode = compare[side];
  const people = buyerGrid(compare.people, mode.buyers);
  const pick = (next: CompareSide) => {
    setSide(next);
    setHeld(true);
  };

  return (
    <div
      ref={ref}
      className="rounded-card-lg bg-mist p-7 ring-1 ring-forest/8 ring-inset below-md:rounded-card-md below-md:p-4"
    >
      <div
        role="group"
        aria-label={compare.label}
        {...handlers}
        className="inline-flex rounded-pill bg-white p-1 ring-1 ring-forest/12 ring-inset below-md:grid below-md:grid-cols-2"
      >
        {SIDES.map((option) => {
          const active = option === side;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => pick(option)}
              className={cn(
                "min-h-10 cursor-pointer rounded-pill px-[18px] py-1 text-center text-sm/[1.25] font-semibold text-balance focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-deep below-md:px-2.5 below-md:text-[13px]/[1.25]",
                active ? "bg-forest text-white" : "text-forest",
              )}
            >
              {compare[option].label}
            </button>
          );
        })}
      </div>

      <div className="mt-[22px] grid grid-cols-1 gap-4 sm:grid-cols-2 below-md:gap-3">
        <div className="min-h-[260px] rounded-card bg-white p-[18px] below-md:min-h-0">
          <h3 className="text-xs font-semibold tracking-caps text-forest/68 uppercase">
            {compare.hearsTitle}
          </h3>
          <ul className="mt-3.5 flex flex-col gap-2">
            {mode.events.map((event, index) => (
              <li
                // Keyed by side so the rows replay their slide-in on every flip.
                key={`${side}-${index}`}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium",
                  EVENT_TONES[event.tone].row,
                  animated && "animate-meta-in",
                )}
                style={
                  animated ? { animationDelay: `${index * 0.15}s` } : undefined
                }
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 flex-none rounded-pill",
                    EVENT_TONES[event.tone].dot,
                  )}
                />
                {event.label}
                <span className="ml-auto text-xs opacity-70">
                  {event.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-card bg-white p-[18px]">
          <h3 className="text-xs font-semibold tracking-caps text-forest/68 uppercase">
            {compare.findsTitle}
          </h3>
          {/* Six across while the panels stack (two rows, so both panels and the toggle fit one
              phone screen); four across once the panels sit side by side. */}
          <div
            aria-hidden="true"
            className="mt-3.5 grid grid-cols-6 gap-2 sm:grid-cols-4 sm:gap-2.5"
          >
            {people.map((buyer, index) => (
              <span
                key={index}
                className={cn(
                  "grid aspect-square place-items-center rounded-pill transition-colors duration-450",
                  buyer
                    ? "bg-green-deep text-white"
                    : "bg-forest/8 text-forest/40",
                )}
              >
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path
                    d={PERSON_PATH}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            ))}
          </div>
          <p
            className={cn(
              "mt-3.5 text-[15px] font-semibold",
              side === "after" ? "text-green-deep" : "text-forest/68",
            )}
          >
            {mode.verdict}
          </p>
        </div>
      </div>
    </div>
  );
}

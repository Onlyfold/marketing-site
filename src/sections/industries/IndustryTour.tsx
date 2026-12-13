"use client";

import { useEffect, useRef, useState } from "react";
import { useHoverFocusPause } from "@/lib/animations/use-hover-focus-pause";
import { useInView } from "@/lib/animations/use-in-view";
import { useMotionOk } from "@/lib/animations/use-motion-ok";
import { chatTranscript } from "./chat-transcript";
import { IndustryCard } from "./IndustryCard";
import { IndustryChat } from "./IndustryChat";
import type {
  ChatLabels,
  Industry,
  NotListedContent,
} from "./industries.types";
import {
  chatStage,
  FULL_CHAT_TICK,
  INITIAL_TOUR,
  TOUR_TICK_MS,
  tourPick,
  tourProgress,
  tourRunning,
  tourStart,
  tourTick,
} from "./industry-tour";
import { NotListed } from "./NotListed";
import { useRowSwipe } from "./use-row-swipe";

interface IndustryTourProps {
  readonly industries: readonly Industry[];
  readonly pickerLabel: string;
  readonly chat: ChatLabels;
  readonly notListed: NotListedContent;
}

/**
 * Industry cards and the chat they drive. While the section is on screen and motion is allowed,
 * the cards tour themselves, one industry every ~6s, starting from an empty chat; focus or a
 * mouse on the cards pauses it and picking a card stops it. With reduced motion, and on first
 * render, the selected industry shows its whole chat.
 */
export function IndustryTour({
  industries,
  pickerLabel,
  chat,
  notListed,
}: IndustryTourProps) {
  const ref = useRef<HTMLDivElement>(null);
  const animated = useMotionOk();
  const inView = useInView(ref);
  const { paused, handlers } = useHoverFocusPause();
  const [tour, setTour] = useState(INITIAL_TOUR);
  const [started, setStarted] = useState(false);

  // First time on screen with motion: play the selected industry from the top.
  if (animated && inView && !started) {
    setStarted(true);
    setTour(tourStart(tour));
  }

  const running = tourRunning(tour, { animated, inView, paused });

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(
      () => setTour((current) => tourTick(current, industries.length)),
      TOUR_TICK_MS,
    );
    return () => clearInterval(timer);
  }, [running, industries.length]);

  // In the mobile swipe row, bring the toured card into view (the row only; never the page),
  // until the visitor first swipes or wheels the row sideways: from then on it stays put.
  const rowRef = useRef<HTMLDivElement>(null);
  const { swiped, handlers: swipeHandlers } = useRowSwipe();
  useEffect(() => {
    const row = rowRef.current;
    if (
      !row ||
      !animated ||
      tour.held ||
      swiped.current ||
      row.scrollWidth <= row.clientWidth
    ) {
      return;
    }
    const card = row.children[tour.picked];
    if (!(card instanceof HTMLElement)) return;
    const offset =
      card.getBoundingClientRect().left -
      row.getBoundingClientRect().left -
      parseFloat(getComputedStyle(row).paddingLeft);
    row.scrollTo({ left: row.scrollLeft + offset, behavior: "smooth" });
  }, [animated, swiped, tour.held, tour.picked]);

  // Without motion the chat always rests whole, even if motion was switched off mid-tour.
  const k = animated ? tour.k : Math.max(tour.k, FULL_CHAT_TICK);
  const progress = animated && !tour.held ? tourProgress(k) : null;
  const current = industries[tour.picked] ?? industries[0];
  if (!current) return null;

  return (
    <div
      ref={ref}
      className="mt-12 flex flex-wrap items-start gap-8 below-md:mt-6 below-md:gap-4"
    >
      <div className="min-w-0 flex-[999_1_560px]">
        <div
          ref={rowRef}
          role="group"
          aria-label={pickerLabel}
          {...swipeHandlers}
          {...handlers}
          className="grid grid-cols-2 gap-3 below-md:-mx-5 below-md:-mt-3 below-md:-mb-4 below-md:scrollbar-none below-md:flex below-md:snap-x below-md:snap-mandatory below-md:scroll-px-5 below-md:gap-2.5 below-md:overflow-x-auto below-md:px-5 below-md:pt-4 below-md:pb-6"
        >
          {industries.map((industry, index) => (
            <IndustryCard
              key={industry.name}
              industry={industry}
              selected={index === tour.picked}
              progress={progress}
              onPick={() => setTour(tourPick(index, animated))}
            />
          ))}
        </div>
        <NotListed content={notListed} className="mt-5 below-md:hidden" />
      </div>

      <IndustryChat industry={current} stage={chatStage(k)} labels={chat} />

      <NotListed
        content={notListed}
        className="hidden basis-full text-[15px]/[22px] below-md:block"
      />

      {/* Announces only the visitor's own picks, never the self-running tour. */}
      <p className="sr-only" aria-live="polite">
        {tour.held ? chatTranscript(current, chat) : ""}
      </p>
    </div>
  );
}

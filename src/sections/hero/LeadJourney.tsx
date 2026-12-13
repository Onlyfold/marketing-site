"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useInView } from "@/lib/animations/use-in-view";
import { useMotionOk } from "@/lib/animations/use-motion-ok";
import { useRowSwipe } from "@/lib/animations/use-row-swipe";
import { cn } from "@/lib/cn";
import { shownCard } from "./journey-row";

interface LeadJourneyProps {
  readonly label: string;
  readonly live: string;
  readonly traveller: { readonly initials: string; readonly name: string };
  readonly intervalMs: number;
  readonly clocks: readonly string[];
  /** The three station cards; they style themselves from `data-step` on this wrapper. */
  readonly children: ReactNode;
}

/**
 * Stage frame for the hero lead journey: header row, progress bar with the travelling lead, and
 * the station cards. While it is on screen it advances one station every `intervalMs`; with
 * reduced motion it shows the finished journey. The first render is always station 0, the same
 * as the server's (the finished journey needs the stage in view, which is only known after
 * hydration).
 *
 * On phones the cards are a sideways row, and the row slides the active card into view as the
 * journey advances (the page itself never moves). A visitor who swipes the row takes over: the
 * journey stops advancing and follows the card they swiped to.
 */
export function LeadJourney({
  label,
  live,
  traveller,
  intervalMs,
  clocks,
  children,
}: LeadJourneyProps) {
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const animated = useMotionOk();
  const inView = useInView(ref);
  const { swiped, handlers } = useRowSwipe();
  const reduced = inView && !animated;
  const running = animated && inView && !held;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(
      () => setStep((current) => (current + 1) % clocks.length),
      intervalMs,
    );
    return () => clearInterval(timer);
  }, [running, intervalMs, clocks.length]);

  // Slide the active card into the row's view. A no-op wherever the row does not scroll
  // (the three-column grid from `md` up) and once the visitor has swiped it.
  useEffect(() => {
    const row = rowRef.current;
    if (!row || swiped.current || row.scrollWidth <= row.clientWidth) return;
    const first = row.children[0];
    const card = row.children[step];
    if (!(first instanceof HTMLElement) || !(card instanceof HTMLElement)) {
      return;
    }
    row.scrollTo({
      left: card.offsetLeft - first.offsetLeft,
      behavior: animated ? "smooth" : "auto",
    });
  }, [step, animated, swiped]);

  const onRowScroll = () => {
    const row = rowRef.current;
    if (!row || !swiped.current) return;
    const [first, second] = row.children;
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement)) {
      return;
    }
    setHeld(true);
    setStep(
      shownCard(
        row.scrollLeft,
        second.offsetLeft - first.offsetLeft,
        row.scrollWidth - row.clientWidth,
        row.children.length,
      ),
    );
  };

  const activeClock = reduced ? clocks.length - 1 : step;

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      data-step={reduced ? "all" : step}
      className="group/journey mt-16 w-full max-w-[1080px] rounded-card-lg bg-forest-stage p-7 pb-8 text-left shadow-stage ring-1 ring-white/12 ring-inset below-md:mt-10 below-md:rounded-card-md below-md:px-4 below-md:pt-[18px] below-md:pb-5"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-label text-white/62">
        <span
          aria-hidden="true"
          className="size-2 rounded-pill bg-sage motion-safe:animate-pulse-dot"
        />
        {live}
        {/* Every label shares one grid cell, so the row is always as wide as the longest and
            never re-wraps (and shifts the page) as the clock steps. */}
        <span className="ml-auto grid text-right tabular-nums">
          {clocks.map((clock, index) => (
            <span
              key={clock}
              className={cn(
                "col-start-1 row-start-1",
                index !== activeClock && "invisible",
              )}
            >
              {clock}
            </span>
          ))}
        </span>
      </div>
      <div className="relative mt-[22px] mb-[26px] h-1 rounded-sm bg-white/10">
        <div className="absolute top-0 left-0 h-1 w-[16.5%] rounded-sm bg-sage transition-[width] duration-[900ms] ease-[cubic-bezier(0.6,0,0.2,1)] group-data-[step=1]/journey:w-1/2 group-data-[step=2]/journey:w-[83.5%] group-data-[step=all]/journey:w-full" />
        <div className="absolute -top-3.5 left-[16.5%] flex h-8 -translate-x-1/2 items-center gap-1.5 rounded-pill bg-white pr-3 pl-1 text-label font-semibold whitespace-nowrap text-forest shadow-traveller transition-[left] duration-[900ms] ease-[cubic-bezier(0.6,0,0.2,1)] group-data-[step=1]/journey:left-1/2 group-data-[step=2]/journey:left-[83.5%] group-data-[step=all]/journey:left-full">
          <span className="grid size-6 place-items-center rounded-pill bg-sage text-[11px]">
            {traveller.initials}
          </span>
          {traveller.name}
        </div>
      </div>
      {/* Focusable by script only: the stage is one image to assistive tech, so the row must not
          add an unnamed tab stop (browsers make bare scroll containers focusable). */}
      <div
        ref={rowRef}
        tabIndex={-1}
        onScroll={onRowScroll}
        {...handlers}
        className="grid grid-cols-3 gap-4 below-md:-mx-4 below-md:-my-1.5 below-md:scrollbar-none below-md:flex below-md:snap-x below-md:snap-mandatory below-md:scroll-px-4 below-md:gap-3 below-md:overflow-x-auto below-md:px-4 below-md:py-1.5 below-md:outline-none"
      >
        {children}
      </div>
    </div>
  );
}

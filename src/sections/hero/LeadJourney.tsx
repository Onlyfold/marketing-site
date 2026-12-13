"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

interface LeadJourneyProps {
  readonly label: string;
  readonly live: string;
  readonly traveller: { readonly initials: string; readonly name: string };
  readonly intervalMs: number;
  readonly clocks: readonly string[];
  /** The three station cards; they style themselves from `data-step` on this wrapper. */
  readonly children: ReactNode;
}

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(REDUCED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

const getReduced = () => window.matchMedia(REDUCED_QUERY).matches;
const getServerReduced = () => false;

/**
 * Stage frame for the hero lead journey: header row, progress bar with the travelling lead, and
 * the station cards. It advances one station every `intervalMs`; with reduced motion it shows the
 * finished journey. The first render is always station 0, the same as the server's.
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
  const reduced = useSyncExternalStore(subscribe, getReduced, getServerReduced);

  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(
      () => setStep((current) => (current + 1) % clocks.length),
      intervalMs,
    );
    return () => clearInterval(timer);
  }, [reduced, intervalMs, clocks.length]);

  const activeClock = reduced ? clocks.length - 1 : step;

  return (
    <div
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
      <div className="grid grid-cols-3 gap-4 below-md:grid-cols-1 below-md:gap-3">
        {children}
      </div>
    </div>
  );
}

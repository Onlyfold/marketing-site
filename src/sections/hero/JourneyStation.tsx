import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface JourneyStationProps {
  readonly index: 0 | 1 | 2;
  readonly tag: string;
  readonly time: string;
  readonly title: string;
  readonly children: ReactNode;
}

/** Full opacity and lifted while its step is active (or the journey is finished). */
const ACTIVE = {
  0: "group-data-[step=0]/journey:-translate-y-1 group-data-[step=0]/journey:opacity-100",
  1: "group-data-[step=1]/journey:-translate-y-1 group-data-[step=1]/journey:opacity-100",
  2: "group-data-[step=2]/journey:-translate-y-1 group-data-[step=2]/journey:opacity-100",
} as const;

/** One station card of the lead journey: tag, time, title and its body. */
export function JourneyStation({
  index,
  tag,
  time,
  title,
  children,
}: JourneyStationProps) {
  return (
    <div
      className={cn(
        "flex min-h-[228px] flex-col gap-3 rounded-card bg-forest-panel p-[18px] opacity-45 ring-1 ring-white/12 transition-[opacity,translate] duration-500 ring-inset group-data-[step=all]/journey:-translate-y-1 group-data-[step=all]/journey:opacity-100 below-md:min-h-0 below-md:w-[84%] below-md:max-w-[340px] below-md:flex-none below-md:snap-start",
        ACTIVE[index],
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-caps-wide text-sage uppercase">
          {tag}
        </span>
        <span className="text-xs text-white/62">{time}</span>
      </div>
      <div className="text-lg/6 font-medium">{title}</div>
      {children}
    </div>
  );
}

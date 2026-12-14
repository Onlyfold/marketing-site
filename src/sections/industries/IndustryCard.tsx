import { cn } from "@/lib/cn";
import type { Industry } from "./industries.types";

interface IndustryCardProps {
  readonly industry: Industry;
  readonly selected: boolean;
  /** Progress bar width (percent), or `null` when the tour is not running. */
  readonly progress: number | null;
  readonly onPick: () => void;
}

/**
 * One industry as a toggle button: icon, name and moment. The selected card turns forest and,
 * while the tour runs, fills a sage bar along its bottom edge.
 */
export function IndustryCard({
  industry,
  selected,
  progress,
  onPick,
}: IndustryCardProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onPick}
      className={cn(
        "relative flex min-h-24 cursor-pointer items-start gap-3.5 overflow-hidden rounded-card p-[18px] text-left transition-[translate,background-color] duration-250 hover:-translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-deep below-md:flex-[0_0_264px] below-md:snap-start",
        selected
          ? "bg-forest shadow-industry-card"
          : "bg-white ring-1 ring-forest/12 ring-inset",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "grid size-10 flex-none place-items-center rounded-lg",
          selected ? "bg-sage/16 text-sage" : "bg-green/12 text-green-deep",
        )}
      >
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path
            d={industry.icon}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col gap-1">
        <span
          className={cn(
            "text-[17px] font-semibold",
            selected ? "text-white" : "text-forest",
          )}
        >
          {industry.name}
        </span>
        <span
          className={cn(
            "text-sm/5",
            selected ? "text-white/75" : "text-forest/68",
          )}
        >
          {industry.moment}
        </span>
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute bottom-0 left-0 h-[3px] bg-sage transition-[width] duration-750 ease-linear",
          progress === null && "opacity-0",
        )}
        style={{ width: `${selected ? (progress ?? 0) : 0}%` }}
      />
    </button>
  );
}

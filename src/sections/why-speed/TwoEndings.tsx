import { cn } from "@/lib/cn";
import { outcomeVisible, rowVisible } from "./speed-race";
import type { TimelineRow } from "./why-speed.types";

interface Ending {
  readonly title: string;
  readonly rows: readonly TimelineRow[];
  readonly outcome: string;
}

interface TwoEndingsProps {
  readonly without: Ending;
  readonly withOnlyfold: Ending;
  readonly step: number;
}

const ROWS = "row-span-6 grid grid-rows-subgrid gap-y-3";

/**
 * Phones only: both endings of the night side by side in two narrow columns, so the visitor
 * sees them unfold together under the race strip. Rows share one grid (subgrid), so each
 * moment lines up across the two columns however its text wraps.
 */
export function TwoEndings({ without, withOnlyfold, step }: TwoEndingsProps) {
  return (
    <div className="grid grid-cols-2 grid-rows-[repeat(6,auto)] gap-x-2">
      {[without, withOnlyfold].map((ending, column) => {
        const night = column === 1;
        return (
          <div
            key={ending.title}
            className={cn(
              ROWS,
              "rounded-card-md p-3.5",
              night
                ? "bg-forest text-white"
                : "bg-white ring-1 ring-forest/10 ring-inset",
            )}
          >
            <h3
              className={cn(
                "text-xs/4 font-semibold tracking-caps uppercase",
                night ? "text-sage" : "text-forest/68",
              )}
            >
              {ending.title}
            </h3>
            {ending.rows.map((row, index) => {
              const slipping = !night && row.tone === "bad";
              return (
                <div
                  key={row.time}
                  className={cn(
                    "border-t pt-2.5 transition-[opacity,translate] duration-400 motion-reduce:transition-none",
                    night ? "border-white/10" : "border-forest/8",
                    rowVisible(step, index)
                      ? "translate-y-0 opacity-100"
                      : "translate-y-1.5 opacity-0",
                  )}
                >
                  <p
                    className={cn(
                      "flex items-center gap-1.5 text-xs/4 font-semibold tabular-nums",
                      night ? "text-white/62" : "text-forest/62",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-2 flex-none rounded-pill",
                        night
                          ? "bg-sage"
                          : slipping
                            ? "bg-amber"
                            : "bg-forest/25",
                      )}
                    />
                    {row.time}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-[13px]/[18px]",
                      night
                        ? "text-white/88"
                        : slipping
                          ? "text-forest"
                          : "text-forest/80",
                    )}
                  >
                    {row.text}
                  </p>
                </div>
              );
            })}
            <p
              className={cn(
                "self-end rounded-lg px-2.5 py-2 text-[13px]/[18px] font-semibold transition-opacity duration-500 motion-reduce:transition-none",
                night ? "bg-mint text-mint-ink" : "bg-forest/5 text-forest/80",
                outcomeVisible(step) ? "opacity-100" : "opacity-0",
              )}
            >
              {ending.outcome}
            </p>
          </div>
        );
      })}
    </div>
  );
}

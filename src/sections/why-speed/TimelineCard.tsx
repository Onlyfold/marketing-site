import { cn } from "@/lib/cn";
import { outcomeVisible, rowVisible } from "./speed-race";
import type { TimelineRow } from "./why-speed.types";

interface TimelineCardProps {
  readonly tone: "without" | "with";
  readonly title: string;
  readonly badge: string;
  readonly rows: readonly TimelineRow[];
  readonly outcome: string;
  readonly step: number;
}

/**
 * One ending of the night: every row shows faded from the start (so the card never sits empty)
 * and lights up as the race reaches it, then the outcome.
 */
export function TimelineCard({
  tone,
  title,
  badge,
  rows,
  outcome,
  step,
}: TimelineCardProps) {
  const night = tone === "with";

  return (
    <div
      className={cn(
        "rounded-card-lg p-7 below-md:rounded-card-md below-md:p-5",
        night
          ? "bg-forest text-white"
          : "bg-white ring-1 ring-forest/10 ring-inset",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3
          className={cn(
            "text-label/4 font-semibold tracking-caps uppercase",
            night ? "text-sage" : "text-forest/68",
          )}
        >
          {title}
        </h3>
        <span
          className={cn(
            "rounded-pill px-3 py-[5px] text-label/4 font-semibold whitespace-nowrap",
            night ? "bg-sage/16 text-sage" : "bg-amber/22 text-amber-ink",
          )}
        >
          {badge}
        </span>
      </div>
      <ol className="mt-[22px] flex flex-col">
        {rows.map((row, index) => {
          const shown = rowVisible(step, index);
          const slipping = !night && row.tone === "bad";
          return (
            <li
              key={row.time}
              className={cn(
                "grid grid-cols-[96px_20px_1fr] items-start gap-3 pb-[18px] transition-opacity duration-400 motion-reduce:transition-none below-md:grid-cols-[64px_12px_1fr] below-md:gap-2.5",
                shown ? "opacity-100" : "opacity-25",
              )}
            >
              <span
                className={cn(
                  "text-sm font-semibold tabular-nums below-md:text-[13px]",
                  night ? "text-white/62" : "text-forest/68",
                )}
              >
                {row.time}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "mt-1 size-3 rounded-pill",
                  night ? "bg-sage" : slipping ? "bg-amber" : "bg-forest/25",
                )}
              />
              <span
                className={cn(
                  "text-[15px]/[22px]",
                  night
                    ? "text-white/88"
                    : slipping
                      ? "text-forest"
                      : "text-forest/80",
                )}
              >
                {row.text}
              </span>
            </li>
          );
        })}
      </ol>
      <p
        className={cn(
          "mt-1.5 rounded-xl px-4 py-3.5 text-[15px] font-semibold transition-opacity duration-500 motion-reduce:transition-none",
          night ? "bg-mint text-mint-ink" : "bg-forest/5 text-forest/80",
          outcomeVisible(step) ? "opacity-100" : "opacity-25",
        )}
      >
        {outcome}
      </p>
    </div>
  );
}

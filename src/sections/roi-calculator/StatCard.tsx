import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

interface StatCardProps {
  readonly label: string;
  readonly unit: string;
  readonly caption: string;
  /** The figure itself: static text or a counting number. */
  readonly children: ReactNode;
  /** The ink money card. */
  readonly feature?: boolean;
}

/** Big figure with an eyebrow label and a one-line caption. */
export function StatCard({
  label,
  unit,
  caption,
  children,
  feature = false,
}: StatCardProps) {
  const tone = feature ? "night" : "day";

  return (
    <div
      className={cn(
        "flex min-h-[240px] flex-col gap-3 rounded-card-lg p-8 shadow-soft ring-1 ring-inset",
        feature
          ? "bg-ink text-white ring-white/12"
          : "bg-white text-forest ring-forest/12",
      )}
    >
      <Eyebrow tone={tone}>{label}</Eyebrow>
      <p className="mt-auto flex flex-wrap items-baseline gap-x-1 text-[64px] leading-[64px] font-medium tracking-[-2px] tabular-nums">
        {children}
        <small
          className={cn(
            "text-[28px] tracking-[-0.6px]",
            feature ? "text-white/62" : "text-forest/68",
          )}
        >
          {unit}
        </small>
      </p>
      <p
        className={cn(
          "text-sm/5",
          feature ? "text-white/85" : "text-forest/80",
        )}
      >
        {caption}
      </p>
    </div>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { ThemeName } from "@/types/links";

export type ChipVariant = "accent" | "hot" | "amber" | "done" | "neutral";

interface ChipProps {
  readonly variant: ChipVariant;
  readonly tone?: ThemeName;
  readonly className?: string;
  readonly children: ReactNode;
}

const VARIANTS: Record<ChipVariant, Record<ThemeName, string>> = {
  accent: {
    night: "bg-sage/14 text-sage",
    day: "bg-green/12 text-green-deep",
  },
  hot: {
    night: "bg-hot-soft text-hot",
    day: "bg-hot-soft text-hot",
  },
  /** "Hot lead" on a dark panel (the hero journey). */
  amber: {
    night: "bg-amber/14 text-amber",
    day: "bg-amber/14 text-amber",
  },
  done: {
    night: "bg-mint text-mint-ink",
    day: "bg-mint text-mint-ink",
  },
  neutral: {
    night: "bg-forest-sunken text-white/62",
    day: "bg-paper text-forest/68",
  },
};

/** Status label (v2 boards: 12px text in a 4px 10px pill, no leading dot). The word carries the meaning. */
export function Chip({
  variant,
  tone = "night",
  className,
  children,
}: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill whitespace-nowrap",
        "px-2.5 py-1 text-xs font-semibold",
        VARIANTS[variant][tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

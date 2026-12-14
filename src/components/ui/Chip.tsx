import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { ThemeName } from "@/types/links";

export type ChipVariant = "accent" | "amber" | "heat" | "done" | "neutral";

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
  /** "Hot" on a dark panel (the hero journey), or on a white card (day). */
  amber: {
    night: "bg-amber/14 text-amber",
    day: "bg-amber/22 text-amber-ink",
  },
  /** "Hot lead" on a tinted chat ground: white on amber ink (story board). */
  heat: {
    night: "bg-white text-amber-ink",
    day: "bg-white text-amber-ink",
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

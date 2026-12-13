import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { ThemeName } from "@/types/links";

export type ChipVariant =
  "accent" | "hot" | "amber" | "done" | "neutral" | "industry";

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
  industry: {
    night: "bg-forest-panel text-white ring-1 ring-white/12 ring-inset",
    day: "bg-white text-forest ring-1 ring-forest/12 ring-inset",
  },
};

/** Status label. A dot precedes the word, except on `industry`; the word always carries the meaning. */
export function Chip({
  variant,
  tone = "night",
  className,
  children,
}: ChipProps) {
  const isIndustry = variant === "industry";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill whitespace-nowrap",
        isIndustry
          ? "h-10 px-[18px] text-sm font-medium tracking-[0.2px]"
          : "h-[26px] gap-1 px-2.5 text-xs/4 font-semibold tracking-[0.2px]",
        VARIANTS[variant][tone],
        className,
      )}
    >
      {!isIndustry && (
        <span aria-hidden="true" className="size-1.5 rounded-pill bg-current" />
      )}
      {children}
    </span>
  );
}

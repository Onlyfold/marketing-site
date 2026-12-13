import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThemeName } from "@/types/links";

/** "blue", "grey" and `pill` serve sections not yet rebuilt. Removed in Task 12. */
type LegacyEyebrowTone = "blue" | "grey";

interface EyebrowProps extends ComponentProps<"span"> {
  readonly tone?: ThemeName | LegacyEyebrowTone;
  /** Adds a leading accent dot for sections that sit on a busy ground. */
  readonly dot?: boolean;
  /** Legacy tinted pill background. */
  readonly pill?: boolean;
}

const TONES: Record<ThemeName | LegacyEyebrowTone, string> = {
  night: "text-sage",
  day: "text-green-deep",
  blue: "text-electric-blue",
  grey: "text-text-grey",
};

const DOTS: Record<ThemeName | LegacyEyebrowTone, string> = {
  night: "bg-sage",
  day: "bg-green-deep",
  blue: "bg-electric-blue",
  grey: "bg-text-grey",
};

/** Uppercase label above a section heading: sage on night, deep green on day. */
export function Eyebrow({
  tone = "night",
  dot = false,
  pill = false,
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-label font-semibold tracking-label uppercase",
        TONES[tone],
        pill && "rounded-pill bg-electric-blue/5 px-4 py-2",
        className,
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn("size-1.5 rounded-pill", DOTS[tone])}
        />
      )}
      {children}
    </span>
  );
}

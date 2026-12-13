import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import type { ThemeName } from "@/types/links";

interface EyebrowProps extends ComponentProps<"span"> {
  readonly tone?: ThemeName;
  /** Adds a leading accent dot for sections that sit on a busy ground. */
  readonly dot?: boolean;
}

const TONES: Record<ThemeName, string> = {
  night: "text-sage",
  day: "text-green-deep",
};

const DOTS: Record<ThemeName, string> = {
  night: "bg-sage",
  day: "bg-green-deep",
};

/** Uppercase label above a section heading: sage on night, deep green on day. */
export function Eyebrow({
  tone = "night",
  dot = false,
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-label font-semibold tracking-eyebrow uppercase",
        TONES[tone],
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

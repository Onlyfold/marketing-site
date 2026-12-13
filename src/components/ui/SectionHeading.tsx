import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { ThemeName } from "@/types/links";
import { Badge } from "./Badge";
import { Eyebrow } from "./Eyebrow";
import { RevealOnScroll } from "./RevealOnScroll";

interface SectionHeadingProps {
  readonly eyebrow?: string;
  readonly title: ReactNode;
  readonly description?: ReactNode;
  /** Ground the heading sits on; sets the text colours. Defaults to "day" for sections not yet rebuilt. */
  readonly tone?: ThemeName;
  readonly align?: "center" | "start";
  /** Legacy pill label. Removed in Task 12. */
  readonly badge?: string;
  /** Wrapper classes (max-width, margins). */
  readonly className?: string;
  readonly titleClassName?: string;
  readonly descriptionClassName?: string;
}

const TONES: Record<ThemeName, { title: string; description: string }> = {
  night: { title: "text-white", description: "text-white/85" },
  day: { title: "text-forest", description: "text-forest/80" },
};

/** Eyebrow, h2 and optional intro, revealed on scroll. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "day",
  align = "start",
  badge,
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <RevealOnScroll
      className={cn(
        "flex max-w-[760px] flex-col gap-3",
        centered && "mx-auto items-center text-center",
        className,
      )}
    >
      {badge && <Badge>{badge}</Badge>}
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "text-h2 font-medium tracking-display text-balance below-md:text-h2-sm",
          TONES[tone].title,
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-1 max-w-[620px] text-body-lg",
            TONES[tone].description,
            descriptionClassName,
          )}
        >
          {description}
        </p>
      )}
    </RevealOnScroll>
  );
}

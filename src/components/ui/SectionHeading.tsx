import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { ThemeName } from "@/types/links";
import { Eyebrow } from "./Eyebrow";
import { RevealOnScroll } from "./RevealOnScroll";

interface SectionHeadingProps {
  readonly eyebrow?: string;
  readonly title: ReactNode;
  readonly description?: ReactNode;
  /** Ground the heading sits on; sets the text colours. Defaults to "day". */
  readonly tone?: ThemeName;
  readonly align?: "center" | "start";
  /** Wrapper classes (max-width, margins). */
  readonly className?: string;
  readonly eyebrowClassName?: string;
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
  className,
  eyebrowClassName,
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
      {eyebrow && (
        <Eyebrow tone={tone} className={eyebrowClassName}>
          {eyebrow}
        </Eyebrow>
      )}
      <h2
        className={cn(
          "text-h2 font-medium tracking-h2 text-balance below-md:text-h2-sm",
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
